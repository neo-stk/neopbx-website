---
title: Einen Passkey nutzen
description: Füge einen Passkey oder Sicherheitsschlüssel hinzu, melde dich damit an und verwalte die Schlüssel deines Kontos.
order: 10
---

Öffne die Konsole unter ihrem Hostnamen mit HTTPS, um Passkeys zu nutzen. Ein Passkey gehört zu diesem Hostnamen. Hat ein Administrator unter **Einstellungen** → **Server** eine **Konsolenadresse** gesetzt, öffne die Konsole unter dieser Adresse, wenn du einen Passkey hinzufügst oder nutzt.

## Passkey hinzufügen {#add-a-passkey}

Öffne **Dein Konto** und gehe zu **Passkeys**. Wähle **Passkey hinzufügen…** und bestätige deine Identität, wenn die Konsole danach fragt. Gib dem Schlüssel einen Namen und folge dem Browserdialog, um ihn auf einem Gerät zu speichern oder einen Sicherheitsschlüssel zu verwenden.

![Der Abschnitt Passkeys in Dein Konto vor dem Hinzufügen eines Schlüssels](shot:passkeys)

Ist das dein erster zweiter Faktor, zeigt NeoPBX Wiederherstellungscodes. Speichere sie, bevor du die Seite verlässt. Jeder Code funktioniert einmal und hilft dir bei der Anmeldung, wenn du den Schlüssel verlierst.

## Mit Passkey anmelden {#sign-in-with-a-passkey}

Wähle auf der Anmeldeseite **Mit Passkey anmelden**. Dein Gerät braucht einen Passkey, den es ohne Benutzernamen findet, und es muss dich prüfen, etwa mit deiner Geräte-PIN oder deinem Fingerabdruck. Wenn du mit einem Passwort beginnst, kannst du im zweiten Schritt **Passkey verwenden** wählen. Falls vorhanden, geht auch ein Authenticator- oder Wiederherstellungscode.

Ein Administrator kann unter **Einstellungen** → **Anmeldung und Sicherheit** die Option **Nur mit Passkey anmelden** ausschalten. Dann kannst du einen Passkey weiterhin nach dem Passwort verwenden.

## Schlüssel verwalten {#manage-your-keys}

Mit dem Menü unter **Passkeys** kannst du einen Schlüssel umbenennen oder entfernen. Wenn du die Authenticator-App entfernst, bleiben deine Passkeys erhalten. Verlangt der Server einen zweiten Faktor, behalte für Konten mit Passwort mindestens einen Anmeldefaktor.

## Passkey einer anderen Person entfernen {#remove-another-persons-passkey}

Hat jemand ein Telefon oder einen Sicherheitsschlüssel verloren, öffne die Person unter **Personen** und gehe zu **Passkeys**. Die Liste zeigt jeden Schlüssel mit seiner Art und der letzten Nutzung. Wähle neben dem verlorenen **Entfernen…** und bestätige, dass du es bist. Die anderen Schlüssel funktionieren weiter, und angemeldete Browser und Apps bleiben angemeldet. War auf dem Gerät eine Sitzung offen, beende sie unter **Angemeldete Browser**.

Ist der Schlüssel der einzige Weg, auf dem sich die Person anmeldet, sagt der Dialog es dir. Erstelle ihr danach einen Passwortlink. Du brauchst die Berechtigung, Konten in allen Abteilungen der Person zu bearbeiten.
