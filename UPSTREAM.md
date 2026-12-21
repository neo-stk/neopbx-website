# Upstream

This site generator is a copy of NeoDesk's website generator from
[neo-stk/website](https://github.com/neo-stk/website) at commit
`29ae7ca` ("docs: show the Windows notification of an unattended session from
NeoDesk Companion #134"). It was copied once and is not kept in sync; a later
diff against that commit shows what moved.

## Taken over

The generator (`build.ts`, `src/`), the Markdown pipeline with notes, heading
ids and aliases, design previews and screenshots, the search and its ranking,
the sidebar and the docs layout, the header and footer, the English and German
structure with every page in both languages, the link, anchor, SEO, link
preview, structured data, indexing, language, formats, command block and
no-script checks, the llms files, the 404 pages, the link preview images, the
fonts and styles, the brand page's frame, the screenshot pipeline (`shots.ts`),
the API reference (`src/openapi.ts`, `openapi-sync.ts`), the command reference
(`cli-reference.ts`), the headless browser tests (`search-test.ts`,
`sidebar-test.ts`, `a11y-test.ts`), the unit tests, `deploy.sh` and the deploy
workflow.

The design pages in `content/docs/development/design/` and their German copies
come from NeoDesk's `content/docs/development/design/`: tokens, components and
layout as they were, icons, writing and accessibility adapted to NeoPBX.

## Removed

- All of NeoDesk's content: the docs sections, comparisons, use cases, release
  pages and images, screenshots and `shots.json`'s shots, the shots console
  scripts (`shots/`, `shot-files/`) and the sample company data.
- The `fernhill/` joke site.
- The download page, the client release data and its check
  (`src/download.ts`, `src/detect.ts`, `src/client-release.*`,
  `download-test.ts`), and the package repository commands.
- The pricing page, the sponsors bar, the install tabs and their check that
  each install command is on its docs page (`src/install.ts`).
- The support, releases, security and abuse pages.
- The old-name check (BetterDesk and UNITRONIX, with its allow lists), the
  check of the console port 21114, and the list of renamed settings
  (`src/old-names.ts`): they exist only for NeoDesk's history.
- The release cards (`release-card.ts`) and the link preview templates for
  comparisons, use cases and releases.
- The brand guide's pages for colours, fonts, interface elements, graphics and
  voice; the brand page links to NeoDesk's guide for those.
- Discord, the live star count from NeoDesk's Grafana (`src/chrome.js`), and
  the site statistics script for neode.sk.
- `build.mjs`.

## Changed

- Names, hosts and repositories: NeoPBX, neopbx.org, docs.neopbx.org,
  beta.neopbx.org, neo-stk/neopbx and neo-stk/neopbx-website.
  Environment variables start with `NP_` instead of `ND_`.
- The version check: no page may name a version newer than the newest release
  (it was: every mention must equal the build's version), and while NeoPBX has
  no release, none may name one. The home page's structured data has a version,
  download address and offer only once there is a release.
- The API reference describes one API under `/api` with `npt_` tokens instead
  of NeoDesk's console and server APIs. `openapi-sync.ts` and
  `cli-reference.ts` read a checkout of neo-stk/neopbx and do nothing while
  the product has no OpenAPI file or clidocs yet. The `command-line` section is
  configured and stays hidden until it has pages.
- `shots.ts` does nothing while `shots.json` names no shots.
- The landing page is new: what NeoPBX is and will be, its state and the link
  to the repository. The header has Docs, Development and GitHub.
- The brand page shows the NeoPBX logo files from neo-stk/branding, with the
  one-colour versions, and checks the logo colours' contrast.
- The imprint and the privacy page name neopbx.org; the privacy page drops the
  statistics, which this site does not run.
- The design examples show extensions instead of devices; two of them were
  fixed for axe (a pressed state on a span, a scrolling table without focus).
- `deploy.sh` and the deploy workflow do nothing while the hosting secrets are
  missing.
- New: a CI workflow for pull requests with "CI passed", and unit tests for the
  version check, the brand files and the API reference.
