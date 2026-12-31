---
title: Faxe senden und lesen
description: Lies die Faxe, die dich erreichen, sende ein PDF oder Bilder als Fax, verfolge, wie weit es ist, und nimm einen Anruf als Fax an.
order: 5
---

Sobald du eine Nebenstelle hast, hast du ein eigenes Faxpostfach. Es gehört nur dir. Außerdem liest du das Faxpostfach deiner Abteilung. Alles steht im Menü des Web-Telefons unter **Fax**, auf dem Handy unter **Mehr**.

![Die Faxe im Web-Telefon mit einem geöffneten empfangenen Fax](shot:docs-fax-tab-de)

## Ein Fax lesen {#read-a-fax}

Die Liste zeigt empfangene und gesendete Faxe, das neueste oben. Ungelesene Faxe sind fett, und das Menü zählt sie. Liest du mehr als ein Faxpostfach, wähl über der Liste eins aus, um nur ihre Faxe zu sehen.

Wähl ein Fax, um es zu öffnen. Es zeigt eine Seite groß und die anderen daneben; mit den Pfeiltasten blätterst du. Von dort aus:

- **Per Fax antworten** öffnet ein neues Fax an die Nummer des Absenders.
- **Anrufen** ruft die Nummer an.
- **PDF** lädt das Fax herunter.
- Unter **Mehr**: **Per Mail weiterleiten…**, **Als ungelesen markieren** und **Löschen…**. Löschen entfernt das Fax für alle, die das Faxpostfach lesen.

Mit **Auswählen** über der Liste markierst du mehrere Faxe und löschst sie auf einmal. Kommt ein Fax an, sagt es die Seite. Der Browser zeigt „Neues Fax“, solange der Reiter im Hintergrund ist, und auch ohne offenen NeoPBX-Tab, wenn unter **Einstellungen** **Anrufe in diesem Browser bekommen, wenn kein Tab offen ist** an ist. Eine Seite, die sich nicht zeichnen ließ, sagt „Diese Seite konnte nicht angezeigt werden.“ mit **Erneut versuchen**.

## Ein Fax senden {#send-a-fax}

1. Wähl **Fax senden**. Du kannst auch auf der Seite einer Person mit Faxnummer mit **Fax** beginnen.
2. Gib unter **An** eine Faxnummer oder den Namen eines Kontakts ein.
3. Zieh ein PDF oder Bilder ins Fenster oder wähl sie aus. Mehrere Dateien werden ein Fax, in der gezeigten Reihenfolge.
4. Schalte **Deckblatt** ein, wenn du eins willst, und gib einen Betreff und eine Notiz für den Empfänger ein.
5. Prüf die Seiten, wie der Empfänger sie bekommt. Wähl eine Seite, um sie groß zu lesen; **Zurück zum Fax** bringt dich zurück, ohne dass etwas verloren geht.
6. Wähl **2 Seiten senden**; die Schaltfläche zählt die Seiten.

![Das Sendeformular mit PDF und Nummer](shot:docs-fax-sender-de)

![Eine Seite der Vorschau groß geöffnet](shot:docs-fax-viewer-de)

