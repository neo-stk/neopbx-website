---
title: Faxe über einen Computer drucken
description: Erreicht der Server deinen Drucker nicht, druckt ein Computer im Büro mit der NeoPBX-Desktop-App die empfangenen Faxe.
order: 8
---

Ein Server im Rechenzentrum erreicht den Drucker in deinem Büro nicht. Ein Computer, der ihn erreicht, kann für ihn drucken: Die neue NeoPBX-Desktop-App unter Windows, macOS oder Linux holt die Faxe und druckt sie auf den Druckern dieses Computers. Erreicht der Server den Drucker selbst, [füge ihn am Server hinzu](/docs/phone-system/fax/printing); dann muss kein Computer an sein.

## Einrichten {#set-it-up}

Du brauchst ein Konto, das Faxpostfächer bearbeiten oder die Einstellungen des Servers ändern darf.

1. Öffne am Computer in der App **Einstellungen**, dann **Fax**, und schalte **Empfangene Faxe auf den Druckern dieses Computers drucken** ein. Der Schalter gilt für die Telefonanlage und das Konto, mit denen du angemeldet bist.
2. Öffne in der Konsole das Postfach unter **Supervisor**, **Anrufe**, **Faxpostfächer** und wähle unter **Empfangene Faxe drucken** einen der Drucker. Bei ihnen steht der Name des Computers.

Lass die App laufen, im Infobereich genügt. Nutzt du in der App mehrere Telefonanlagen, lass diese geöffnet: Die App holt Faxe nur von der, die sie zeigt. Unter **Einstellungen**, **Mail und Fax**, **Drucker** kannst du jeden Drucker umbenennen und beidseitigen Druck und Kopien einstellen. Eine Testseite gibt es für diese Drucker nicht: Schick zum Ausprobieren ein Fax an das Postfach.

Drucker, die Dateien schreiben, wie Microsoft Print to PDF, und **NeoPBX Fax** selbst werden nicht angeboten.

## Wer die Faxe sieht {#who-sees-the-faxes}

Wer diesen Computer nutzt, bekommt die Seiten aller Postfächer, die dort drucken. Das Drucksystem des Computers behält eine Kopie des Faxes, bis es gedruckt ist, und länger, wenn der Computer gedruckte Aufträge aufheben soll. Das Audit-Log nennt zu jedem Fax den Computer und das Konto.

Bei mehreren Firmen auf einem Server sind die Drucker für die Postfächer der eigenen Firma der Person, außer das Konto darf die Einstellungen des Servers ändern.

## Wenn der Computer aus ist {#when-the-computer-is-off}

Das Fax wartet bis zu zwei Wochen und wird gedruckt, sobald der Computer an ist und die App läuft. Jedes Fax wird einmal gedruckt, auch wenn die App oder der Computer mittendrin ausging.

Nach einem Tag sagt es die **Startseite** der Verwaltung. Alle, die das Fax lesen dürfen, können es öffnen und **Auf anderem Drucker drucken** wählen, auch im Web-Telefon und in den Apps. Sieh vorher am alten Drucker nach: Vielleicht kam das Fax dort noch heraus, bevor der Computer ausging.

| Die Meldung | Was du tust |
|---|---|
| Der Computer mit diesem Drucker ist aus, oder NeoPBX läuft dort nicht. | Schalte den Computer ein und öffne NeoPBX. |
| Der Computer hat diesen Drucker nicht mehr. | Schließ ihn wieder an oder wähle für das Postfach einen anderen Drucker. |
| Vielleicht schon gedruckt. Sieh dort nach, bevor du es noch einmal druckst. | Der Auftrag wurde am Computer gelöscht, oder etwas ging mittendrin aus. Sieh am Drucker nach und wähle **Noch einmal drucken**, wenn das Fax fehlt. |
| Ein Administrator hat einen Drucker entfernt. | Schalte den Schalter in der App aus und wieder ein, um ihn erneut anzubieten. |

## Dort nicht mehr drucken {#stop-printing-there}

Schalte den Schalter in der App aus. Die Drucker verschwinden aus der Liste, ihre Postfächer drucken nicht mehr, und was auf dem Computer noch wartet, wird nicht gedruckt.

Wird das Konto gelöscht, das am Computer angemeldet ist, bleiben seine Drucker bei ihren Postfächern, und die **Startseite** der Verwaltung sagt, dass sie keine Faxe mehr drucken. Der Hinweis öffnet das Postfach: Wähle dort einen anderen Drucker. Meldet sich jemand anderes an diesem Computer an und schaltet den Schalter ein, erscheinen die Drucker als neue, und die Person bekommt ein Fax erst, wenn einer davon für ein Postfach gewählt wurde.
