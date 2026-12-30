---
title: Ein Plugin entwickeln
description: WebAssembly-Code und isolierte UI-Seiten in ein signiertes NeoPBX-Plugin verpacken.
order: 7
---

Ein NeoPBX-Plugin ist ein ZIP-Archiv mit der Endung `.neopkg`. Es enthält ein Manifest, optional ein WebAssembly-Modul für Server-Logik, optional statische Dateien für Konsolenseiten und Web-Telefon-Panels sowie optional eine Ed25519-Signatur.

Plugins laufen in isolierten Hilfsprozessen ohne direkten Zugriff auf Datenbank, Dateisystem, Netzwerk oder Server-Geheimnisse. Jeder Server-Aufruf läuft über einen ausdrücklichen Host-Aufruf, der gegen die erteilten Rechte geprüft wird.

## Aufbau eines Pakets {#package-layout}

Ein Plugin-Paket hat eine `manifest.json` im Stammverzeichnis, optional statische Dateien unter `ui/`, optional ein kompiliertes WebAssembly-Modul wie `plugin.wasm` und optional eine `SIGNATURE.json`, die beim Signieren hinzugefügt wird.

```text
my-plugin/
  manifest.json
  plugin.wasm
  ui/
    index.html
    caller.html
    app.js
```

Erstelle ein Startverzeichnis mit der Server-Binärdatei:

```bash
neopbx-server pkg init --kind plugin --id <package-id> --name "<display-name>" <directory>
```

Ersetze `<package-id>` durch eine Reverse-DNS-Kennung wie `net.acme.crm-sync`, `<display-name>` durch den Namen in der Konsole und `<directory>` durch den Zielordner. Das Präfix `org.neopbx.` ist offiziell signierten NeoPBX-Paketen vorbehalten.

## Aufbau des Manifests {#manifest-format}

`manifest.json` beschreibt Metadaten, angeforderte Rechte, den Laufzeitmodus, optionale UI-Slots und erlaubte ausgehende Hosts. Doppelte Schlüssel oder unbekannte Felder lehnt die Prüfung ab.

```json
{
  "schema_version": 1,
  "id": "<package-id>",
  "kind": "plugin",
  "name": "<display-name>",
  "version": "1.0.0",
  "description": "CRM-Kontaktdaten anzeigen und eingehende Anrufe anreichern.",
  "author": "<author-name>",
  "license": "MIT",
  "products": ["neopbx"],
  "permissions": ["call.view", "lookup.provide", "storage.kv", "network.outbound"],
  "plugin": {
    "runtime": "wasm",
    "entry": "plugin.wasm",
    "lookup_provider": true,
    "allowed_hosts": ["<api-host>"],
    "ui": [
      {
        "surface": "console",
        "slot": "contacts",
        "title": "CRM-Kontakte",
        "entry": "ui/index.html"
      },
      {
        "surface": "caller",
        "slot": "context",
        "title": "Anrufer-Kontext",
        "entry": "ui/caller.html"
      }
    ]
  }
}
```

Ersetze `<package-id>`, `<display-name>`, `<author-name>` und `<api-host>` durch deine eigene Kennung, deinen Titel, deinen Namen und den HTTPS-Hostnamen.

Setze `plugin.runtime` auf `ui_only`, wenn das Plugin nur isolierte UI-Seiten bereitstellt und kein WebAssembly-Modul enthält. Setze `plugin.runtime` auf `wasm`, wenn eine in `plugin.entry` genannte `.wasm`-Datei enthalten ist.

## WebAssembly-Schnittstelle {#webassembly-abi}

Du kannst `plugin.wasm` aus Rust, TinyGo, AssemblyScript, C oder WebAssembly Text bauen. NeoPBX prüft alle Modul-Importe und erlaubt genau einen Host-Import: `neopbx.host_call`. Ein Modul muss linearen Speicher, einen Allokator und die aufgerufenen Funktionen exportieren.