Darfst du aus mehr als einem Faxpostfach senden, wählst du es unter **Von**. Dein eigenes ist voreingestellt. Die ausgehenden Regeln deiner Nebenstelle gelten. Eine Nummer, die du nicht anrufen darfst, lehnt das Formular also ab, bevor irgendetwas gewählt wird; [Probleme mit Faxen](/docs/phone-system/fax/problems#before-a-fax-is-sent) nennt jede Meldung. Ein Fax an die interne Nummer eines anderen Faxpostfachs kommt dort sofort an, ohne Anruf.

Zum Senden brauchst du eine eigene Nebenstelle. Ohne kannst du dein Faxpostfach weiter lesen.

## Ein Fax verfolgen {#follow-a-fax}

Ein Fax unterwegs sagt in der Liste und im geöffneten Fax, wo es steht: „Wartet auf das Senden“, „Wählt“, „Verbunden“, „Sendet Seite 3 von 7, noch etwa 2 Minuten“. Der Balken darunter bewegt sich, während eine Seite durchgeht. Das geöffnete Fax hakt die fertigen Seiten ab. Ein ankommendes Fax zeigt jede Seite, sobald sie da ist; wie viele noch folgen, weiß niemand, deshalb nennt es keine Zeit. War besetzt oder hat niemand abgenommen, versucht NeoPBX es von selbst noch einmal und sagt, wann: „Besetzt, neuer Versuch um 14:05 (2 von 3)“.

![Ein Fax wird Seite für Seite gesendet](shot:docs-fax-progress-de)

- **Abbrechen** hält es bei jedem Schritt vor seiner letzten Seite an. Seiten, die schon raus sind, bleiben beim Empfänger.
- Ein Fax, das nicht gesendet wurde, sagt warum, etwa „Nicht gesendet. Die Verbindung brach bei Seite 2 ab.“ [Probleme mit Faxen](/docs/phone-system/fax/problems) sagt, was jeder Grund bedeutet.
- **Noch mal senden** sendet ein gescheitertes oder gestopptes Fax ganz.

![Ein nicht gesendetes Fax mit seinem Grund](shot:docs-fax-failed-de)

## Ein Fax per Mail weiterleiten {#forward-a-fax-by-mail}

Öffne das Fax, wähl **Mehr** und **Per Mail weiterleiten…** und gib die Adressen ein, ab Werk bis zu fünf. Das Fax geht als PDF mit deinem Namen raus. Deine Administration legt fest, wohin Faxe dürfen: an jede Adresse, nur an bestimmte Domains oder nirgendwohin. Das Formular sagt, welche Adressen es nimmt.

## Ein Fax per Mail senden {#send-a-fax-by-mail}

Hat deine Administration [Fax per Mail](/docs/phone-system/fax/mail-to-fax) eingeschaltet, sagt das Sendeformular **Du kannst auch per Mail senden**. Deine Adresse steht unter **Einstellungen** → **Fax**, zusammen mit deiner Faxnummer und den anderen Faxpostfächern, die du liest. Schreib an sie mit der Faxnummer an Stelle von `<number>` und häng das Dokument an. **Kopieren** kopiert die Adresse. **Neue Adresse erstellen** beendet die alte sofort, falls jemand anderes sie kennt.

![Der Teil Fax in den Einstellungen](shot:docs-fax-settings-caller-de)

## Einen Anruf als Fax annehmen {#take-a-call-as-a-fax}

Nimmst du einen Anruf an und hörst ein Faxgerät, öffne die große Ansicht des Anrufs und wähl **Als Fax annehmen**. Das Fax geht in dein eigenes Faxpostfach, und deine Seite des Anrufs endet. Tu das innerhalb von etwa 30 Sekunden; die meisten Faxgeräte geben nach 35 auf.

![Ein Anruf auf dem Handy mit Als Fax annehmen unter seinen Tasten](shot:web-caller-take-fax-de "390x844")

Ein Anruf, der nur wie ein Faxgerät klang, steht unter **Anrufe** als „Verpasster Anruf, klang wie ein Faxgerät“. Ruf zurück: Jemand wollte dich erreichen.

Während eines Faxanrufs zeigt der Anruf „Eingehendes Fax“ oder „Ausgehendes Fax“ mit dem Faxpostfach und der Seite. Du kannst nur auflegen.

## In der Telefon- und Desktop-App {#in-the-phone-and-desktop-app}

Die Telefon-App hat dieselben Faxe im Reiter **Mailbox**: Oben schaltest du zwischen **Mailbox** und **Fax** um. Die Zahl am Reiter zählt neue Sprachnachrichten und ungelesene Faxe zusammen. Auf einem Tablet und in der Desktop-App ist **Fax** ein eigener Eintrag neben der Mailbox.

- **Neues Fax** öffnet das Sendeformular. Füg PDFs aus **Dateien** oder Bilder aus **Fotos** hinzu oder scanne Seiten mit **Scannen**. Auf dem iPhone nimmt die Dokumentkamera des Systems sie auf. Unter Android macht die Kamera-App des Telefons das Foto; danach ziehst du die Ecken an die Kanten der Seite und wählst **Seite übernehmen**. Gescannte Seiten werden schwarz-weiß.
- Beim ersten Scan unter Android fragt die App nach der Kamera. Lehnst du ab, sagt sie, dass die Kamera für NeoPBX ausgeschaltet ist, und bietet **Telefoneinstellungen öffnen** an, wo du die Kamera für NeoPBX einschaltest.
- Ein geöffnetes Fax hat **Per Fax antworten**, **Anrufen** und **PDF teilen**, das die Teilen-Funktion des Telefons öffnet. Im Menü stehen **Als PDF herunterladen**, **Per Mail weiterleiten…**, **Als ungelesen markieren** und **Löschen**. **Per Mail weiterleiten…** folgt der Einstellung deiner Administration, wie im Web-Telefon.
- Ein Fax unterwegs zeigt seine Seite, wie lange es noch etwa dauert, und **Fax stoppen**. Es bleibt über den anderen Seiten der App im Blick. In der Desktop-App zeigen es auch eine Linie unter **Fax** und das Menü im Infobereich. Auf Android zeigt es eine Benachrichtigung, während du eine andere App benutzt; auf dem iPhone wirst du am Ende benachrichtigt.
- Die App meldet, wenn ein Fax ankommt und wenn ein Fax, das du gesendet hast, raus ist oder warum nicht. In der Telefon-App schaltest du das unter **Einstellungen**, **Benachrichtigungen**, **Faxe** ab, in der Desktop-App unter **Einstellungen**, **Fax**, **Benachrichtigungen**.

Mit der Desktop-App kannst du auch aus jedem Programm als Fax drucken; siehe [Als Fax drucken](/docs/web-caller/desktop-app#print-to-fax).
