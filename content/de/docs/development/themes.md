---
title: Ein Theme erstellen
description: Helle und dunkle Farbpaletten, Logos, Web-Telefon-Tokens und geprüftes CSS in ein NeoPBX-Theme packen.
order: 8
---

Ein NeoPBX-Theme-Paket ist ein `.neopkg`-ZIP-Archiv, das Konsole, Web-Telefon, Anmeldeseite, ausgehende E-Mails, Live-Chat-Widget, Desktop-App und Browser-Erweiterung aus einem Manifest heraus gestaltet.

Jedes Farbpaar wird beim Prüfen und Installieren auf WCAG-Kontrast getestet. Geschützte Ansichten wie Notrufbildschirme, Aufnahmehinweise und Dialoge behalten unabhängig vom Theme lesbare Farben.

## Aufbau eines Pakets {#package-layout}

Ein Theme-Paket enthält `manifest.json`, optional SVG-, PNG- oder WOFF2-Dateien unter `assets/`, optional eine `theme.css` und optional eine `SIGNATURE.json` beim Signieren.

```text
my-theme/
  manifest.json
  assets/
    logo.svg
    logo-dark.svg
    favicon.svg
```

Erstelle ein Startverzeichnis mit der Server-Binärdatei:

```bash
neopbx-server pkg init --kind theme --id <package-id> --name "<display-name>" <directory>
```

Ersetze `<package-id>` durch eine Reverse-DNS-Kennung wie `net.acme.brand-theme`, `<display-name>` durch den Namen in den Einstellungen und `<directory>` durch den Zielordner. Das Präfix `org.neopbx.` ist offiziell signierten NeoPBX-Paketen vorbehalten.

## Aufbau des Manifests {#manifest-structure}

Setze `kind` auf `"theme"` und lege helle und dunkle Farbpaletten unter `theme.tokens` fest. Setze `department_configurable` auf `true`, wenn Abteilungsadministratoren das Theme nach der Anmeldung für ihre Abteilung wählen dürfen.

