---
title: Mailversand
description: Verbinde einen SMTP-Server, sende eine Testmail und prüfe den Postausgang für Passwortlinks und Sicherheitshinweise.
order: 5
---

NeoPBX kann Passwortlinks und Sicherheitshinweise per Mail verschicken. Öffne **Einstellungen** → **Mail und Fax**, um einen SMTP-Server zu verbinden. Setze unter **Einstellungen** → **Server** die **Konsolenadresse**, die Benutzer aus einer Mail öffnen sollen. Verwende die HTTPS-Adresse mit Hostname und ohne Pfad.

## SMTP-Server einrichten {#set-up-the-smtp-server}

Gib unter **Mailserver** bei **Hostname** die Adresse ein und wähle die **Verbindung**. Lässt du den Port leer, verwendet NeoPBX 587 für STARTTLS, 465 für TLS und 25 für ein unverschlüsseltes lokales Relay. Verwende Benutzernamen und Passwort aus deinem SMTP-Server, wenn er sie verlangt. Die SMTP-Anmeldung braucht eine verschlüsselte Verbindung.

Setze unter **Absender** die **Absenderadresse** und bei Bedarf den **Absendernamen**. Speichere die Einstellungen. Nur ein Inhaber kann den Mailserver ändern; Systemadmins können Testmails senden. NeoPBX behält das gespeicherte Passwort, wenn du das Feld leer lässt. Wenn du Host, Port oder Benutzernamen änderst, gib das neue Passwort ein oder entferne das alte.

![Die Einstellungen für Mailserver und Absender auf dem Testserver mit Beispieldaten](shot:mail-settings)

## Testmail senden {#send-a-test-mail}

Gib unter **Testmail** bei **Senden an** eine Adresse ein und wähle **Testmail senden**. Der Server sendet die Mail sofort und zeigt das Ergebnis auf der Seite. Verwende ein Postfach, das du prüfen kannst.

## Passwortlinks und Hinweise {#password-links-and-notices}

Wenn der Mailversand eingerichtet ist, kann ein neues lokales Konto mit E-Mail-Adresse seinen Passwortlink per Mail erhalten. Wer ein aktives lokales Konto mit E-Mail-Adresse hat, kann unter **Passwort vergessen?** einen Link zum Zurücksetzen anfordern, der eine Stunde gilt. Dafür braucht NeoPBX den Mailversand und eine Konsolenadresse.

Wähle unter **Sicherheitshinweise**, ob du Personen nach einer Anmeldung in einem neuen Browser, einer Passwortänderung, einer Änderung am zweiten Faktor oder dem Erstellen eines API-Tokens benachrichtigen willst. Bei der ersten Anmeldung eines Kontos gibt es keinen Hinweis auf einen neuen Browser. Du kannst jeden Hinweis einzeln ausschalten.

## Postausgang prüfen {#check-the-outbox}

Im **Postausgang** siehst du Empfänger, Art und Status jeder Mail in der Warteschlange. Der Server versucht eine fehlgeschlagene Zustellung bis zu insgesamt achtmal. Die Warteschlange bleibt bei Neustarts erhalten. Einträge bleiben 30 Tage sichtbar. Der Server verschickt Mails in der Kontosprache des Empfängers oder in seiner Standardsprache.
