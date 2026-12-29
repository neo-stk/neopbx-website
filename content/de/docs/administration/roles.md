---
title: Rollen und Panelzugriff
description: Lies die Standardrechte der Rollen, lege eigene Rollen an und begrenze den Zugriff auf Bereiche der Konsole.
order: 4
---

Öffne **Personen** und dann **Rollen**. Wähle eine Rolle, um ihre Berechtigungen zu sehen. Eine Systemrolle gilt auf dem ganzen Server. Eine Abteilungsrolle gilt dort, wo du sie vergeben hast. Ein Konto kann eine Systemrolle und zusätzlich Rollen aus seinen Mitgliedschaften haben.

![Die vorgegebenen Rollen und ihre Ränge in der Konsole](shot:roles)

## Vorgegebene Rollen {#built-in-roles}

Die Tabelle beschreibt die Standardrechte für die Bereiche, die du heute nutzen kannst. In der Rollenansicht stehen auch Berechtigungen für Bereiche, die noch in Arbeit sind.

| Rolle | Gilt für | Was sie standardmäßig darf |
|---|---|---|
| Inhaber | Server | Nutzt alle Berechtigungen, vergibt Systemrollen und kann andere Inhaber verwalten. |
| Systemadmin | Server | Verwaltet Server, Konten, Abteilungen, Rollen und Audit-Log. Aufzeichnungen, Berichte, Mithören, `backup.restore` und `server.ssh` sind von den Standardrechten ausgenommen. |
| Manager | Abteilung | Hat alle Rechte eines Gruppenadmins. Sieht außerdem Aufnahmen und Berichte und kann Gespräche mithören. |
| Gruppenadmin | Abteilung | Verwaltet Konten, Mitglieder und ihre Rollen, Abteilungseinstellungen, Nummern und Anrufregeln. Kann Anrufe anderer annehmen, weiterleiten und beenden, ihren Status setzen und Öffnungszeiten von Hand umschalten. Kann API-Token erstellen und das Audit-Log im eigenen Bereich lesen. |
| Rezeption | Abteilung | Kann Konten und Abteilungen im eigenen Bereich sehen. Die Rolle hat auch Rechte für Aufgaben wie das Setzen des Status anderer Personen. Deren Weiterleitung ändert nur, wer **Weiterleitung anderer ändern** hat. Diese Rolle hat das Recht nicht von sich aus. |
| Benutzer | Abteilung | Nutzt das eigene Konto. Die Rolle hat auch Rechte für Bereiche wie das gemeinsame Telefonbuch. |

Ein Administrator kann Abteilungsrollen unter seinem Rang vergeben und Konten verwalten, die in allen ihren Abteilungen unter seinem Rang liegen. Eine serverweite Berechtigung kann Konten mit niedrigerem Höchstrang erreichen. Der Inhaber kann jede Rolle vergeben. Deine eigene Mitgliedschaft kannst du nicht ändern.

In einer Abteilung kannst du eine Rolle nur vergeben, wenn du dort selbst alle ihre Rechte hast. Rechte, die jeder Benutzer hat, zählen nicht. Kann jemand eine deiner eigenen Rollen nicht vergeben, gib der Person die fehlenden Rechte dazu oder lass die Rolle von einem Inhaber oder Systemadmin vergeben.

## Eigene Rolle anlegen {#make-a-custom-role}

Wähle **Neue Rolle**, vergib einen Namen und wähle unter **Basiert auf** eine Grundrolle. Sie bestimmt Rang, Geltungsbereich und Obergrenze der Berechtigungen. Wähle in den Details der Rolle die Rechte aus, die sie haben soll. Abteilungsrollen können nur Abteilungsrechte erhalten. Vergib vor dem Löschen einer eigenen Rolle allen Konten mit dieser Rolle eine andere.

Du kannst auch die Berechtigungen vorgegebener Rollen innerhalb ihrer Grenzen ändern. Die Rolle Inhaber ist fest. Nimmst du einer Rolle ein Recht, gilt das nur für diese Rolle: Die Rollen darüber behalten es, bis du es auch dort wegnimmst.

## Personen, die Türen öffnen {#people-who-open-doors}

Wenn die Nebenstelle einer Person eine Tür öffnet oder die Person Türen einrichten darf, brauchst du für Folgendes auch **Türen einrichten und festlegen, wer sie öffnen darf**: Passwortlink, App-Einladung, andere E-Mail-Adresse, andere Anmeldequelle, Ausschalten des zweiten Faktors und **Anmelden als**. Manager haben das Recht nicht von sich aus. Ein Inhaber oder Systemadmin hilft diesen Personen oder gibt Managern das Recht. Auch wer [als jemand anderes angemeldet](/docs/administration/sign-in#sign-in-as-another-account) ist, braucht dieses Recht, um zu ändern, wohin die Nebenstelle einer Tür führt.

## Panelzugriff {#panel-access}

Öffne bei einer Rolle oder einem Konto **Panelzugriff**, um einzelne Bereiche zu begrenzen. Wähle **Kein Zugriff**, **Lesen** oder **Lesen und ändern**. Damit schränkst du vorhandene Rechte des Kontos ein. Neue Berechtigungen kommen dadurch nicht hinzu.

Die Einstellung am Konto hat Vorrang. Sonst gilt die Begrenzung für einen Bereich nur, wenn jede Rolle des Kontos dort eine setzt. Dann gilt die höchste dieser Stufen. Inhaber behalten immer vollen Zugriff.

## Zugriff auf Aufzeichnungen, Berichte und Anrufaufsicht {#access-to-recordings-reports-and-supervision}

Mit der vorgegebenen Rolle **Manager** kannst du in deinen Abteilungen Aufzeichnungen und Berichte öffnen und zulässige Anrufe mithören. **Systemadmin** hat standardmäßig Rechte zur Serververwaltung ohne diese drei Berechtigungen. Jeder kann Aufzeichnungen der eigenen Gespräche anhören. Als [Warteschlangenaufsicht](/docs/phone-system/supervision) kannst du die Agenten dieser Warteschlange verwalten und ihre Gespräche nach den Regeln der Warteschlange mithören.
