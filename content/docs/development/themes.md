---
title: Build a theme
description: Package light and dark palettes, logos, caller tokens and scoped CSS into a NeoPBX theme.
order: 8
icon: palette
related: /docs/development/plugins, /docs/administration/plugins-and-themes, /docs/server/appearance
---

A NeoPBX theme package is a `.neopkg` ZIP archive that styles the console, web caller, sign-in page, outgoing emails, live-chat widget, desktop app and browser extension from one manifest.

Every colour pair is checked against WCAG contrast requirements on validation and install, and protected screens such as emergency call views, recording notices and dialogs keep readable colours regardless of what a theme sets.

## Package layout

A theme package contains `manifest.json`, optional SVG, PNG or WOFF2 files under `assets/`, an optional `theme.css` file and an optional `SIGNATURE.json` added when you sign the package.

```text
my-theme/
  manifest.json
  assets/
    logo.svg
    logo-dark.svg
    favicon.svg
```

Create a starter theme directory with the server binary:

```bash
neopbx-server pkg init --kind theme --id <package-id> --name "<display-name>" <directory>
```

Replace `<package-id>` with a reverse-DNS identifier such as `net.acme.brand-theme`, `<display-name>` with the name shown in Settings and `<directory>` with the target folder. The `org.neopbx.` prefix is reserved for officially signed NeoPBX packages.

## Manifest structure

Set `kind` to `"theme"` and configure light and dark palettes under `theme.tokens`. You can set `department_configurable` to `true` when department administrators should be able to pick the theme for their department after sign-in.

```json
{
  "schema_version": 1,
  "id": "<package-id>",
  "kind": "theme",
  "name": "<display-name>",
  "version": "1.0.0",
  "description": "Brand theme with light and dark console, caller and email tokens.",
  "author": "<author-name>",
  "license": "MIT",
  "products": ["any"],
  "department_configurable": true,
  "theme": {
    "default_mode": "system",
    "tokens": {
      "light": {
        "palette": {
          "bgPrimary": "#ffffff",
          "bgSecondary": "#f5f6fa",
          "bgTertiary": "#e8ebf4",
          "bgElevated": "#ffffff",
          "textPrimary": "#151822",
          "textSecondary": "#485166",
          "borderPrimary": "#6c768c",
          "borderSecondary": "#dadfe9",
          "accentBlue": "#2c4ec7",
          "accentGreen": "#1a7a42",
          "accentRed": "#c42929",
          "accentYellow": "#805300",
          "accentPurple": "#633cb5"
        },
        "radius": "6px",
        "density": "comfortable"
      },
      "dark": {
        "palette": {
          "bgPrimary": "#141822",
          "bgSecondary": "#10131c",
          "bgTertiary": "#202636",
          "bgElevated": "#1b202e",
          "textPrimary": "#edf1fa",
          "textSecondary": "#a2aec7",
          "borderPrimary": "#6c7894",
          "borderSecondary": "#2d3548",
          "accentBlue": "#7aa2ff",
          "accentGreen": "#5cd18b",
          "accentRed": "#ff8b7d",
          "accentYellow": "#f0be59",
          "accentPurple": "#b99eff"
        },
        "radius": "6px",
        "density": "comfortable"
      }
    },
    "assets": {
      "logo": "assets/logo.svg",
      "logo_dark": "assets/logo-dark.svg",
      "favicon": "assets/favicon.svg"
    }
  }
}
```

Replace `<package-id>`, `<display-name>` and `<author-name>` with your package identifier, theme name and author.

## Surfaces and contrast checks

All optional sections under `theme` merge cleanly over the built-in defaults and validate every colour combination for readable contrast, including partial overrides where one side falls back to the base palette.

