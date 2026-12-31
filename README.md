# NeoPBX website and docs

The website for [NeoPBX](https://github.com/neo-stk/neopbx): the landing page
on neopbx.org and the documentation on docs.neopbx.org, with a preview of main
on beta.neopbx.org. `npm run build` turns this folder into static files in
`dist/`, which any web server can host.

The generator is a copy of NeoDesk's website generator; [UPSTREAM.md](UPSTREAM.md)
names the commit and what changed. It is TypeScript that Node runs directly,
without a compile step, and needs Node 22.18 or newer (CI uses the version in
`.node-version`).

```sh
npm ci                 # once
npm run build          # writes dist/, the same as node build.ts
npm run serve          # builds, then serves dist/ on http://localhost:4173 (SERVE_HOST=0.0.0.0 for other computers)
npm run typecheck      # checks the types with tsc; it writes nothing
npm test               # the unit tests
```

The build stops with a list of problems when a check fails. See
[Checks](#checks) for what it looks at.

## Layout

```text
content/docs/<section>/<page>.md     the documentation, in English
content/de/docs/<section>/<page>.md  the same page in German
content/docs/<section>/<page>/<child>.md   a page under another page
content/anchors.json the heading ids every build has seen
content/screenshots/<name>-dark.png, <name>-light.png
src/home.html        the landing page: layout, styles and script
src/home.ts          the landing page's words in each language
src/home-shots.ts    the landing page's pictures: parts of the docs' screenshots, and the apps' in content/home
public/install       the script behind https://neopbx.org/install
src/answers.ts       the short answers under "Questions" and in llms.txt
src/agents.ts        the tools for AI agents that llms.txt lists, once they exist
src/og.ts            the link preview images
src/layout.ts        the frame around every docs page, and the docs index
src/chrome.ts        the header and footer of every page, home page included
src/chrome.css       the fonts, the colours, and the styles of the header and footer; the build puts them in front of site.css and into the home page
src/brand.ts         the brand page (/brand/, /de/brand/), its text in each language
src/brand.css        its styles and the design examples' styles; the build adds them to docs.css
src/design-previews.ts  the live examples on the design pages (::: preview <name>)
src/pages.ts         the imprint and the website's privacy page
src/openapi.ts       the API reference's pages, made from content/openapi.json at build time
src/search.ts        the search index and its check
src/search-rank.js   the search's matching and ranking, run in the browser
src/checks.ts        the checks on the built site
src/commands.ts      the checks on code blocks
src/format.ts        dates, numbers and sizes, and the check of units in prose
src/html.ts          a small HTML parser for the checks
src/urls.ts          which host serves which page
src/zip.ts           writes the zip of the logo files
src/types.ts         the shapes the build passes around
src/site.css         base styles, and the colours only the docs use
src/docs.css         the docs layout
src/docs.js          search, copy buttons, "On this page", the sidebar panel on phones
public/              copied to dist/ as is (web fonts, images, favicon)
public/brand/files/  the NeoPBX logo files, copied unchanged from neo-stk/branding
fonts/               the TrueType fonts the build itself uses, not served
site.config.ts       site address, repository, sections and their order
build.ts             the generator
deploy.sh            builds for beta or production and uploads to the web server
shots.json           the console screenshots: page, steps to reach the state
shots.ts             takes every screenshot in light and dark from a running console
shots-people.ts      signs in colleagues for the web caller's screenshots
openapi-sync.ts      copies the OpenAPI description from a checkout of the product
cli-reference.ts     writes the command reference from the product's clidocs output
test/                unit tests (npm test)
browser-test.ts      what the three browser tests below share
search-test.ts       checks in a headless browser that search finds the expected pages
sidebar-test.ts      checks in a headless browser that the docs sidebar stays in place
a11y-test.ts         checks accessibility in a headless browser: axe-core, keyboard, screen reader states
```

`SITE_URL=https://beta.neopbx.org node build.ts` builds for another address.
`npm run serve` builds for `http://localhost:4173` unless `SITE_URL` is set.
`DIST_DIR=<folder>` writes the build there instead of `dist/`.
`DOCS_DIR=<folder>` builds another content folder.

## The version

The build reads the newest full release of neo-stk/neopbx from the GitHub
API, and a pre-release only while there is no full one (`GITHUB_TOKEN`
raises the rate limit).
While there is none, the site is built for "no release": the docs index says
no version, the home page's structured data has no version, download or
offer, and any page that names a NeoPBX version fails the build.

`NP_VERSION=1.0.0` sets the version by hand, `NP_VERSION=none` builds for no
release. When GitHub can't be reached, the build warns and uses `version` in
`site.config.ts`: the newest release, set by hand after each one.
`NP_STARS=<n>` sets the star count of the header's GitHub button.

## Two hosts

The docs are on their own host, docs.neopbx.org, without `/docs` in the path:
`https://docs.neopbx.org/project/license/` and
`https://docs.neopbx.org/de/project/license/`. Everything else is on
neopbx.org. Both come from one build and one deployment:

- `dist/docs/` is the docs host's root, with German under `dist/docs/de/`. It
  has its own `404.html`, `de/404.html`, `search.json`, `de/search.json`,
  `sitemap.xml` and `robots.txt`.
- The docs host serves `/assets/`, `/fonts/`, `/img/`, `/og/` and the llms
  files from `dist/`, the www host's root, so they exist once.
- `docsUrl` in `site.config.ts` says where the docs are on production. A build
  for any other address keeps them under `/docs` on that host
  (`https://beta.neopbx.org/docs/project/license/`, German under
  `/docs/de/`), so the beta needs no second name or certificate. `DOCS_URL`
  overrides both.

Inside the build a page keeps its logical address: `/docs/project/license/`,
`/de/docs/project/license/`. `src/urls.ts` turns it into the address on the
right host. Links between docs pages and to the other host are absolute. The
web server on neopbx.org should send `/docs/<path>` to
`https://docs.neopbx.org/<path>` and `/de/docs/<path>` to
`https://docs.neopbx.org/de/<path>` with a 301.

### Renamed pages

When a docs page gets another address, put its old slug and the new one in
`redirects` in `site.config.ts`. After its checks pass, the build writes a
page at the old address in every language that sends the visitor on to the
new one at once, with the hash, and lists every old address with its new one
in `dist/redirects.txt`, one pair per line, for the web server's 301s. Move
the page's ids in `content/anchors.json` to the new slug, so links to a
heading of the old page still land on it. The build stops when an old address
is a page again or leads to no page.

A new section needs a folder under `content/docs` and an entry in
`site.config.ts`, with its German label and intro in `src/i18n.ts`. A section without pages is hidden.

## The brand page

`/brand/` and `/de/brand/` on the www host show the NeoPBX logo files, the
one-colour versions, clear space and size, what not to do, the colours and
the font. The text is in `src/brand.ts` and comes from the README files of
[neo-stk/branding](https://github.com/neo-stk/branding); what they do
not say is not on the page.

The files in `public/brand/files/` are the owner's artwork as it is: copy new
ones over from `neopbx/svg` and `neopbx/png` of the branding repository, never
edit, re-export or rescale them. `public/img/logo-on-dark.svg`,
`logo-on-light.svg`, `favicon.svg` and `neopbx-app-icon-512.png` are copies of
the same files for the header, the footer and the link previews; a unit test
fails when they differ. The build packs the folder into
`/brand/neopbx-logo.zip`. The examples of what not to do are the real logo
file with CSS on top (`src/brand.css`).

A right-click on the logo in the header opens the brand page in the page's
language; a left click still goes home.

## Fonts and images

The pages load WOFF2 fonts only, and preload the ones the first screen needs.
IBM Plex Sans and Mono are Latin subsets. `public/fonts/FunnelDisplay-latin.woff2`
is the Latin subset of `fonts/FunnelDisplay.ttf`. Make it again after a font
change:

```sh
python -m fontTools.subset fonts/FunnelDisplay.ttf --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" --layout-features='*' --flavor=woff2 --output-file=public/fonts/FunnelDisplay-latin.woff2
```

The build turns every screenshot and every PNG in `public/img` into a lossless
WebP (with sharp), and the pages show it with the PNG as fallback. Converted
files are kept in `.cache/`, so a build converts only new or changed images.

## Link previews

Every page gets a 1200 by 630 PNG for link previews, at `/og/` plus the page's
address: `/og/docs/project/license.png`, `/og/index.png` for the home page.
`src/og.ts` draws them from SVG templates with resvg, with the fonts in
`fonts/` and no system fonts, so every machine draws the same picture. An
image shows the logo, the NeoPBX mark (the owner's files) and the page's title
in large type. The templates are `landing` (the home page, the docs index, the
section pages and the site's other pages) and `docs` (every docs page).

A title takes at most three lines, as even as they go, at the largest size
that fits. When it does not fit even at the template's smallest size, the
build stops and names the page; shorten the title. Images are drawn again
only when the title or the template changed; they are kept in `.cache/og/`.
`/og/` itself is a page that shows every image with its title. It is noindex,
not in the sitemap, and linked from nowhere.

resvg ignores the weight axis of a variable font, so `fonts/` holds static
instances, made from the variable fonts without other changes:

```sh
python -m fontTools.varLib.instancer fonts/FunnelDisplay.ttf wght=700 --static --update-name-table -o fonts/FunnelDisplay-Bold.ttf
```

## The API reference

The product keeps its OpenAPI description in
`neopbx-server/openapi/openapi.json`. To refresh the website's copy from the
product's main branch, run these commands from the website checkout. Replace
`../neopbx` with the path to your product checkout if it is elsewhere.

```sh
git -C ../neopbx fetch origin
node openapi-sync.ts ../neopbx origin/main
```

The script checks that the file is OpenAPI 3.1 and copies it byte for byte to
`content/openapi.json`. With a Git ref, it reads the file at that ref. Omit
the ref to copy a file from the product's working tree.

The English and German API reference pages each use `<!-- api-areas -->` for
the area list and `{{API_OPERATIONS}}` for the route count. The build makes a
page for each tag in use, a page for the shared schemas and a page for any
routes listed in `x-left-out`. Add both languages to the area map in
`src/api-areas.ts` when a tag first gets a route. The build requires the
OpenAPI file, both pages and a title and description for each area in both
languages. Run the build and commit the refreshed file with any related
docs changes.

## The command reference

The product has a generator, `neopbx-server/cmd/clidocs`, that writes
the command reference from the command table the `neopbx` command line runs
on.

```sh
node cli-reference.ts ../neopbx
```

Given a checkout of neo-stk/neopbx, the script runs clidocs there
(`go run ./cmd/clidocs` with the checkout's `VERSION`) and writes
`content/docs/command-line/reference.md`, one page per command group under
`content/docs/command-line/reference/` and `routes-left-out.md`, and the same
in German. Given a folder clidocs wrote, it uses that. Each group needs its German
summary in `GERMAN` and its icon in `ICONS` in the script, or the script
stops. Each run makes the folders new and drops these pages' recorded heading
ids from `content/anchors.json`.

## Languages

English is the default and lives at the root; German lives under `/de/`.
`src/i18n.ts` lists the languages and holds the words of the frame around the
docs pages, section names included. `src/home.ts` holds the words of the home
page. A language gets pages only once it has every string; until then the
build stops with the list of missing strings.

A translated docs page goes into `content/<code>/docs/` with the same path as
the English one, for example `content/de/docs/project/license.md`. Every
heading of a translated page keeps the English page's id with `{#id}`:

```markdown
## Code aus NeoDesk {#code-taken-from-neodesk}
```

Links inside a translated page name the English address, `/docs/...`; the
build turns them into the German page's address. Every English page needs its
German version: the build stops and names each page that has none.

The German text says "du" to the reader, as the console's own German does.

## What the build makes

- The docs index with every section, a page per section with its pages, and
  one page per Markdown file, with the sidebar, the "On this page" list,
  breadcrumb, and previous and next links that follow the sidebar.
- Search (`/` or Ctrl+K) over every page, every `##` and `###` heading, every
  command of the command reference, and every setting or flag a table names in
  its first column. `src/search.ts` builds one index per language at build
  time (`search.json` and `search.json.gz` on the docs host). Without scripts
  the search button is a link to `/all/`, a list of every page.
- A Markdown copy of every page at the page's address plus `.md`, and files
  for AI tools: `/llms-full.txt` with every page, one file per section, and
  `/llms.txt`, which starts with a section for AI agents and lists all of them.
- `sitemap.xml`, `robots.txt`, `404.html` and `de/404.html` for each host.

## Checks

The build checks the pages as it reads them and the files it wrote to
`dist/`, and stops when one fails:

- Links: every link between docs pages, every heading a link names, and every
  screenshot exist.
- Heading ids: every id in `content/anchors.json` still leads to its page;
  see [Heading ids](#heading-ids).
- The version: no "NeoPBX X.Y.Z", "neopbx X.Y.Z", "neopbx-server X.Y.Z",
  `softwareVersion` or "Written for version" may name a version newer than the
  newest release, and while there is no release, none may name a version at
  all. No `{{VERSION}}` may be left, and while there is no release a page may
  not use it. Once there is one, no page may say that there is none.
- Without scripts: `src/html.ts` parses every built page, without a browser.
  The main content and a navigation with links must not be empty, no code
  block may be empty, and docs pages need their sidebar.
- Buttons: every button has an aria-label or text of its own.
- Accessibility of the markup: a skip link on every page, headings that aren't
  links to themselves, aria-label only where it names something, names that
  hold the visible label, named header cells, breadcrumbs and scroll regions,
  and file and screenshot links that say what they open.
- Indexing: on neopbx.org, each host's `robots.txt` allows everything and
  names each AI crawler in `aiCrawlers` in `site.config.ts` as allowed, and
  only the 404 pages say noindex. A build for any other address, such as the
  beta, puts noindex on every page.
- Languages: `<html lang>` matches the page's address, every page links to
  itself and to `x-default` with `hreflang`, and every language version it
  names exists and names it back. Every page of the English site has its
  German version.
- Structured data: the home page has a SoftwareApplication with name, licence
  and operating system (version and download address only once there is a
  release), the Organization, and a FAQPage whose every question is a heading
  of the page; every docs page a TechArticle with `dateModified` and a
  BreadcrumbList; a page with `howto` a HowTo whose every step leads to a
  heading. The sitemaps list every page with a canonical address, with
  `lastmod` from the last commit of its file, so CI needs the full history.
- Formats: units, times and dates in docs prose; see [Formats](#formats).
- SEO: every page has a title of at most 60 characters that no other page in
  its language has, a meta description of at most 155, exactly one h1, no
  skipped heading level, a canonical link, alt, width and height on every
  image, a WebP version of every PNG, a preloaded WOFF2 font and only WOFF2 in
  `@font-face`. Every link, file and anchor inside the site exists, and every
  page is linked from another one.
- Link previews: every page that may be indexed has its Open Graph tags and
  `twitter:card`, and its own image, a PNG of 1200 by 630 under 300 kB. The
  title on the image fits.
- "Copy as Markdown": every docs page and section page has it next to the h1,
  a plain link to the page's own `.md` copy, which must exist.
- Files for AI tools: llms.txt starts with "For AI agents", lists every
  `llms-*.txt` with its size, every page is in exactly one section file, and no
  agent tool that is not available is named anywhere.
- Commands (`src/commands.ts`): every block has a language, no block has a
  shell prompt, a command the text asks the reader to run is in a block of its
  own, and placeholders follow the rule under [Code](#code).
- The brand: the logo's colours reach 3:1 for the shapes and 4.5:1 for the
  wordmark on their backgrounds.

## Tests

`npm test` runs the unit tests: the header, the search ranking, the version
check, the formats, the brand page's files and the API reference.

The three browser tests read the built site in `dist/` (`DIST_DIR` for another
folder) for the address it was built for (`SITE_URL` and `DOCS_URL`, as for the
build), and answer every request from those files, so nothing goes to the
network. They need Playwright with Chromium (`npx playwright install chromium`
once, or `PLAYWRIGHT_MODULE` pointing at an installed copy); the accessibility
test also needs axe-core (`AXE_FILE` for another copy). Both are dev
dependencies.

- `npm run test:search` types sample queries into the search and checks that
  the expected page comes first, in English and German, and that a right-click
  on the logo opens the brand page. The queries are in `CASES` in
  `search-test.ts`; with `LIVE=1` it searches the deployed site instead.
- `npm run test:sidebar` clicks through the docs sidebar and checks on every
  frame that the list is drawn in one place only, so a clicked entry stays
  under the pointer.
- `npm run test:a11y` runs axe-core on sample pages at 320 and 1280 px in light
  and dark, and checks what axe can't see: the search dialog as a combobox with
  its result count announced once, copy buttons that say they copied, the
  sidebar panel on phones keeping focus, reflow at 320 px with text spacing,
  target sizes and forced colours. Give it names of checks to run only those
  (`node a11y-test.ts search sidebar`). The light theme's code blue (#1f6feb
  on #f4f6f6, 4.27:1) is a known gap the brand keeps; the test leaves out
  exactly that pair.

## CI and deploy

`.github/workflows/ci.yml` runs on every pull request: typecheck, unit tests
and the build for the production address with every check, then the three
browser tests on that build. "CI passed" sums the run up; a merge waits for it.

`.github/workflows/deploy.yml` deploys main to beta.neopbx.org on every push,
and production (neopbx.org with docs.neopbx.org) by hand: Actions, Deploy, Run
workflow, target production. It needs the repository secrets
`DEPLOY_SSH_KEY`, `DEPLOY_SSH_HOST` and `DEPLOY_KNOWN_HOSTS`; while one is
missing, the run says so in its summary and deploys nothing. The upload goes
as a tar stream over ssh to `neodesk-deploy@<host>` with the target (`beta` or
`production`) as the command. That login is the web server's one upload
user; the key decides which site an upload may replace, and the server
unpacks it into the host's folder. The tar must hold `index.html` at the top
and only files and folders, no links.

`bash deploy.sh beta` (or `production`) builds and uploads by hand, to the ssh
host in `DEPLOY_SSH_HOST` or the untracked file `.deploy-host`; without either
it deploys nothing. Before a production deploy, build from an up-to-date
`origin/main` and compare with the live site.

## Writing a docs page

A page is a Markdown file with front matter:

```markdown
---
title: Ports
description: The ports NeoPBX uses by default and what each one carries.
order: 2
icon: lan
---

One or two sentences that say what the page covers and who needs it.

## First heading
```

- `title` becomes the page's `h1`, so the body has no `# ` heading. Start with
  a short introduction, then `## ` sections. Headings are sentence case.
- `description` is one sentence of at most 155 characters. It shows under the
  title on section pages, in search results and in link previews.
- `order` sorts the page in its section, starting at 1.
- `icon` is a glyph from `src/icons`, shown before the page in lists. Every
  English page needs one; translations take the English page's.
- `fold: true` on a page with children lists the children in the sidebar only
  on that page and its children.
- `quoted: true` says the page quotes NeoPBX's own help text, so its inline
  code may keep NeoPBX's placeholders. Only the generated command reference
  needs it.
- `seoTitle` is the whole `<title>`, at most 60 characters, for a page whose
  title alone is not what people search for.
- `related` lists docs pages, by address and comma-separated, that the page
  shows under "See also". Translations take the English page's list.
- `howto` lists the ids of the headings that are the page's steps, in order,
  for HowTo structured data. Translations take the English page's list.

The short answers under "Questions" on the home page are in `src/answers.ts`.
Keep them true of the project and end each with the page that has the
details.

### Links

Link to other docs pages by their address, without `.md` and without a
trailing slash, and to a heading with its id:

```markdown
See [Ports](/docs/development/ports) and
[the glossary](/docs/development/design/writing#glossary).
```

### Heading ids

A heading's id comes from its text: lower case, spaces as hyphens, punctuation
dropped. Ids stay: `content/anchors.json` records every id a build has seen,
and the build stops when one of them no longer leads to its page. When you
rename a heading that others may link to, keep the old id as an alias:

```markdown
## Change a port {alias=changing-a-port}
```

`{#id}` at the end of a heading sets its id by hand, and the two combine. The
build adds new ids to `content/anchors.json` itself (not in CI); commit the
file with the pages.

### Notes

```markdown
::: note
The console listens on plain HTTP. Put a reverse proxy with TLS in front of it.
:::
```

`::: warning` works the same way. Use them rarely.

### Screenshots

Screenshots come from a running NeoPBX console and are in
`content/screenshots/` in a dark and a light version. To add one:

1. Describe it in `shots.json`: its `name`, the `path` of the console page,
   and the `steps` that reach the state. The `about` field there lists every
   kind of step.
2. Take it from a console with sample data, never with real customer data or
   secrets in view:

   ```bash
   NP_URL=<console-address> NP_ADMIN_PASSWORD_FILE=<file> node shots.ts <name>
   ```

   Use the product's [test stack](https://github.com/neo-stk/neopbx/blob/main/docs/test-stack.md)
   with Fernhill IT data. Set the address to that instance's URL and point
   `NP_ADMIN_PASSWORD_FILE` at `e2e_password` in its secrets folder. The
   default account is `e2e_owner`; `NP_ADMIN_USER` selects another account.
   Use `localhost` in the address so the browser can show passkey controls.
   Three groups of shots need more than the plain stack:

   - The web caller (`web-caller-…`, `lookup-search`) needs a stack with a
     [real Asterisk](https://github.com/neo-stk/neopbx/blob/main/docs/test-stack.md#with-a-real-asterisk)
     and `node shots-people.ts` running beside it with the same two
     variables. It signs in the colleagues who are free, on a call and
     ringing in the pictures. `web-caller-take-fax` is the caller's demo
     line, which only a web build with the component kit has.
   - The fax shots need a stack without a real Asterisk, which would try to
     send the seeded faxes. `docs-fax-progress` needs one with the
     [simulated Asterisk](https://github.com/neo-stk/neopbx/blob/main/docs/test-stack.md#a-simulated-asterisk)
     and a fax of 40 pages on its way to "Nordlicht Logistik", and
     `docs-fax-settings-caller` needs mail to fax switched on.
   - `door-call` comes from the product's browser call tests: run
     `doors.spec` with `-calls.shots <folder>`.

3. Put it on the page with the name, without the theme:

   ```markdown
   ![The list of extensions with their status](shot:extensions)
   ```

   A picture of a phone's screen gets the screen's size as its title:
   `![alt](shot:web-caller-mobile "390x844")`.

The page shows the version that fits the reader's theme. The alt text says
what the picture shows, in one sentence. A shot that would show a secret puts a
placeholder over it with a `replaceText` step or leaves it out with a `clip`,
and a password a shot types goes in as `env:NAME`
from an environment variable, never into `shots.json`. A run of every shot
deletes the screenshots `shots.json` no longer names.

A picture of something other than the console is hosted on img.rath.li and
written as `![alt](https://img.rath.li/<path>.png "1520x1867")`, with its size
as the title and a WebP copy next to it.

### Code

Fence code with its language (`bash`, `yaml`, `ini`, `json`, `sql`, `text`).
Every block but `text` gets a copy button, so put only what the reader should
paste into it, without a `$` prompt. Put output in a separate `text` block.
Every command the reader runs goes into a fenced block of its own.

Write placeholders as `<lower-case-with-hyphens>` and say right before or
after the block what goes in. No `YOUR_TOKEN`, `{id}`, `/path/to/` or
`example.com` hosts in blocks the reader pastes.

### Style

- Plain words, short sentences, active voice. Say what the reader does and
  what they see.
- Write only what is true of NeoPBX today, and say so where a page describes
  the plan. No marketing tone, no exclamation marks, no em dashes.

### Formats

- Sizes are decimal: 1 kB is 1000 bytes. Write B, kB, MB, GB and TB, with a
  space before the unit. Never KiB, MiB, GiB or KB.
- Dates in prose: "2 December 2026" in English, "2. Dezember 2026" in German.
- The clock is 24-hour: 15:00, never 3:00 PM.
- Numbers in English have a comma for thousands and a point for decimals; in
  German a point and a comma.

The build checks prose (not code blocks) for binary units, "KB", 12-hour
times and month-first dates (`formatProblems` in `src/format.ts`).