| Export oder Import | Signatur | Aufgabe |
|---|---|---|
| Export `memory` | Linearer Speicher | Gemeinsamer Puffer für Eingabe, Ausgabe und Host-Aufrufe. |
| Export `alloc` | `(len i32) -> i32` | Reserviert `len` Bytes im linearen Speicher und gibt die Startadresse zurück. |
| Export Einstiegsfunktion | `(ptr i32, len i32) -> i64` | Liest UTF-8-JSON ab `ptr..ptr+len` und liefert `(out_ptr << 32) \| out_len`. |
| Import `neopbx.host_call` | `(op_ptr i32, op_len i32, req_ptr i32, req_len i32) -> i64` | Ruft eine erlaubte NeoPBX-Operation auf und liefert `(resp_ptr << 32) \| resp_len`. |

Der Host reserviert den Antwortpuffer über `alloc` und schreibt UTF-8-JSON: `{"ok":true,"result":...}` bei Erfolg oder `{"ok":false,"error":"<code>","message":"<reason>"}` bei Fehlern.

### Anrufer-Suche {#caller-lookup}

Setze `plugin.lookup_provider` auf `true`, fordere `lookup.provide` an und exportiere `lookup_caller(ptr i32, len i32) -> i64`. NeoPBX ruft die Anrufer-Suche asynchron auf, damit das Klingeln nie auf ein Plugin wartet.

Das Eingabe-JSON enthält Rufnummer und Abteilungs-ID. Gib innerhalb der Frist von 750 ms UTF-8-JSON mit `name` und optional `company` zurück.

```wasm
(module
  (memory (export "memory") 1 2)
  (data (i32.const 0) "{\"name\":\"Ada Lovelace\",\"company\":\"Analytical Engines\"}")
  (func (export "alloc") (param $n i32) (result i32)
    i32.const 1024)
  (func (export "lookup_caller") (param $ptr i32) (param $len i32) (result i64)
    i64.const 54))
```

## Host-Aufrufe und Rechte {#host-operations-and-permissions}

Jedes angeforderte Recht muss aus der festen Positivliste stammen. Unbekannte Rechte werden beim Installieren abgewiesen. Sensible Rechte wie `call.control`, `call.dial`, `recording.view`, `network.outbound` und `chat.edit` erfordern eine erneute Bestätigung beim Erteilen.

Ein Plugin darf nie Notrufe, Rückrufe von Notrufstellen, Hilfetelefon-Anrufe, Server-Geheimnisse, Anmeldedaten, Rollen, Firewall-Regeln, direkten Asterisk-Zugriff oder das Löschen des Audit-Logs anfordern oder berühren.

| Aufruf | Erforderliches Recht | Hinweise |
|---|---|---|
| `kv.get`, `kv.set`, `kv.delete`, `kv.list` | `storage.kv` | Eigener Schlüssel-Wert-Speicher pro Plugin mit begrenzter Anzahl, Größe und 20 Schreibzugriffen pro Sekunde. |
| `http.request` | `network.outbound` | Nur an freigegebene Host-und-Port-Paare (Standardport 443), optional mit versiegelten Geheimnissen. |
| `departments.list` | `department.view` | Listet die Abteilungen auf, denen das Plugin zugewiesen ist. |
| `extensions.list`, `extensions.get` | `extension.view` | Nebenstellennummern und Namen ohne Anmeldedaten, IP-Adressen oder Notrufstandorte. |
| `phonebook.search`, `phonebook.get` | `phonebook.view` | Nur Firmen-Telefonbuch, nie persönliche Kontakte. |
| `phonebook.upsert`, `phonebook.delete` | `phonebook.edit` | Ändert Einträge im Firmen-Telefonbuch. |
| `calls.list`, `calls.get` | `call.view` | Gleicher Umfang wie die Anruflisten-API, ohne unterdrückte Nummern und Notrufe. |
| `calls.dial` | `call.dial` | Nur für eine angemeldete Person; liefert eine einmalige Bestätigungsanfrage, die erst nach Zustimmung im Konsolendialog ausgeführt wird, geprüft gegen ASCII-Ziffern, Land, Standort, Amtsvorwahl und Hilfetelefone. |
| `calls.hold` | `call.control` | Halten und Fortsetzen ohne Dialog, ausschließlich beim eigenen Nicht-Notruf- und Nicht-Hilfetelefon-Gespräch der angemeldeten Person. |
| `calls.transfer`, `calls.hangup` | `call.control` | Nur für eine angemeldete Person; liefert eine einmalige Bestätigungsanfrage für den Konsolendialog, nie bei oder zu Notrufen oder Hilfetelefonen. |
| `recordings.list` | `recording.view` | Nur für eine angemeldete Person und nur für Aufnahmen, die sie hören darf. |
| `voicemail.list` | `voicemail.view` | Nur für eine angemeldete Person und nur für deren freigegebene Sprachnachrichten. |
| `chat.send` | `chat.edit` | Sendet im Namen des Plugins in interne NeoPBX-Teamchats, sichtbar als Plugin gekennzeichnet. |
| `log.emit` | Keines | Schreibt bereinigte einzeilige Log-Einträge mit Minuten-Limit. |