| Section | What it styles | Key fields |
|---|---|---|
| `tokens.light` and `tokens.dark` | Console surfaces, text, accents, radii, typography and navigation chrome. | `palette`, `radius`, `radius_s`, `radius_m`, `radius_l`, `density`, `fonts`, `chrome`. |
| `tokens.*.chrome` | Navigation rail, top bar and search field. | `rail_bg`, `rail_text`, `rail_active_bg`, `rail_active_text`, `rail_active_bar`, `topbar_bg`, `topbar_text`, `topbar_line`, `search_bg`, `search_ink`, `search_line`. |
| `caller` | Web caller, desktop app and browser extension. | `layout` (`"quiet"` or `"operator"`), `light` and `dark` token sets (`bg`, `canvas`, `raised`, `fill`, `hover`, `pressed`, `ink`, `ink_2`, `ink_3`, `line`, `line_strong`, `tint`, `lime`, `on_lime`, `red`, `on_red`, `amber`, `focus`). |
| `login` | Public sign-in page framing (system-wide theme only). | `light` and `dark` sets with `backdrop`, `box_bg`, `box_border`, `box_radius`. |
| `mail` | Outgoing HTML emails. | `light` and `dark` sets with `page_bg`, `ink`, `muted`, `rule`, `accent`, `button_text`, `font`, `radius`. |
| `widget` | Embedded live-chat widget. | `accent`, `surface_light`, `surface_dark`, `text_light`, `text_dark`, `radius`. |
| `assets` and `font_files` | Bundled vector/raster logos and WOFF2 fonts. | `logo`, `logo_dark`, `favicon`, `mail_logo`, and `font_files` entries with `family`, `file`, `weight`, `style`. |

Set `caller.layout` to `"operator"` if you want the compact left-rail web caller layout with persistent top search and active-call header, or leave it at `"quiet"` for the default layout. Both layouts keep the emergency screens, the call bar with Hang up, recording notices and the theme reset path in place at desktop and phone widths.

## Bundled assets and fonts

Place logos, favicons and WOFF2 fonts inside `assets/`. SVG files are sanitized to remove scripts and external references. Remote font URLs are never loaded; bundle any custom font as a local `.woff2` file and declare it in `theme.font_files`:

```json
{
  "font_files": [
    {
      "family": "Studio Sans",
      "file": "assets/studio-sans.woff2",
      "weight": "400 700",
      "style": "normal"
    }
  ]
}
```

## Scoped custom CSS

A theme may include an optional `custom_css` string or file path for fine adjustments. NeoPBX parses and sanitizes custom CSS strictly against an allowlist both on install and whenever the theme is loaded:

- Only listed UI selectors, listed visual properties (colours, borders, radii, typography, small shadows) and listed chrome variables are accepted.
- Setting a bar background variable (`--rail-bg`, `--rail-hover-bg`, `--topbar-bg`, `--search-bg`, `--search-hover-bg` or `--rail-current-bg`) requires setting its matching ink variable with readable contrast in the same rule.
- `url()`, `@import`, `image()`, `src()`, `!important`, core frame tokens (`--np-*` and `--ui-*`), attribute selectors that read typed input and line breaks inside strings are refused.
- Protected elements are guarded by a separate stylesheet loaded after the theme so no theme can hide, cover or make unreadable the emergency call screens, the viewing-as banner, recording notices, permission and password dialogs or the reset-to-default control.
- Sign-in page custom CSS is applied only from a system-wide theme set by a system administrator, never from a department theme.

## Validate, pack and sign

Check your manifest, colour contrast, assets and CSS before uploading:

```bash
neopbx-server pkg validate <theme-dir>
neopbx-server pkg pack -o <out-file> <theme-dir>
```

Replace `<theme-dir>` with your theme directory and `<out-file>` with the `.neopkg` output path. Add `--key <key-file> --key-id <key-id>` to `pkg pack` to sign the archive with an Ed25519 key created by `neopbx-server pkg keygen`.

If a theme under development ever makes the console hard to use, reset it directly from the server command line:

```bash
neopbx-server theme reset
```
