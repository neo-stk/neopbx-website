---
title: Fax per Mail
description: Lass Leute ein Fax senden, indem sie eine Mail mit dem Dokument im Anhang schreiben, und leg fest, wie NeoPBX den Absender prüft.
order: 4
---

Mit Fax per Mail sendet eine Person ein Fax, indem sie das Dokument an eine Adresse der Telefonanlage mailt. NeoPBX liest dieses Postfach über IMAP und sendet jede Mail einer bekannten Person als Fax aus ihrem eigenen Faxpostfach. Es ist aus, bis ein Admin es einschaltet.

## Einrichten {#set-it-up}

1. Leg bei deinem Mailserver ein Postfach für Faxe an, zum Beispiel `fax@` deiner Domain. Kann der Mailserver `fax+<irgendwas>@` dorthin zustellen, können Leute die Nummer in die Adresse schreiben.
2. Öffne in der Konsole **Einstellungen**, **Mail und Fax** und trag unter **Fax per Mail** das Postfach ein: Server, Port, Sicherheit, Benutzername, Passwort und Ordner. Prüf es und schalte es dann ein.
3. Leg fest, wie NeoPBX den Absender prüft (unten), und wo die Nummer steht: in der Adresse (`fax+03023125417@` deine Domain) oder als ganzer Betreff.
4. Jede Person findet ihre Adresse, mit ihrem Geheimnis, wenn Geheimnisse an sind, im Formular zum Faxsenden oder mit:

   ```bash
   neopbx fax mail-address
   ```

## Den Absender prüfen {#proving-the-sender}

Eine Absenderzeile beweist nichts. Eine Mail wird nur dann ein Fax, wenn eins davon zutrifft:

- **Die Prüfungen deines Mailservers.** Trag den Namen ein, den dein Mailserver in `Authentication-Results` schreibt. Eine Mail wird angenommen, wenn dieser Header sagt, dass DKIM oder SPF für die Domain des Absenders bestanden ist. Ein bestandenes DMARC allein reicht nicht: Lass den Mailserver seine Ergebnisse für DKIM und SPF in denselben Header schreiben. Schreibt er einen Header je Filter, setz `NEOPBX_FAX_MAIL_ALL_AUTH_HEADERS=on`, aber nur, wenn er Header mit seinem eigenen Namen aus eingehenden Mails entfernt. Diese Prüfungen beweisen die Domain, nicht die Person: Wer Mails für die Domain senden darf, kann im Namen eines Kollegen faxen. Nutz es nur für Domains, deren Mail du betreibst oder der du vertraust.
- **Ein Geheimnis in der Adresse.** Die Adresse jeder Person trägt ein eigenes Geheimnis. Es beweist die Mail allein, aber jeder, der die Adresse in einer Mail sieht, sieht das Geheimnis. `neopbx fax mail-new-secret` macht ein neues und beendet das alte.

Ohne eins von beiden lässt sich Fax per Mail nicht einschalten.

## Was gesendet wird {#what-gets-sent}

- Jeder Anhang, der Reihe nach: PDF, PNG, JPEG, GIF, WebP, BMP und TIFF. Eine Mail mit einem Anhang anderer Art wird ganz abgelehnt.
- Mit Deckblatt wird der Text der Mail zur Notiz auf dem Deckblatt und der Betreff zu seinem Betreff.
- Die ausgehenden Regeln des Absenders gelten wie bei einem Fax aus der Konsole.
- Eine Person sendet höchstens `max_per_hour` Faxe pro Stunde per Mail (20 ab Werk).

Wandelt der Server gerade andere Dateien in Faxe um, wartet eine Mail, höchstens eine Stunde. Ist der Server dann noch beschäftigt, bekommt der Absender eine Antwort. Kann keine Antwort rausgehen, bleibt die Mail als gelesen im Postfach. Markiere sie als ungelesen, damit NeoPBX es noch einmal versucht.

Geht beim Umwandeln auf dem Server etwas schief, versucht er die Mail eine Stunde lang wieder. Danach legt er sie beiseite: Sie bleibt als gelesen im Postfach, auch wenn `delete` an ist. Der Absender bekommt eine Mail, wenn der Server eine schicken kann, und im Audit-Log steht ein Eintrag.

Automatische Mails, Mailinglisten und Unzustellbarkeitsmeldungen werden übergangen. Jede andere Ablehnung wird per Mail mit dem Grund beantwortet, höchstens einmal pro Stunde und Absender. Das Fax steht in den gesendeten Faxen der Person, und der Sendebericht geht an ihre Adresse.

## Einstellungen {#settings}

| Einstellung | Standard | Was sie tut |
|---|---|---|
| `enabled` | aus | Das Postfach lesen |
| `host`, `port`, `security`, `username`, `password`, `folder` | 993, `tls`, `INBOX` | Das Postfach |
| `address` | | Die Adresse des Postfachs, ohne `+`-Teil |
| `number_in` | `address` | Wo die Nummer steht: `address` oder `subject` |
| `authserv_id` | leer | Der Name deines Mailservers in `Authentication-Results`; leer vertraut keinem Header |
| `secrets` | an | Das Geheimnis einer Person in der Adresse beweist ihre Mails |
| `cover` | an | Der Text der Mail wird zum Deckblatt |
| `max_per_hour` | 20 | Faxe pro Person und Stunde per Mail, 1 bis 500 |
| `poll_seconds` | 60 | Sekunden zwischen zwei Lesevorgängen, 15 bis 3600 |
| `delete` | an | Bearbeitete Mails löschen; aus markiert sie nur als gelesen |

Dieselben Einstellungen gibt es mit `neopbx fax mail` und `neopbx fax mail-set`. Das Passwort wird versiegelt gespeichert und nie wieder angezeigt.
