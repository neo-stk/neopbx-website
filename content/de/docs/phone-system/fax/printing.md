---
title: Empfangene Faxe drucken
description: Ein Faxpostfach druckt jedes empfangene Fax auf einem Netzwerkdrucker, und was passiert, wenn der Drucker aus ist oder kein Papier hat.
order: 7
---

Ein Faxpostfach kann jedes empfangene Fax drucken. Das Fax bleibt im Postfach und geht wie bisher per Mail hinaus.

## Drucker hinzufügen {#add-a-printer}

Fast jeder Netzwerkdrucker der letzten zehn Jahre funktioniert: Er braucht IPP, was die Hersteller oft AirPrint oder IPP Everywhere nennen.

1. Öffne **Einstellungen**, **Mail und Fax** und wähle unter **Drucker** **Drucker hinzufügen**.
2. Nimm deinen Drucker aus der Liste oder gib seinen Namen oder seine IP-Adresse ein. Den Rest findet der Server selbst.
3. Wähle im Menü des Druckers **Testseite drucken**. Die Zeile darunter sagt, wie es ging.

Unter **Mehr** stehen der Name, beidseitiger Druck, die Zahl der Kopien und Benutzername und Passwort, falls der Drucker danach fragt. Bei mehreren Firmen auf einem Server kann ein Drucker zu einer Abteilung gehören.

Auf der Kommandozeile setzt du für `<printer-address>` den Namen oder die IP-Adresse des Druckers ein:

```bash
neopbx fax printer-add --address <printer-address> --name Office
neopbx fax printer-test 1
```

Die Liste ist leer, wenn sich im Netzwerk des Servers keine Drucker melden können, zum Beispiel im Rechenzentrum oder wenn NeoPBX in Docker läuft. Gib dann die Adresse ein. Der Server muss den Drucker erreichen: Aus einem Rechenzentrum braucht es dafür ein VPN in dein Büro oder [einen Computer im Büro, der für ihn druckt](/docs/phone-system/fax/print-through-a-computer). Läuft CUPS auf dem Server selbst, geht es auf Port 631; andere Ports des Servers nimmt NeoPBX nicht an.

## Den Drucker eines Postfachs wählen {#choose-the-printer-for-a-box}

Öffne das Postfach unter **Supervisor**, **Anrufe**, **Faxpostfächer** und wähle den Drucker unter **Empfangene Faxe drucken**. **Nicht drucken** ist der Standard.

## Ein einzelnes Fax drucken {#print-a-single-fax}

**Drucken** in einem offenen Fax druckt es auf dem Drucker seines Postfachs, empfangen oder gesendet, für alle, die es lesen dürfen. Im Web-Telefon und in den Apps geht das auch, oder mit `neopbx fax print 17`. Ein API-Token braucht dafür `fax.send`. Jede Person kann in fünf Minuten 20 Faxe drucken. Gibt es mehr als einen Drucker, steht im Menü des Faxes **Auf anderem Drucker drucken**.

## Wenn der Drucker nicht druckt {#when-the-printer-does-not-print}

Das Fax wartet und wird bis zu zwei Wochen lang von selbst gedruckt, sobald der Drucker wieder bereit ist. Das offene Fax und die Zeile des Druckers sagen, was fehlt. Nach zwei Minuten sagt es auch die **Startseite** der Verwaltung.

| Die Meldung | Was du tust |
|---|---|
| Der Drucker ist aus oder nicht erreichbar. | Schalte ihn ein. Ist er an, hat sich vielleicht seine IP-Adresse geändert: Gib ihm eine feste oder trag seinen Namen ein. |
| Der Drucker hat kein Papier mehr. Im Drucker steckt Papier fest. Eine Klappe des Druckers ist offen. Der Drucker hat keinen Toner oder keine Tinte mehr. | Behebe es am Drucker. Das Fax kommt danach von selbst. |
| Der Drucker zeigt ein neues Zertifikat. | Hast du den Drucker getauscht oder zurückgesetzt, wähle **Neuem Zertifikat vertrauen**. Sonst finde zuerst heraus, was unter seiner Adresse antwortet. |
| Der Drucker lehnt die Anmeldung ab. | Gib Benutzername und Passwort noch einmal ein. |
| Der Drucker nimmt das Passwort nur unverschlüsselt. | Schalte am Drucker IPPS oder HTTPS ein. Geht das nicht und ist dir das Netzwerk sicher genug, schreib `ipp://` vor seine Adresse und gib das Passwort noch einmal ein. |
| Jemand hat es am Drucker abgebrochen. | Wähle **Noch einmal drucken**, wenn du es brauchst. |
| Vielleicht schon gedruckt. Sieh dort nach, bevor du es noch einmal druckst. | Der Drucker ging mittendrin aus, also weiß niemand, ob das Fax herauskam. Sieh am Drucker nach und wähle **Noch einmal drucken**, wenn es fehlt. |

Eine Faxseite, die viel länger als das Papier ist, kommt auf mehreren Blättern heraus.

Jedes Fax kommt einmal heraus, auch wenn der Server mittendrin neu startet. Wer ein Fax löscht, hält auch seinen Druck an.
