---
title: Faxeinstellungen und Grenzen
description: Die Faxeinstellungen des Servers mit ihren Standardwerten, die Grenzen für Dateien und das Senden, und wer Faxe lesen, senden und verwalten darf.
order: 3
---

Die Faxeinstellungen stehen in der Konsole unter **Einstellungen**, **Mail und Fax**, oder in `neopbx fax settings` und `neopbx fax settings-set`. Ändern braucht `server.config`.

Oben steht, was Admins ändern: **Neue Nummern nehmen Faxe an**, **Weiterleiten per Mail**, **Faxe aufbewahren, Tage**, **Text des Deckblatts** und das [Archiv](#copy-faxes-to-a-backup-target). **Fax per Mail** und **Erweitert** sind zugeklappt; der Kopf von **Erweitert** nennt jede Einstellung darin, die nicht auf ihrem Standard steht.

![Die Faxeinstellungen](shot:docs-fax-settings-de)

## Einstellungen {#settings}

| In der Konsole | Einstellung | Standard | Was sie tut |
|---|---|---|---|
| Neue Nummern nehmen Faxe an | `detect_new_numbers` | **Jede neue Nummer** (`all`) bei einer neuen Installation, **Keine** (`off`) nach einem Update | Welche Nummern ab dem Eintragen auf Faxgeräte horchen. **Nur die Durchwahl einer Person** (`direct`) lässt nur Nummern horchen, die direkt zu einer Person führen. Früher eingetragene Nummern behalten, was sie haben. |
| Faxe aufbewahren, Tage | `retention_days` | 365 | Ältere Faxe werden einmal pro Stunde mit ihren Dateien gelöscht; 0 behält sie. |
| Text des Deckblatts | `cover_template` | leer | Der Text des Deckblatts. Leer nimmt den eingebauten Text in der Sprache des Absenders. |
| Horchzeit in Sekunden | `detect_seconds` | 5 | Wie lange eine Nummer oder Leitung nach der Annahme horcht, 2 bis 15 Sekunden. Hebt jemand ab, endet es früher. |
| Fehlerkorrektur | `ecm` | an | Fehlerkorrektur. |
| T.38 nutzen, wo der Trunk es anbietet | `t38` | an | Aus sendet jedes Fax als Audio. |
| T.38 für Faxgeräte an Analogadaptern | `adapter_t38` | an | Faxgeräte hinter Analogadaptern nutzen T.38. |
| Höchste Geschwindigkeit | `max_rate_bps` | 14400 | 4800, 9600 oder 14400 bit/s. Eine niedrigere hilft auf Leitungen, auf denen Faxe abbrechen. |
| Auflösung | `resolution` | Fein | Fein (204 mal 196 Punkte pro Zoll) oder Normal (204 mal 98) für gesendete Faxe. |
| Versuche pro Fax, Minuten zwischen den Versuchen | `attempts`, `retry_minutes` | 3, 5 | Versuche eines Faxes, dessen Grund vorübergehen kann, und die Minuten dazwischen. |
| Größte Datei in MB, Höchstens Seiten einer Datei | `max_upload_bytes`, `max_pages` | 20 MB, 50 | Die größte Datei und die meisten Seiten eines Faxes zum Senden, 1 bis 50 MB und 1 bis 200 Seiten. |
| Faxe pro Person in 10 Minuten | `max_faxes_per_10_minutes` | 30 | Faxe, die eine Person in 10 Minuten aus der Konsole oder über die API senden darf. |

Alles ab **Horchzeit in Sekunden** steht unter **Erweitert**, zusammen mit den beiden Grenzen für das Weiterleiten unten.

Die Vorlage des Deckblatts nimmt `{to_name}`, `{to_number}`, `{from_name}`, `{from_extension}`, `{company}`, `{from_fax}`, `{date}`, `{pages}`, `{subject}` und `{note}`. Eine Zeile, deren Platzhalter alle leer sind, fällt weg.

Lass zum Beispiel nur neue Durchwahlnummern horchen:

```bash
neopbx fax settings-set --detect-new-numbers direct
```

## Weiterleiten per Mail {#forwarding-by-mail}

Wer ein Fax liest, kann es als PDF weitermailen. **Weiterleiten per Mail** legt fest, wohin es darf: **An jede Adresse**, **Nur an diese Domains** mit der Liste unter **Domains**, eine pro Zeile, oder **Aus**. Eine Domain darf Umlaute enthalten, etwa `bücher.example`; eine Adresse passt in beiden Schreibweisen. Die beiden Grenzen stehen unter **Erweitert**.

| In der Konsole | Einstellung | Standard | Was sie tut |
|---|---|---|---|
| Weiterleiten per Mail | `forward` | `any` | An jede Adresse (`any`), nur an Adressen der genannten Domains (`domains`) oder `off` |
| Domains | `forward_domains` | leer | Die Domains für `domains`, höchstens 50 |
| Adressen pro Weiterleitung | `forward_addresses` | 5 | Adressen pro Weiterleitung, 1 bis 20 |
| Weiterleitungen pro Person und Stunde | `forwards_per_hour` | 20 | Weiterleitungen pro Person und Stunde, 1 bis 1000 |

Dasselbe mit der Kommandozeile, zum Beispiel nur an die eigene Domain:

```bash
neopbx fax settings-set --forward domains --forward-domains fernhill.example
```

Ein Fax über etwa 10 MB geht nicht per Mail. Ein Admin, der als eine andere Person angemeldet ist, kann nicht in ihrem Namen weiterleiten.

## Faxe auf ein Sicherungsziel kopieren {#copy-faxes-to-a-backup-target}

NeoPBX kann das PDF jedes empfangenen und gesendeten Faxes in einen Ordner, auf einen SFTP-Server oder in einen S3-Speicher kopieren. Lege zuerst unter [Sicherung](/docs/server/backup) ein Ziel an.

1. Öffne **Einstellungen**, **Mail und Fax**. Wähle unter **Archiv** bei **Archivieren nach** das Ziel.
2. Lege **Archivieren nach (Tagen)** fest. Bei 0 wird jedes Fax innerhalb einer Stunde kopiert.
3. Entscheide, ob du **Kopien behalten, wenn Faxe zu alt werden** aktivierst. Ist die Option aus, wird eine Kopie mit ihrem Fax gelöscht, sobald **Faxe aufbewahren, Tage** abgelaufen ist. Ist sie an, bleibt die Kopie, und ein Fax wartet auf dem Server, bis es seine Kopie hat. Löscht jemand ein Fax, wird die Kopie immer mit gelöscht.

![Das Faxarchiv in der Konsole](shot:fax-archive-de)

Die Kopien sind einfache PDF-Dateien. Gib deshalb nur Personen Zugriff auf das Ziel, die alle Faxe lesen dürfen. Bei mehreren Firmen auf einem Server gehen die Faxe aller Firmen auf das eine Ziel. Kopien bleiben auf einem Ziel, das du löschst. Die Namen nennen Zeit, Richtung und Faxpostfach, nicht die Nummern. Die Faxe bleiben auf dem Server. Ein gescheitertes Fax wird nicht kopiert. Schlägt eine Kopie fehl, versucht NeoPBX es jede Stunde erneut. Den Fehler zeigen die Admin-Startseite und diese Seite.

Das Archiv ändern braucht `server.config`; das Ziel zu wählen braucht außerdem `backup.view`. Ist ein Archiv eingestellt, kann es nur eine angemeldete Person auf ein anderes Ziel umstellen oder ausschalten. Ohne Archiv bekommen Faxe, die noch keine Kopie haben, auch keine mehr; die Konsole nennt dir die Anzahl, bevor du bestätigst. So stellst du das Archiv mit der Kommandozeile ein, `3` ist hier die ID des Ziels:

```bash
neopbx fax settings-set --archive-target-id 3 --archive-after-days 7 --archive-keep true
```

## Grenzen {#limits}

- Dateien zum Senden: PDF, PNG, JPEG, GIF, WebP, BMP und TIFF. Mehrere Dateien werden ein Fax, höchstens 20, in der Reihenfolge, in der du sie hinzufügst. Größe und Seitenzahl zählen zusammen.
- PDFs brauchen Poppler (`pdfinfo` und `pdftoppm`) auf dem Server. Das Docker-Image und die native Installation bringen es mit. Ohne Poppler bietet die Konsole nur Bilder an.
- Ein Empfänger pro Fax.
- Der Server macht aus zwei Uploads gleichzeitig Seiten. Ein dritter wartet bis zu 30 Sekunden und wird dann abgelehnt; versuch es einen Moment später noch einmal.
- Eine Datei in Seiten umzuwandeln darf zwei Minuten dauern, plus 15 Sekunden für jede Seite, die **Höchstens Seiten einer Datei** erlaubt: 14,5 Minuten bei 50 Seiten. Ein Bild oder eine Seite eines PDFs darf eine Minute brauchen. Danach wird die Datei abgelehnt.
- Ein nginx vor NeoPBX gibt ab Werk nach 60 Sekunden auf, und dann wird das Fax nicht gesendet. Erhöhe dort `proxy_read_timeout`, wenn du sehr große Dateien sendest.
- Empfangene Faxe: höchstens 200 Seiten und etwa 67 MB. Ein empfangenes Fax geht bis etwa 10 MB mit dem PDF als Anhang per Mail; ein größeres sagt, dass man es in der Konsole öffnen soll.
- Ein Fax darf eine Stunde laufen.

## Wer was darf {#who-may-do-what}

Jede Person mit Nebenstelle hat ein eigenes Faxpostfach, und jede Abteilung hat eins. NeoPBX legt sie selbst an.

| Postfach | Gelesen von | Gesendet von |
|---|---|---|
| Das eigene Postfach einer Person | Der Person und `fax.edit` in seiner Abteilung | Nur der Person |
| Ein Abteilungspostfach oder ein geteiltes Postfach | Seinen Mitgliedern und `fax.view` oder `fax.edit` in seiner Abteilung | Seinen Mitgliedern und `fax.send` zusammen mit `fax.view` oder `fax.edit` in seiner Abteilung |

- `fax.edit` verwaltet Postfächer und hilft beim Postfach einer Person, wenn ein Fax scheitert: Es sendet ein gescheitertes Fax erneut oder hält eins in der Warteschlange an. `fax.view` und `fax.send` erreichen das eigene Postfach einer Person nie.
- Wer die Faxe einer anderen Person liest, nutzt ein geteiltes Postfach oder die Mailadressen des Postfachs.
- Das Postfach einer Person gehört der Person, nicht der Nebenstelle. Wechselt eine Nebenstelle die Hand, beginnt die nächste Person mit einem leeren Postfach, und die vorige behält ihres, solange ihr Konto besteht. Sie kann es ohne Nebenstelle lesen, aber nicht daraus senden.
- Zum Senden brauchst du eine eigene Nebenstelle. Ihre ausgehenden Regeln bestimmen, welche Nummern du faxen darfst.
- Damit eine Nummer Faxe annimmt, braucht es `number.edit` in der Abteilung der Nummer. Bei einer Leitung braucht es `number.edit` in jeder Abteilung, die die Leitung nutzen darf.
- Ein API-Token mit ausgewählten Berechtigungen braucht `fax.view`, `fax.send` oder `fax.edit`, um die Postfächer zu lesen, die sein Konto liest. Ein API-Token braucht zusätzlich `fax.send`, um Faxe zu senden, weiterzuleiten oder zu löschen, auch aus einem Postfach, das sein Konto liest.
