---
title: Die Konsole nutzen
description: Finde Seiten, Personen oder Einstellungen und ändere Sprache, Design oder die Daten deines Kontos.
order: 1
---

Die Seitenleiste gruppiert Seiten nach Aufgaben. Sie zeigt die Seiten, die dein Konto öffnen darf. Auf dem Handy nutzt du die Leiste unten oder öffnest **Mehr**, um den Rest der Seitenleiste zu sehen.

![Dein Konto mit Seitenleiste, Suche und Schaltfläche für das Kontomenü](shot:console)

## Suchen {#search}

Öffne **Suchen** in der oberen Leiste. Du kannst auch Strg+K, auf dem Mac Befehl+K oder den Schrägstrich drücken. Die Suche findet Seiten und Einstellungen, die du öffnen darfst, sowie sichtbare Personen nach Name, Benutzername oder E-Mail. Mit den Pfeiltasten wechselst du zwischen Treffern, mit Enter öffnest du einen und mit Esc schließt du die Suche.

## Sprache und Design {#language-and-theme}

Öffne rechts oben das Kontomenü. Unter **Sprache** wählst du die Sprache der Konsole. Unter **Design** wählst du **Hell**, **Dunkel**, **Wie im System** oder **Standard der Konsole** für die Wahl des Servers. Sprache und Design gelten für dein Konto auch in anderen Browsern.

## Dein Konto {#your-account}

Wähle im Kontomenü **Dein Konto**. Unter **Profil** änderst du deinen Namen und deine E-Mail-Adresse. Unter **Sprache und Formate** stellst du die Sprache der Konsole ein und bestimmst, wie Datum, Zahlen und Uhrzeit angezeigt werden, einschließlich der Zeitzone.

Auf derselben Seite kannst du dein [Passwort](/docs/administration/sign-in#passwords) ändern, einen [zweiten Faktor](/docs/administration/sign-in#second-factor) einrichten, [Passkeys](/docs/administration/passkeys) verwalten und deine [Sitzungen](/docs/administration/sign-in#sessions) ansehen oder beenden.

## Telefonie und Serverwerkzeuge finden {#find-calling-and-server-tools}

Unter **Admin** findest du unter **Geräte** die [Tischtelefone](/docs/server/provisioning) und [Hot Desking](/docs/phone-system/hot-desking), unter **Eingehende Anrufe** die [Anrufabläufe](/docs/phone-system/call-flows), [Voicemail](/docs/phone-system/voicemail) und [Ansagen und Musik](/docs/server/prompts#music-on-hold) sowie unter **Leitungen** → **Standorte und Verbindungen** die [Brücken](/docs/phone-system/bridges). Unter **Telefon** stehen [Chat](/docs/web-caller/chat), [Meetings](/docs/web-caller/meetings) und [Fax](/docs/phone-system/fax). Unter **Supervisor** findest du laufende Anrufe, [Aufzeichnungen](/docs/phone-system/recording) und [Berichte](/docs/administration/reports).

Unter **Admin** → **Einstellungen** öffnest du **Anmeldung und Sicherheit** für [Sicherheit](/docs/server/security), **Integrationen und API** für [Integrationen](/docs/development/webhooks) und [API](/docs/development/call-control) sowie **Protokolle** für [Audit-Log](/docs/administration/audit-log) und [Ereignisprotokoll](/docs/administration/event-log).

## Wenn Anrufe mit älteren Einstellungen laufen {#older-settings}

NeoPBX liest seine Einstellungen nach jeder Änderung neu ein. Lässt sich die Datenbank dabei nicht lesen, laufen Anrufe mit den letzten bekannten Einstellungen weiter. Unter **Start** steht dann **Anrufe laufen seit … mit älteren Einstellungen** mit dem Zeitpunkt der ersten Änderung, die noch fehlt. Eine neue Sperre oder die neue PIN eines Konferenzraums gilt bis dahin noch nicht für Anrufe.

Du musst die Änderung nicht noch einmal speichern: Der Server versucht es weiter, und die Meldung verschwindet, sobald er die Einstellungen gelesen hat. Bleibt sie stehen, findest du den Fehler der Datenbank im Protokoll des Servers.