Ausgehende HTTP-Anfragen fügen versiegelte Geheimnisse nur für genau den Host und Port ein, für den sie hinterlegt wurden, leiten sie nie über Weiterleitungen weiter und entfernen den geheimen Wert aus der Antwort, bevor das Plugin sie sieht. Für Hilfetelefone, Notrufe und Rückrufe von Notrufstellen werden keinerlei Plugin-Ereignisse ausgelöst.

## Konsolenseiten und Web-Telefon-Panels {#console-pages-and-web-caller-panels}

Deklariere UI-Slots unter `plugin.ui` mit `surface: "console"` oder `surface: "caller"`. Konsolenseiten öffnen unter `/plugins/<package-id>/<slot>` im Rahmen der Konsole. Panels erscheinen im Plugin-Bereich des Web-Telefons.

Binde `/plugin-ui/base.css` und `/plugin-ui/sdk.js` in jede HTML-Startdatei ein. Die Konsole überträgt die aktiven hellen oder dunklen Theme-Variablen automatisch in den Frame, sodass sich deine Seite ohne Kopieren in das NeoPBX-Design einfügt.

```html
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>CRM-Kontakte</title>
  <link rel="stylesheet" href="/plugin-ui/base.css">
</head>
<body>
  <main class="np-page">
    <h1>CRM-Kontakte</h1>
    <p class="np-muted" id="status">Verbinde...</p>
  </main>
  <script src="/plugin-ui/sdk.js"></script>
  <script src="./app.js"></script>
</body>
</html>
```

Nutze `window.neopbx` in `app.js`, um über die Brücke mit der Konsole zu sprechen:

```js
window.neopbx.ready((info) => {
  document.getElementById('status').textContent = 'Verbunden mit ' + info.pluginName;
});

async function loadContacts() {
  return window.neopbx.invoke('list_contacts', {});
}
```

Verfügbare SDK-Funktionen:

- `window.neopbx.ready(fn)` läuft nach dem Verbindungsaufbau und liefert Plugin-Metadaten, Oberfläche und anfänglichen Anrufer-Kontext.
- `window.neopbx.invoke(fn, input)` ruft eine exportierte WebAssembly-Funktion im Namen der angemeldeten Person auf. Der Server setzt die Plugin-ID selbst und prüft die Schnittmenge aus den Rechten der Person und des Plugins.
- `window.neopbx.dial(number)` prüft die Nummer zuerst auf dem Server gegen ASCII-Ziffern, Land, Standort, Amtsvorwahl und Hilfetelefone und öffnet dann einen Bestätigungsdialog der Konsole mit der bereinigten Nummer und dem Plugin-Namen. Notrufe und Hilfetelefone werden vor dem Dialog und erneut beim Wählen abgewiesen; bestätigte Anrufe tragen im Audit-Log die Kennzeichnung des Plugins.
- `window.neopbx.notify(text)` zeigt eine ratenbegrenzte Textmeldung mit Plugin-Namen ohne den Fokus zu übernehmen.
- `window.neopbx.navigate(slot)` wechselt zu einem anderen Konsolen-Slot desselben Plugins.

