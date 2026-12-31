---
title: Türstationen
description: Öffne die Tür aus dem Gespräch und sieh über die Kamera der Türstation, wer draußen steht.
order: 27
---

Eine Türstation klingelt wie jedes andere Telefon. Wen du für sie einträgst, der kann im Gespräch die Tür öffnen und sieht beim Klingeln ihre Kamera.

![Ein Anruf der Haustür im Web-Telefon mit Kamera und Türöffner](shot:door-call)

## Tür einrichten {#set-up-a-door}

1. Gib der Türstation eine Nebenstelle ohne Person: Öffne **Admin**, **Geräte**, **Räume und Türen** und wähle **Hinzufügen**. Lege dort ein SIP-Gerät an und melde die Station mit dessen Zugangsdaten an. Steht das Modell unter den [unterstützten Telefonen](/docs/server/provisioning), richte sie als Telefon ein.
2. Wähle auf der Seite der Nebenstelle **Zur Türstation machen**. Trage unter **Code, der die Tür öffnet** den Code ein, der an der Station eingestellt ist.
3. Füge unter **Wer sie öffnen darf** die Personen hinzu. Sonst kann niemand die Tür öffnen, auch kein Administrator. Das Recht gehört zur Nebenstelle: Wer sie als Nächstes von jemandem mit `door.edit` bekommt, kann die Tür ebenfalls öffnen.
4. Wähle **Speichern**.

![Wer die Haustür öffnen darf, ihre Taste und ihre Kamera](shot:door-settings)

NeoPBX speichert den Code verschlüsselt und zeigt ihn nie wieder an. Er steht in keinem Protokoll, und die Aufzeichnung eines Gesprächs ist still, während der Code gesendet wird.

## Tür öffnen {#open-the-door}

Nimm zuerst den Anruf an. Wähle dann im Web-Telefon, in der Desktop-App oder in der Telefon-App **Tür öffnen**. Am Tischtelefon drückst du die Rautetaste oder die Taste, die du unter **Taste im Gespräch** festgelegt hast.

- Die Tür öffnet nur, wer selbst im Gespräch ist. Eingetragen zu sein reicht nicht.
- Solange der Anruf gehalten wird, kannst du die Tür nicht öffnen.
- Tasten, die jemand im Gespräch drückt, kommen nie bei der Station an. Auch wer den Code kennt, kann ihn also nicht eintippen.
- Eine Person kann eine Tür alle drei Sekunden und sechsmal pro Minute öffnen.
- Mit **Auch vom Handy der Person** wirkt die Taste auch am Handy, wenn der Anruf dorthin weitergeleitet wurde. Das ist zunächst aus, denn eine Rufnummer allein beweist nicht, wer anruft.
- Solange der Server nicht läuft, öffnet kein Anruf eine Tür. Die Station klingelt dann noch bei Anrufen von außen und erreicht den Notruf, aber wenn jemand an ihr klingelt, klingelt kein Telefon.

Das [Audit-Protokoll](/docs/administration/audit-log) nennt bei jedem Öffnen die Person, die Tür und den Anruf.

## Kamera zeigen {#show-the-camera}

Trage unter **Kamera** die Adresse eines Standbilds oder eines MJPEG-Streams ein, dazu die Zugangsdaten, falls die Kamera welche verlangt. Die Adresse braucht `https` oder muss in den Netzen des Servers liegen.

Der Server holt das Bild. Die Apps erfahren deshalb weder Adresse noch Passwort. Das Bild sieht nur, wer die Tür öffnen darf, und nur während die Tür bei ihm klingelt oder er mit ihr spricht. Es wechselt einmal pro Sekunde. Ein Tischtelefon zeigt das Video der Station, wenn beide es im Gespräch unterstützen.

## Türstation einstellen {#set-the-door-station}

| Station | Was einzustellen ist |
|---|---|
| Grandstream GDS37xx und GDS372x | NeoPBX schreibt den Code in die Datei der Station, wenn es sie einrichtet. Adresse der Kamera: `/snapshot/view0.jpg` auf der Station. |
| Akuvox | Stelle denselben Code in den DTMF-Einstellungen des Türrelais ein. Er hat ein bis vier Ziffern. |
| Andere Stationen | Stelle denselben Code an der Station ein. Sie muss Töne als RFC 4733 oder SIP INFO annehmen. |

Schalte Töne im Sprachkanal (In-Band) an der Station aus. Sonst hört sie auch einen Code, den jemand als Ton vorspielt.

Bleibt die Tür zu, öffne **Mehr** und lass den Code stattdessen als **SIP INFO** senden.

## Berechtigungen {#permissions}

Zum Ansehen einer Tür brauchst du `extension.view`, zum Einrichten, Ändern und Entfernen `door.edit`. Dieses Recht haben zunächst nur Inhaber und Systemadmin, denn es entscheidet, wer ins Gebäude kommt. Mit `extension.edit` kannst du Nebenstellen ändern, aber keine Türen. Wer `door.edit` nicht hat, sieht die Adresse der Kamera nicht. Ein Inhaber kann das Recht unter [Rollen](/docs/administration/roles) einer anderen Rolle geben.

`door.edit` brauchst du auch, um zu ändern, wie sich jemand von der Liste einer Tür anmeldet: Passwortlinks, App-Einladungen, eine andere E-Mail-Adresse oder Anmeldequelle, das Ausschalten des zweiten Faktors und **Anmelden als**. Dasselbe gilt für Personen, die selbst `door.edit` haben.

Und du brauchst es, um eine Nebenstelle von der Liste einer Tür weiterzugeben:

- sie einer Person geben, auch dir selbst
- ein Telefon für sie einrichten oder ihre SIP-Zugangsdaten anzeigen oder erneuern
- sie für jemanden an einem geteilten Telefon anmelden oder ihre PIN festlegen
- das Handy oder die Weiterleitung der Person ändern, solange bei der Tür **Auch vom Handy der Person** eingeschaltet ist

Auch ein Manager, der für diese Personen Telefone einrichtet, braucht dieses Recht. Was Personen für sich selbst tun, etwa die eigene PIN festlegen, geht wie bisher.

Ist das Konto der Person deaktiviert, öffnet die Nebenstelle nichts, bis es wieder aktiv ist. Wird das Konto gelöscht oder der Person die Nebenstelle entzogen, bleibt sie auf der Liste, öffnet aber nichts. Gib sie jemandem oder wähle **Bearbeiten** und speichere die Tür, damit sie die Tür wieder öffnet.

Im Mehrfirmenbetrieb kannst du nur Personen aus der Firma der Tür eintragen.
