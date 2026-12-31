---
title: Anmeldung und Sitzungen
seoTitle: Anmeldung und Sitzungen verwalten - NeoPBX-Doku
description: Lege Regeln für Passwort und zweiten Faktor fest, verwalte Sitzungen und beschränke den Zugang zur Konsole.
order: 5
---

Melde dich mit Benutzernamen und Passwort, einem [Passkey](/docs/administration/passkeys) oder deinem [Identitätsanbieter oder Verzeichnisdienst](/docs/administration/identity) an. Die Optionen hängen von den Servereinstellungen ab. Die Regeln für den Server findest du unter **Einstellungen** → **Anmeldung und Sicherheit**. Bei einer Änderung kann die Konsole erneut nach deinem Passwort und zweiten Faktor fragen.

![Die Einstellungen für Sitzungen, Sperre und Netzzugriff bei der Anmeldung](shot:sign-in-settings)

## Passwörter {#passwords}

Verwende 8 bis 128 Zeichen. Browser und Server zählen Zeichen gleich. Ein Emoji wie 😀 zählt zum Beispiel doppelt. NeoPBX prüft nur die Länge.

Um dein Passwort zu ändern, öffne **Dein Konto** und gehe zu **Passwort**. Gib das aktuelle Passwort und zweimal das neue ein. Wähle **Passwort ändern**. Deine anderen Sitzungen enden. Wenn du dein lokales Passwort vergisst und der [Mailversand eingerichtet ist](/docs/server/mail#password-links-and-notices), nutze **Passwort vergessen?**.

## Zweiter Faktor {#second-factor}

Gehe in **Dein Konto** zu **Zweiter Faktor** und wähle **Einrichten**. Scanne den QR-Code mit einer Authenticator-App oder tippe den Schlüssel ein. Gib den sechsstelligen Code aus der App ein. Speichere dann die acht einmalig nutzbaren Wiederherstellungscodes an einem Ort, an den du auch ohne die App kommst. Die Konsole zeigt die Codes einmal an.

Gib bei der Anmeldung einen Code aus der App oder einen Wiederherstellungscode ein. Dafür hast du fünf Minuten und bis zu fünf Versuche. Jeder Code funktioniert einmal. Hast du sowohl die App als auch die Wiederherstellungscodes verloren, bitte einen Administrator, der dein Konto verwalten darf, den Faktor zu entfernen.

Schalte unter **Einstellungen** → **Anmeldung und Sicherheit** die Option **Zweiten Faktor verlangen** ein, um den zweiten Faktor zur Pflicht zu machen. Lokale Konten und LDAP-Konten ohne Faktor müssen bei der nächsten Anmeldung einen einrichten. Ein Passkey zählt als zweiter Faktor. Für OpenID-Connect-Konten gelten die Regeln ihres Anbieters.

## Sperre {#lockout}

Öffne unter **Einstellungen** → **Anmeldung und Sicherheit** den Abschnitt **Mehr** und suche **Sperre**, um die Zahl falscher Passwörter und die Dauer der Sperre festzulegen. Standardmäßig sperren zehn Fehlversuche für dasselbe Konto von derselben Adresse diese Kombination für 15 Minuten. Dreißig Fehlversuche von einer Adresse im selben Zeitraum sperren von dort die Anmeldung für alle Konten. Bei IPv6 zählen die ersten 64 Bit der Adresse. Der Server begrenzt zusätzlich die Rate der Anmeldeversuche.

### Zu viele falsche Codes {#too-many-wrong-codes}

Nach 20 falschen Codes innerhalb einer Stunde, jeweils nach dem richtigen Passwort, werden Codes aus der Authenticator-App eine Stunde lang von jeder Adresse abgelehnt. Passkeys und Wiederherstellungscodes funktionieren weiter, und wer angemeldet ist, bleibt es. Die Person, die Besitzer und die Systemadministratoren bekommen eine E-Mail. Nach 60 falschen Codes innerhalb von sieben Tagen gilt das bei jedem weiteren falschen.

Dann kennt jemand das Passwort, also ändere es. Hat die Person weder einen Passkey noch einen Wiederherstellungscode und kann nicht warten, setz das Passwort auf dem Server zurück. Bei der normalen Docker-Installation führst du dazu auf dem Host diesen Befehl aus.

```bash
sudo docker exec -it -u neopbx neopbx-server neopbx-server reset-password BENUTZERNAME
```

## Sitzungen {#sessions}

Unter **Sitzungen** in **Dein Konto** siehst du die Browser, in denen du angemeldet bist. Beende eine einzelne Sitzung oder wähle **Überall abmelden…**. Dann endet auch deine aktuelle Sitzung.

Normale Sitzungen enden standardmäßig nach 30 Minuten ohne Aktivität oder 12 Stunden nach der Anmeldung, je nachdem, was zuerst eintritt. Mit **Angemeldet bleiben** entfällt die Leerlaufgrenze. Die Sitzung läuft dann standardmäßig 30 Tage. Ein Konto kann standardmäßig zehn Sitzungen halten. Ist die Grenze erreicht, beendet eine neue Anmeldung die älteste Sitzung. Ändere diese Werte in den Anmeldeeinstellungen des Servers unter **Sitzungen**.

## Erlaubte Netze {#network-allow-list}

Öffne **Einstellungen** → **Anmeldung und Sicherheit**, klappe **Mehr** auf und suche unter **Wer die Konsole öffnen darf** nach **Konsole erlaubt von**. Füge einzelne IP-Adressen oder Netze in CIDR-Schreibweise hinzu. Eine leere Liste lässt alle Adressen zu. Die Konsole prüft, ob die neue Liste deine aktuelle Adresse enthält.

Die Liste gilt für die Konsole und die API, einschließlich der Anmeldung. Statusprüfung, OpenAPI-Dokument und Metriken haben eigene Zugriffsregeln. Falls du nach einer Änderung am Netz ausgesperrt bist, leere die Liste auf dem Server. Bei einer Docker-Standardinstallation führst du diesen Befehl auf dem Host aus.

```bash
sudo docker exec -u neopbx neopbx-server neopbx-server console-allow-from clear
```

## Als anderes Konto anmelden {#sign-in-as-another-account}

Öffne unter **Benutzer** das Aktionsmenü für ein Konto, das du verwalten darfst. Wähle **Anmelden als…**. Dafür brauchst du die Systemberechtigung zur Anmeldung als anderes Konto. Gib einen Grund an und bestätige mit deinem eigenen Passwort und deinem zweiten Faktor, falls du einen nutzt.

Du hast nur die Rechte, die ihr beide habt. Wer als Systemadmin keine Aufnahmen hören darf, hört sie auch in der Ansicht einer Managerin nicht. Der Hinweis oben nennt, was fehlt.

Was nur der Person gehört, bleibt zu:

- **Voicemail-Nachrichten und Chats:** Du siehst sie nicht. Begrüßungen, die PIN der Voicemail, den Status und Weiterleitungen kannst du ändern, aber nicht, ob und wohin das Postfach seine Nachrichten mailt. Ein Postfach löschen kannst du auch nicht.
- **Anrufe:** Für die Person geht keiner raus, weder von ihrem Telefon noch per Click-to-Call, durch Weiterleiten oder Dazuholen oder in einen Konferenzraum oder ein Meeting. Notrufnummern bleiben von den Telefonen der Person aus erreichbar. Das Web-Telefon ruft in dieser Ansicht niemanden an, auch keinen Notruf.

Die Konsole zeigt die Ansicht der anderen Person, und der Hinweis oben sagt, wessen Ansicht es ist. Die Ansicht endet nach 30 Minuten. Du kannst sie einmal um 15 Minuten verlängern. Wähle im Hinweis **Beenden**, um zu deiner Ansicht zurückzukehren. Das Audit-Log vermerkt, wer gewechselt hat und warum.
