---
title: Benutzer
description: Lege Konten an, vergib Rollen, verwalte die Anmeldung und deaktiviere oder lösche Konten.
order: 2
---

Öffne **Personen** und dann **Benutzer**. Suche nach Name, Benutzername oder E-Mail oder filtere nach Status oder Abteilung. Öffne eine Zeile, um das Konto, seine Abteilungen und Rollen sowie die verfügbaren Aktionen zu sehen.

![Die Benutzerliste der Beispielfirma Fernhill IT](shot:users)

## Ein Konto anlegen {#add-an-account}

Wähle **Konto hinzufügen**. Gib einen Benutzernamen ein und wähle Abteilung und Rolle. Wähle unter **Erste Anmeldung** entweder **Passwortlink erstellen** oder **Passwort jetzt setzen**.

Ein Passwortlink funktioniert einmal und läuft nach 72 Stunden ab. Wenn der [Mailversand eingerichtet ist](/docs/server/mail) und das Konto eine E-Mail-Adresse hat, kann NeoPBX den Link verschicken. Du kannst ihn auch kopieren, wenn die Konsole ihn anzeigt, und ihn selbst weitergeben. Sie öffnet ihn und vergibt ein Passwort. Ist der Link abgelaufen, öffne das Menü des Kontos und wähle **Passwortlink…**, um einen neuen zu erstellen.

Bei Konten, die sich über einen [Identitätsanbieter oder Verzeichnisdienst](/docs/administration/identity) anmelden, siehst du die Methode in den Kontodetails unter **Meldet sich an mit**. Ändere das Passwort beim Anbieter oder im Verzeichnisdienst.

## Konten importieren und exportieren {#import-and-export-accounts}

Öffne in **Personen** das Menü **Mehr** und wähle **CSV importieren…**. Die erste Zeile nennt die Spalten: `username`, `email`, `first_name`, `last_name`, `department` und `role`. Ein Benutzer-Export aus 3CX geht auch. Importiere zuerst die Personen und dann [die Nebenstellen aus derselben Datei](/docs/phone-system/extensions#import-extensions-from-a-csv-file). Jede Nebenstelle findet ihre Person dann über die E-Mail-Adresse.

Alle bekommen einen Passwortlink. NeoPBX verschickt ihn per Mail, wenn der Mailversand eingerichtet ist. Schalte **Allen ihren Passwort-Link mailen** aus, wenn du die Links selbst weitergeben willst: Die Konsole zeigt jeden Link, der nicht verschickt wurde, nach dem Import einmal an. Diese Mails gehen nach allen anderen raus, eine Mail zum Zurücksetzen des Passworts wartet also nicht auf sie. Fehlt die Adresse der Konsole, sagt es die Vorschau, denn die Links in den Mails brauchen sie. Du kannst nur Rollen unter deiner eigenen vergeben, und ein Import vergibt nie eine Systemrolle.

Bleiben Zeilen außen vor, gibt dir **Ausgelassene Zeilen speichern** eine Datei mit ihnen und dem Grund für jede. Korrigiere sie und importiere sie dann.

**Als CSV exportieren** speichert die Personen der aktuellen Suche und Abteilung in denselben Spalten.

## Mehrere Personen auf einmal ändern {#change-several-people-at-once}

Wähle Personen in der Liste aus und dann **Ändern…**, um sie zu deaktivieren oder zu aktivieren oder sie mit einer Rolle in eine Abteilung zu setzen. Mit **Aus ihren anderen Abteilungen nehmen** ziehen sie um. Passt die Änderung zu einer Person nicht, ändert NeoPBX niemanden. Dein eigenes Konto und Konten mit Systemrolle lassen sich nicht auswählen.

![Zwei ausgewählte Personen und die Seitenleiste, die beide zusammen ändert](shot:change-people-de)

## Zugriff ändern {#change-access}

Wähle in den Kontodetails **Zu Abteilung hinzufügen** oder in der Zeile einer Abteilung **Rolle ändern…**. Nur ein Inhaber darf eine **Systemrolle** vergeben oder entziehen. Mit seiner ersten Systemrolle verliert ein Konto die API-Token, die es hatte, ebenso ein Systemadmin, der Inhaber wird. Erstelle für seine Skripte neue. Der [Panelzugriff](/docs/administration/roles#panel-access) des Kontos kann die Rechte seiner Rollen einschränken.

Mit **Deaktivieren…** sperrst du die Anmeldung und beendest sofort alle Sitzungen des Kontos. Seine API-Token funktionieren während der Sperre nicht. Seine Tischtelefone und SIP-Telefone klingeln weiter, können aber nur noch Notrufnummern anrufen. Seine PINs für gemeinsame Telefone und die Voicemail gelten nicht mehr, seine Weiterleitungen schon. Soll das Telefon einer Person, die nicht mehr da ist, wie bisher anrufen, nimm das Konto von der Nebenstelle. Mit **Löschen…** entfernst du das Konto samt Sitzungen und Token endgültig. Der Server schützt den letzten aktiven Inhaber.
