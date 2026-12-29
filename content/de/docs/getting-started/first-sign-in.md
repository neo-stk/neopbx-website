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

Lösche danach die Datei, die das Installationsskript angelegt hat. Verwende bei Docker mit Standard-Installationsordner den Pfad unten. Bei einer nativen Installation löschst du die oben genannte Datei.

```bash
sudo rm /opt/neopbx/data/neopbx/first-owner-password
```

## Den ersten Inhaber im Browser anlegen {#set-up-the-first-owner-in-the-browser}

Hast du mit `--no-setup` installiert oder nutzt du das VM-Image, legst du den Inhaber im Browser an. Die Seite fragt nach einem Einrichtungscode, damit das nur jemand mit Zugang zum Server kann.

| Installation | Wo der Einrichtungscode steht |
|---|---|
| VM-Image | Auf dem Bildschirm der virtuellen Maschine |
| Docker | `/opt/neopbx/data/neopbx/setup-code` |
| Native Installation | `/etc/neopbx/setup-code` |
| Kubernetes | Das Passwort im Owner-Secret |

Bei Docker zeigst du ihn auf dem Host an:

```bash
sudo cat /opt/neopbx/data/neopbx/setup-code
```

Bei einer nativen Installation:

```bash
sudo cat /etc/neopbx/setup-code
```

Fehlt die Datei und gibt es noch keinen Inhaber, macht der Befehl `status` des Installers einen neuen Code.

Öffne die Konsole. Dort siehst du **Richte deine Telefonanlage ein**. Gib Einrichtungscode, Firmenname, Benutzername und Passwort ein. Vorname, Nachname und E-Mail sind freiwillig. Wähle **Eigentümer anlegen und anmelden**. Der Firmenname wird zum Namen der Standardabteilung.

## Standardwerte festlegen {#set-the-defaults}

Öffne **Einstellungen** und dann **Allgemein**. Dort stellst du den Servernamen, die Standardsprache, die Zeitzone und die Formate ein. Unter **Benutzer** kannst du [das nächste Konto anlegen](/docs/administration/users#add-an-account). Richte deinen [zweiten Faktor](/docs/administration/sign-in#second-factor) ein, bevor du ihn für alle verlangst.
