---
title: Erste Anmeldung
description: Melde dich mit dem Inhaberkonto aus der Installation an oder lege den ersten Inhaber in der Konsole an.
order: 2
---

Öffne die Adresse der Konsole, die das Installationsskript ausgegeben hat. Du meldest dich zuerst als Inhaber an. Dieses Konto hat alle Berechtigungen auf dem Server.

![Die NeoPBX-Anmeldung mit Feldern für Benutzername und Passwort](shot:sign-in)

## Das Konto aus der Installation verwenden {#use-the-account-made-by-the-installer}

Der Standardbenutzername lautet `owner`. Lies bei einer Docker-Installation das erste Passwort auf dem Host aus.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh owner-password
```

Bei einer [nativen Installation](/docs/server/native-install) steht das Passwort in der Datei `/var/lib/neopbx/first-owner-password`.

Gib Benutzername und Passwort ein und wähle **Anmelden**. Öffne dein Kontomenü und wähle **Dein Konto**. Gib unter **Passwort** das aktuelle Passwort und zweimal das neue ein. Wähle **Passwort ändern**.

Nach der Passwortänderung löscht NeoPBX die Passwortdatei des Installationsskripts bei Docker- und nativen Installationen automatisch. Lösche sie nur von Hand, falls das automatische Löschen fehlgeschlagen ist (zum Beispiel wegen Dateirechten): bei Docker unter `/opt/neopbx/data/neopbx/first-owner-password`, bei einer nativen Installation unter `/var/lib/neopbx/first-owner-password`.

```bash
sudo rm /opt/neopbx/data/neopbx/first-owner-password
```

## Den ersten Inhaber im Browser anlegen {#set-up-the-first-owner-in-the-browser}

Wenn du mit `--no-setup` installiert hast, fragt das Einrichtungsformular nach dem Einrichtungscode aus der Installation. Beschränke bis zum Ende dieses Schritts den Zugriff auf den Host.

Lies den Einrichtungscode zuerst auf dem Host aus (beim VM-Image steht er auf dem Konsolenbildschirm der VM):

```bash
# Standard-Docker-Installation
sudo cat /opt/neopbx/data/neopbx/setup-code

# Native Installation
sudo cat /etc/neopbx/setup-code
```

Öffne die Konsole. Dort siehst du **Richte deine Telefonanlage ein**. Gib den Einrichtungscode, Firmennamen, Benutzernamen und das Passwort ein. Vorname, Nachname und E-Mail sind freiwillig. Wähle **Eigentümer anlegen und anmelden**. Der Firmenname wird zum Namen der Standardabteilung, und der Server löscht die Datei mit dem Einrichtungscode, sobald das Inhaberkonto angelegt ist.

## Standardwerte festlegen {#set-the-defaults}

Öffne **Einstellungen** → **Server**. Dort stellst du den Servernamen, die Standardsprache, die Zeitzone und die Formate ein. Unter **Personen** → **Benutzer** kannst du [das nächste Konto anlegen](/docs/administration/users#add-an-account). Richte deinen [zweiten Faktor](/docs/administration/sign-in#second-factor) ein, bevor du ihn für alle verlangst.