::: warning
Dateien unter `ui/` werden über `/plugin-ui/` ohne Sitzungs-Cookie ausgeliefert, damit der Frame mit einer isolierten Herkunft (`sandbox="allow-scripts"`) laufen kann. Lege nie Geheimnisse, Token oder Kundendaten in statische UI-Dateien. Lade dynamische Daten über `window.neopbx.invoke`.
:::

### Frame-Isolation und Browser-Grenzen {#frame-isolation-and-browser-limits}

HTML-, SVG- und XML-Dateien unter `/plugin-ui/` liefern eine Content Security Policy mit `sandbox allow-scripts` (bei SVG und XML zusätzlich `script-src 'none'`), `default-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, `object-src 'none'`, `frame-src 'none'`, `webrtc 'block'`, `X-Content-Type-Options: nosniff` und `Origin-Agent-Cluster: ?1`. Selbst beim direkten Öffnen in einem Browser-Tab bleibt die Seite auf einer isolierten Herkunft (`null`) ohne Zugriff auf die Konsolen-API oder das öffnende Fenster. Die Konsole selbst sendet `X-Frame-Options: DENY` und lädt nie in einem Plugin-Frame.

In Chromium-basierten Browsern trennt `Origin-Agent-Cluster: ?1` das Plugin-Panel in einen eigenen Renderer-Prozess, sodass Auflegen und Notrufe auch bei einer Endlosschleife im Plugin bedienbar bleiben. Da Firefox und Safari keine getrennte Thread-Isolation für Sandbox-Frames garantieren, werden Web-Telefon-Panels dort nicht eingebunden, während Konsolenseiten nutzbar bleiben. Während eines Notrufs wird kein Plugin-Panel eingebunden oder offengehalten, und während ein Anruf klingelt bleibt ein Panel mit `inert` gesperrt.

HTTP-Sicherheitsheader können Timing-Seitenkanäle oder browserseitiges Vorabladen nicht vollständig unterdrücken. Halte vertrauliche Daten deshalb hinter serverseitigen Rechteprüfungen.

## Prüfen, signieren und verteilen {#validate-sign-and-distribute}

Erzeuge einmalig einen Ed25519-Herausgeberschlüssel und bewahre die private Datei sicher auf:

```bash
neopbx-server pkg keygen --key-id <key-id> -o <key-file>
```

Ersetze `<key-id>` durch eine kurze Schlüsselkennung und `<key-file>` durch den Zielpfad für den privaten PEM-Schlüssel (Dateirecht `0600`). Gib nur den ausgegebenen öffentlichen Schlüssel und die Schlüsselkennung an Administratoren weiter.

Prüfe dein Plugin-Verzeichnis, packe und signiere das Archiv und überprüfe anschließend die Signatur:

```bash
neopbx-server pkg validate <plugin-dir>
neopbx-server pkg pack --key <key-file> --key-id <key-id> -o <out-file> <plugin-dir>
neopbx-server pkg verify --pubkey <public-key> --key-id <key-id> <out-file>
```

Ersetze `<plugin-dir>` durch deinen Plugin-Ordner, `<key-file>` und `<key-id>` durch deinen Signaturschlüssel, `<out-file>` durch die `.neopkg`-Zieldatei und `<public-key>` durch den Base64-Schlüssel aus `pkg keygen`.

Um mehrere Pakete über ein signiertes HTTPS-Verzeichnis anzubieten, erzeuge aus einem Ordner mit `.neopkg`-Dateien einen Index:

```bash
neopbx-server pkg index --base-url https://<directory-host>/<path> --name "<directory-name>" --key <key-file> --key-id <key-id> -o <index-file> <packages-dir>
```

Ersetze `<directory-host>` und `<path>` durch die HTTPS-Adresse der `.neopkg`-Dateien, `<directory-name>` durch den Verzeichnisnamen in der Konsole, `<key-file>` und `<key-id>` durch deinen Signaturschlüssel, `<index-file>` durch den Ausgabepfad der JSON-Datei und `<packages-dir>` durch den Ordner mit den gepackten Archiven.