```json
{
  "schema_version": 1,
  "id": "<package-id>",
  "kind": "theme",
  "name": "<display-name>",
  "version": "1.0.0",
  "description": "Firmen-Theme mit hellen und dunklen Farben für Konsole, Web-Telefon und E-Mails.",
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

Ersetze `<package-id>`, `<display-name>` und `<author-name>` durch deine Paketkennung, den Theme-Namen und den Autor.

## Oberflächen und Kontrastprüfungen {#surfaces-and-contrast-checks}

Alle optionalen Abschnitte unter `theme` bauen auf den Standardwerten auf und prüfen jede Farbkombination auf ausreichenden Kontrast, auch wenn nur eine Seite überschrieben wird.

| Abschnitt | Gestaltet | Wichtige Felder |
|---|---|---|
| `tokens.light` und `tokens.dark` | Flächen, Texte, Akzente, Rundungen, Schrift und Navigationsleiste der Konsole. | `palette`, `radius`, `radius_s`, `radius_m`, `radius_l`, `density`, `fonts`, `chrome`. |
| `tokens.*.chrome` | Navigationsleiste, obere Leiste und Suchfeld. | `rail_bg`, `rail_text`, `rail_active_bg`, `rail_active_text`, `rail_active_bar`, `topbar_bg`, `topbar_text`, `topbar_line`, `search_bg`, `search_ink`, `search_line`. |
| `caller` | Web-Telefon, Desktop-App und Browser-Erweiterung. | `layout` (`"quiet"` oder `"operator"`), `light` und `dark` (`bg`, `canvas`, `raised`, `fill`, `hover`, `pressed`, `ink`, `ink_2`, `ink_3`, `line`, `line_strong`, `tint`, `lime`, `on_lime`, `red`, `on_red`, `amber`, `focus`). |
| `login` | Rahmen der öffentlichen Anmeldeseite (nur systemweites Theme). | `light` und `dark` mit `backdrop`, `box_bg`, `box_border`, `box_radius`. |
| `mail` | Ausgehende HTML-E-Mails. | `light` und `dark` mit `page_bg`, `ink`, `muted`, `rule`, `accent`, `button_text`, `font`, `radius`. |
| `widget` | Eingebettetes Live-Chat-Widget. | `accent`, `surface_light`, `surface_dark`, `text_light`, `text_dark`, `radius`. |
| `assets` und `font_files` | Mitgelieferte Logos und WOFF2-Schriften. | `logo`, `logo_dark`, `favicon`, `mail_logo` sowie `font_files` mit `family`, `file`, `weight`, `style`. |

Setze `caller.layout` auf `"operator"` für das kompakte Web-Telefon-Layout mit linker Leiste und fester Suchzeile oben, oder belasse `"quiet"` für das Standardlayout. Beide Layouts halten Notrufbildschirme, die Anrufleiste mit Auflegen, Aufnahmehinweise und das Zurücksetzen des Themes auf Desktop und Mobilgeräten unverändert sichtbar.

## Mitgelieferte Dateien und Schriften {#bundled-assets-and-fonts}

Lege Logos, Favicons und WOFF2-Schriften in `assets/` ab. SVG-Dateien werden bereinigt, sodass Skripte und externe Verweise entfernt werden. Externe Schrift-URLs werden nicht geladen; binde eigene Schriften lokal als `.woff2` über `theme.font_files` ein:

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

## Begrenztes eigenes CSS {#scoped-custom-css}

Ein Theme darf optional `custom_css` als Text oder Dateipfad für Feinanpassungen mitbringen. NeoPBX prüft und bereinigt eigenes CSS sowohl beim Installieren als auch beim Laden streng nach einer Positivliste:

- Zulässig sind nur freigegebene UI-Selektoren, freigegebene visuelle Eigenschaften (Farben, Rahmen, Rundungen, Schrift, kleine Schatten) und freigegebene Chrome-Variablen.
- Wer eine Balken-Hintergrundvariable (`--rail-bg`, `--rail-hover-bg`, `--topbar-bg`, `--search-bg`, `--search-hover-bg` oder `--rail-current-bg`) setzt, muss in derselben Regel auch die zugehörige Textfarbe mit ausreichendem Kontrast angeben.
- `url()`, `@import`, `image()`, `src()`, `!important`, zentrale Rahmen-Tokens (`--np-*` und `--ui-*`), Attribut-Selektoren auf Eingabefeldern und Zeilenumbrüche in Zeichenketten werden abgelehnt.
- Ein eigenes Schutz-Stylesheet nach dem Theme sorgt dafür, dass kein Theme Notrufbildschirme, den Hinweis beim Handeln als andere Person, Aufnahmehinweise, Passwort- und Rechtedialoge oder das Zurücksetzen auf das Standard-Theme verdecken oder unlesbar machen kann.
- Eigenes CSS für die Anmeldeseite gilt nur für das systemweite Theme eines Systemadministrators, nie für ein Abteilungs-Theme.

## Prüfen, packen und signieren {#validate-pack-and-sign}

Prüfe Manifest, Farbkontraste, Dateien und CSS vor dem Hochladen:

```bash
neopbx-server pkg validate <theme-dir>
neopbx-server pkg pack -o <out-file> <theme-dir>
```

Ersetze `<theme-dir>` durch deinen Theme-Ordner und `<out-file>` durch die `.neopkg`-Zieldatei. Ergänze `--key <key-file> --key-id <key-id>` bei `pkg pack`, um das Archiv mit einem über `neopbx-server pkg keygen` erzeugten Ed25519-Schlüssel zu signieren.

Falls ein Theme während der Entwicklung die Konsole schwer bedienbar macht, setze es direkt über die Kommandozeile des Servers zurück:

```bash
neopbx-server theme reset
```
