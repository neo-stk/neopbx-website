---
title: Sichern und wiederherstellen
description: Erstelle, plane und kopiere Sicherungen und stelle sie auf einer passenden Installation wieder her.
order: 8
---

Öffne **Admin** → **Einstellungen** → **Sicherung und Updates**. Eine Sicherung enthält die Datenbank, eigene Asterisk-Dateien bei eingeschaltetem Asterisk oder auf einem Standby-Server, hochgeladene Ansagen, hochgeladene Begrüßungen von Menüs und hochgeladene Wartemusik. Auch Aufzeichnungen von Gesprächen und Meetings, Voicemail und Faxe sind darin, wenn du sie nicht weglässt. Mit einer Passphrase kann sie auch das Servergeheimnis, Zertifikate und die Einstellungsdatei enthalten, wenn der Server diese Datei lesen kann.

![Der Zeitplan für Sicherungen in der Konsole](shot:server-backups)

## Sicherungen erstellen und planen {#make-and-schedule-backups}

Bewahre für den Ausfall des Servers eine verschlüsselte Sicherung mit Schlüsseln auf einem anderen Gerät auf. Fehlen die Schlüssel in der Sicherung, brauchst du auch das ursprüngliche Servergeheimnis. Bewahre es getrennt auf.

Mit `backup.restore` kannst du eine Passphrase festlegen, Sicherungen mit Schlüsseln herunterladen, Ziele verwalten und Sicherungen hochladen oder wiederherstellen. Standardmäßig hat nur der Inhaber dieses Recht. Die Konsole fragt nach deinem Passwort, bevor sie eine Sicherung mit Passphrase macht, bevor du ein Ziel hinzufügst oder änderst und bevor du die Passphrase oder die Ziele des Zeitplans änderst.

Wähle **Jetzt sichern**. Vergib einen Namen und für eine Sicherung mit Schlüsseln eine Passphrase mit mindestens 12 Zeichen. Bewahre die Passphrase getrennt auf. Lege unter **Zeitplan** fest, wann NeoPBX sichert und wie viele geplante Sicherungen es behält oder wann sie ablaufen. Ist der Server aus, entfällt der geplante Lauf. Die Aufbewahrungsregeln geplanter Sicherungen lassen manuelle Sicherungen und Sicherheitskopien bestehen. Reichen die geplanten Sicherungen durch eine Änderung weniger weit zurück, etwa bei stündlich statt täglich und gleicher Anzahl, fragt NeoPBX nach deinem Passwort. Ein API-Token kann das nicht ändern.

Unter **Ziele** fügst du einen beschreibbaren Serverordner, ein SFTP-Ziel oder S3-kompatiblen Speicher hinzu. Prüfe bei SFTP den angezeigten Hostschlüssel, bevor du ihm vertraust. Bewahre eine Kopie außerhalb des Servers auf, wenn du nach einem Verlust des Servers wiederherstellen willst. Bei S3-Speicher braucht der Zugriffsschlüssel neben Lesen, Schreiben und Löschen auch das Recht, den Bucket aufzulisten (`s3:ListBucket`).

### Wenn auf einem Ziel die Kopien fehlen {#when-a-target-doesnt-hold-its-copies}

Auch die Archive von Aufzeichnungen, Voicemail, Faxen und Chats schreiben auf diese Ziele. Bevor NeoPBX dort eine Sicherung oder eine dieser Dateien anlegt oder entfernt, prüft es, ob die früheren Kopien da sind. Fehlen sie, schreibt es nichts, zählt keine Kopie als entfernt und sagt es dir auf der Admin-Startseite. Es sieht jede Stunde wieder nach.

- **Ein Sicherungsziel ist nicht da**: Der Ordner fehlt oder ist leer, etwa weil ein Netzlaufwerk nicht eingebunden ist, oder ein Bucket ist leer. Hol das Laufwerk zurück.
- **Ein Ziel zeigt auf einen Ort ohne seine Kopien**: Du hast Server, Konto, Ordner oder Bucket des Ziels geändert, und die Kopien liegen noch am alten Ort. Die Admin-Startseite nennt beide. Verschiebe die Kopien an den neuen Ort oder stelle das Ziel zurück. Am alten Ort löscht NeoPBX in der Zwischenzeit nichts; wartende Löschungen laufen, sobald die Kopien wieder gefunden sind.

Mehrere Server können sich ein Ziel teilen. Der Zeitplan eines Servers zählt und entfernt nur die Sicherungen, die dieser Server gemacht hat. Plane den Platz deshalb für alle zusammen.

Solange ein Ziel für geplante Sicherungen nicht da ist, behält der Server seine eigenen geplanten Sicherungen, auch über die eingestellte Anzahl und Dauer hinaus, bis auf dem Ziel wieder eine neue liegt. Bevor sie den Speicher des Servers füllen, legt er keine weitere an, und die Admin-Startseite meldet, dass die Sicherung fehlgeschlagen ist. Ein Ziel, das nicht antwortet, etwa ein ausgeschalteter SFTP-Server, hält nichts zurück: Dann gelten Anzahl und Dauer wie sonst. Stellst du ein solches Ziel auf einen anderen Ort um, geht die nächste Sicherung dorthin; die Sicherungen am alten Ort bleiben dort liegen.

Jeder Ort kann nur einmal ein Ziel sein. Fügst du denselben Ordner, dasselbe SFTP-Konto mit demselben Ordner oder denselben Bucket mit demselben Präfix noch einmal hinzu, lehnt NeoPBX das ab und nennt das Ziel, das schon dort liegt. Zwei Ziele, die schon vorher am selben Ort lagen, bleiben, und die Admin-Startseite und die Liste der Ziele nennen sie: Lass den Zeitplan und die Archive nur eines davon nutzen und lösche das andere. Seine Dateien bleiben dort.

Nach dem Update kann auch ein gesundes Ziel als nicht da gelten, wenn dort etwas anderes alte Kopien löscht, etwa eine Lebenszyklusregel des Buckets oder ein Aufräumskript auf dem NAS: NeoPBX sucht die ältesten Kopien und findet sie nicht. Es geht nichts verloren, aber das Archiv steht, bis du die leere Datei `.neopbx-files` anlegst, wie unten beschrieben.

Willst du für das Archiv einen neuen Server nutzen und die alten Kopien liegen lassen, lege ihn als eigenes Ziel an und wähle dieses Ziel für das Archiv. Sind die Kopien verloren oder soll der Ordner leer beginnen, lege in dem Ordner, den die Admin-Startseite zeigt, eine leere Datei namens `.neopbx-files` an.

### Wenn ein anderer Server dasselbe Ziel nutzt {#when-another-server-uses-the-same-target}

Die Kopie eines ganzen Servers, etwa ein geklonter Rechner zum Testen, hat dieselbe ID wie der erste. Das gilt auch für einen Server, auf dem du dessen Sicherung wiederhergestellt hast. Nutzen beide dasselbe Ziel, hält jeder die Sicherungen und Kopien des anderen für seine eigenen. NeoPBX merkt das und entfernt dort nichts mehr, auf keinem der beiden. Ihre Sicherungen und Kopien schreiben beide weiter. Die Admin-Startseite meldet **Ein anderer Server nutzt** das Ziel, und auch in der Liste der Ziele steht es.

1. Entscheide, welcher der beiden mit dem Ziel weitermacht.
2. Öffne auf diesem Server **Admin** → **Einstellungen** → **Sicherung und Updates**, geh zu **Ziele** und wähle im Menü des Ziels **Dieser Server macht hier weiter…**. Du brauchst `backup.restore`, und NeoPBX fragt nach deinem Passwort. Mit einem API-Token geht das nicht.
3. Gib dem anderen Server ein eigenes Ziel oder schalte sein Ziel aus.

Der gewählte Server entfernt wieder alte Sicherungen, auch die des anderen. Der andere entfernt dort nichts, bis du auf ihm dasselbe sagst.

Bist du mit einer Sicherung auf einen neuen Rechner umgezogen oder hat ein Standby-Server übernommen, mach Schritt 2 einmal auf dem neuen Server. Das gilt auch für einen Rechner, den du auf einen früheren Snapshot zurückgesetzt hast. Nach einer Wiederherstellung auf demselben Rechner ist nichts zu tun. Klonst du einen laufenden Rechner, ändere die Ziele des Klons, bevor du ihn nutzt: Startest du ihn weniger als eine Stunde nach dem Klonen, kann es bis zu einer Stunde dauern, bis sich die beiden bemerken.

## Eine Sicherung wiederherstellen {#restore-a-backup}

Wähle die Sicherung aus der Liste oder nutze **Sicherung hochladen…**. Wähle im Menü der Sicherung die Wiederherstellung und gib bei Bedarf die Passphrase ein. NeoPBX prüft die Datei und macht auf einem Server mit Konten zuerst eine Sicherheitskopie. Bei der Wiederherstellung aus der Konsole startet der Server neu. Danach melden sich alle mit den Konten und Passwörtern aus der Sicherung an.

Was du seit der Sicherung beendet hast, bleibt beendet, wenn du auf demselben Server wiederherstellst: widerrufene API-Token, deaktivierte Konten und entfernte Passkeys. Gelöschte Konten kommen deaktiviert zurück. Das Audit-Log nennt sie (`backup.restored`). Auf einem anderen Server oder mit einer sehr alten Sicherung gilt das nur für widerrufene Token und deaktivierte Konten. Sieh die Konten danach durch.

Hat eine hochgeladene Sicherung keine Passphrase und keine Signatur, die dieser Server prüfen kann, erkennt NeoPBX nicht, ob sie jemand verändert hat. Es warnt dich und fragt nach ihrem Namen, oder nach ihrer ID, wenn sie keinen hat. Stelle sie nur wieder her, wenn du dem Ort vertraust, von dem sie kommt. Nach fünf falschen Passphrasen wartest du 15 Minuten, für Sicherungen auf dem Server und auf Zielen zusammen.

### Von einem Ziel wiederherstellen {#restore-from-a-target}

Für den Umzug auf einen neuen Server oder nach dem Verlust eines Servers fügst du das Ziel unter **Ziele** hinzu und wählst in seinem Menü **Von hier wiederherstellen…**. Die Liste zeigt die Sicherungen, die dieser Server öffnen kann, und womit:

- **Öffnet mit dem Schlüssel dieses Servers**: Dieser Server hat sie ohne Passphrase gemacht.
- **Öffnet mit ihrer Passphrase**: Sie enthält ihre Schlüssel und lässt sich deshalb auch auf einem anderen Server wiederherstellen.

![Sicherungen auf einem Ziel](shot:server-target-backups)

NeoPBX prüft die Version, die Passphrase und den freien Speicherplatz, bevor es die Datei holt. Nach fünf falschen Passphrasen wartest du 15 Minuten. Eine Sicherung mit dem Hinweis **Keine Signatur** stammt aus der Zeit, bevor NeoPBX Sicherungen signiert hat, oder wurde auf dem Ziel verändert. Stelle sie nur wieder her, wenn du allen vertraust, die dort schreiben können. Um sie wiederherzustellen, tippst du ihren Namen ein, oder ihre ID, wenn sie keinen hat.

Eine Sicherung ohne Schlüssel von einem anderen Server steht nicht in der Liste. Lade sie herunter, lade sie hier hoch und gib das Geheimnis des alten Servers ein.

### Dateien ohne Eintrag {#files-without-an-entry}

Eine wiederhergestellte Datenbank kennt Voicemail, Faxe, Aufzeichnungen von Gesprächen und Meetings, Ansagen, Wartemusik und Chatdateien nicht, die nach der Sicherung dazukamen. NeoPBX behält sie, auf dem Server und auf den Sicherungszielen, und die Admin-Startseite sagt allen mit `backup.view`, wie viele es sind. Das gilt auch, wenn du die Datenbank von Hand zurückspielst.

Öffne **Admin** → **Einstellungen** → **Sicherung und Updates** und geh zu **Dateien ohne Eintrag**. Die Liste erscheint wenige Minuten nach dem Start. Eine Datei steht darin, sobald sie eine Stunde alt ist.

- **Übernehmen** gibt einer Datei wieder einen Eintrag: Eine Nachricht kommt als neu in ihre Mailbox, ein Fax in sein Postfach, eine Aufzeichnung in die Liste der Aufzeichnungen, eine Meeting-Aufzeichnung zu ihrem Meeting. Wer angerufen oder gefaxt hat, ist dann nicht mehr bekannt. **Alle übernehmen** macht das für jede Datei, bei der NeoPBX weiß, wem sie gehört.
- **Löschen** entfernt eine Datei endgültig, auf dem Server und auf dem Ziel.

Bei einem Fax ohne Kopie auf einem Ziel, bei Begrüßungen von Mailboxen und Menüs, Ansagen, Wartemusik, Chatdateien und Voicemail-Kopien einer Version bis 1.0.0 weiß NeoPBX nicht, wem sie gehören. Diese kannst du nur löschen. Eine Mailbox, ein Faxpostfach oder ein Meeting, das du erst nach der Sicherung angelegt hast, bekommt nichts zurück, denn die Dateien können von jemand anderem stammen. Die Kopie einer Aufzeichnung, die noch einen Eintrag hat, kannst du hier übernehmen, aber nicht löschen.

30 Tage lang löscht NeoPBX keine dieser Dateien von selbst, und was du übernimmst, läuft in dieser Zeit nicht ab. Danach löscht es auf seiner eigenen Platte Voicemail, Faxe und Ansagen, die noch keinen Eintrag haben. Aufzeichnungen, Wartemusik, Begrüßungen von Menüs, Chatdateien und Kopien auf Zielen bleiben, bis du sie löschst.

Teilen sich mehrere Server ein Sicherungsziel, listet und löscht jeder nur die Kopien, die er selbst gemacht hat. Kopien von Aufzeichnungen aus der Zeit, bevor jeder Server einen eigenen Ordner hatte, stehen in der Liste, sobald das Archiv nach dem Update gelaufen ist.

Die Kopie einer Nachricht, eines Faxes oder einer Aufzeichnung kannst du nur übernehmen, wenn dieser Server sie gemacht hat und sie noch dieselbe Datei ist. NeoPBX prüft das, denn auf das Ziel können vielleicht auch andere schreiben. Sonst steht in der Liste **Dieser Server kann nicht erkennen, ob die Kopie von ihm stammt**, und du kannst sie nur löschen. Das kann Kopien aus der Zeit vor dem Update treffen: Lass das Archiv einmal laufen, bevor du eine ältere Sicherung wiederherstellst. Es passiert auch auf einem neuen Server, wenn du eine Sicherung ohne Schlüssel wiederherstellst und das Geheimnis des alten Servers weglässt.

Zum Übernehmen und Löschen brauchst du `backup.restore`, zum Löschen von Aufzeichnungen von Gesprächen oder Meetings auch `recording.delete`, und NeoPBX fragt nach deinem Passwort. Ein API-Token kann die Dateien nur auflisten.

### Was eine Wiederherstellung braucht {#what-a-restore-needs}

Stelle SQLite in SQLite und PostgreSQL in PostgreSQL wieder her. Für eine unverschlüsselte Sicherung ohne Schlüssel auf einem anderen Rechner brauchst du das alte Servergeheimnis, um gespeicherte Anmeldedaten zu lesen. Eine gesicherte Einstellungsdatei wird zum Vergleich separat abgelegt. So behält der Zielrechner seine aktuellen Pfade und Netzwerkeinstellungen.

## Eine native Installation sichern und wiederherstellen {#back-up-and-restore-a-native-installation}

Bei einer [nativen Installation](/docs/server/native-install) führst du den eingebauten Sicherungsbefehl auf dem Server aus, während NeoPBX läuft. Er sichert die Datenbank (SQLite oder PostgreSQL), eigene Asterisk-Dateien, hochgeladene Ansagen, Begrüßungen, Wartemusik, Aufzeichnungen, Voicemail und Faxe. Mit einer Passphrase ab 12 Zeichen enthält das Archiv außerdem das Servergeheimnis, Zertifikate und `/etc/neopbx/neopbx.env`.

Für PostgreSQL muss `pg_dump` mindestens in der Hauptversion des PostgreSQL-Servers in `PATH` liegen oder in `NEOPBX_POSTGRES_BIN_DIR` in `/etc/neopbx/neopbx.env` stehen. Fehlt `pg_dump` oder ist es älter als der Datenbankserver, bricht die Sicherung mit einem Fehler ab, bevor ein Archiv entsteht.

Verwende bei PostgreSQL kein einfaches `tar` von `/var/lib/neopbx` und den Asterisk-Ordnern als Sicherung: Dieses Archiv endet ohne Datenbank-Dump und lässt die Datenbank zurück. Ein einfaches Offline-`tar` bei gestoppten Diensten erfasst nur die lokale Standardinstallation mit SQLite.

Ersetze `<passphrase-file>` durch eine Datei mit deiner Sicherungspassphrase in einer Zeile. Da `neopbx local` als Dienstkonto `neopbx` läuft, starte den Befehl mit `sudo` und stelle sicher, dass `neopbx` `<passphrase-file>` lesen darf (ein normaler Benutzer ohne `sudo` kann `/etc/neopbx/neopbx.env` und `/var/lib/neopbx` nicht lesen).

```bash
sudo neopbx local backup --passphrase-file <passphrase-file>
```

Darf nur `root` die Passphrase-Datei lesen (zum Beispiel `/root/neopbx-passphrase` mit Modus `0600`) oder in einen `--out`-Ordner wie `/root/backups` schreiben, starte das Serverprogramm direkt als `root`. Es öffnet diese Pfade als `root` und wechselt für die Sicherung auf das Konto `neopbx`.

```bash
sudo NEOPBX_ENV_FILE=/etc/neopbx/neopbx.env /opt/neopbx/bin/neopbx-server backup --passphrase-file /root/neopbx-passphrase
```

Der Befehl schreibt zuerst in einen vorübergehenden Arbeitsordner in `/var/lib/neopbx/backups` und überschreibt nie ein vorhandenes Archiv. Enthält ein Pfad einen Tippfehler, fehlt `pg_dump` oder läuft die Platte voll, bricht er mit einem Fehler ab und räumt seine vorübergehenden Dateien auf. Kopiere das fertige Archiv aus `/var/lib/neopbx/backups` auf ein anderes Gerät.

### Prüfen, ob die Datenbank in der Sicherung ist {#check-that-the-database-is-in-the-backup}

Am Ende gibt der Befehl Pfad, Größe und enthaltene Gruppen aus, beginnend mit `database`:

```text
Wrote /var/lib/neopbx/backups/neopbx-...tar (... bytes): database, ...
```

Im `.tar`-Archiv ist `manifest.json` nie verschlüsselt. Du kannst es ohne Passphrase prüfen. Ersetze `<backup-file>` durch den ausgegebenen Pfad:

```bash
sudo tar -xOf <backup-file> manifest.json
```

Prüfe, dass `"contents"` den Eintrag `"database"` enthält und `"database"` bei PostgreSQL `"dialect": "postgres"`, `"file": "database/neopbx.sql"` sowie deine `pg_dump`-Version unter `"tool"` zeigt (bei SQLite stehen dort `"dialect": "sqlite"`, `"file": "database/neopbx.db"` und `"tool": "vacuum into"`).

### Auf einer nativen Installation wiederherstellen {#restore-on-a-native-installation}

Um eine Wiederherstellung bei laufendem Server zu prüfen und vorzubereiten, ergänze `--at-next-start` und starte `neopbx-server` danach neu. Für eine Wiederherstellung bei gestopptem Server stoppst du nur den Server (Asterisk läuft mit dem Notruf-Ausweichweg weiter), spielst die Sicherung ein und startest den Server wieder. Ersetze `<backup-file>` und `<passphrase-file>` durch deine Pfade.

```bash
sudo systemctl stop neopbx-server
sudo neopbx local restore <backup-file> --passphrase-file <passphrase-file> --yes
sudo systemctl start neopbx-server
```

Darf nur `root` `<backup-file>` oder `<passphrase-file>` lesen, rufe `/opt/neopbx/bin/neopbx-server` direkt statt `neopbx local` auf:

```bash
sudo NEOPBX_ENV_FILE=/etc/neopbx/neopbx.env /opt/neopbx/bin/neopbx-server restore <backup-file> --passphrase-file <passphrase-file> --yes
```

Bevor eine Installation mit Konten ersetzt wird, prüft `restore` das Archiv und legt zuerst eine Sicherheitskopie an. Enthält ein Dateiname einen Tippfehler, stimmt die Passphrase nicht oder ist die Platte voll, bricht `restore` ab, ohne laufende Daten zu ändern. Starte `neopbx-server` danach wieder, falls du ihn schon gestoppt hast. Meldet eine Wiederherstellung auf einem PostgreSQL-Server mit weiteren Datenbanken eine volle Lock-Tabelle, setze `max_locks_per_transaction = 256` in `postgresql.conf`, starte PostgreSQL neu und starte die Wiederherstellung erneut (die bisherigen Daten bleiben unverändert).

Startet der Server nach einer Wiederherstellung nicht, prüfe den Stand der letzten Wiederherstellung direkt über den Datenordner:

```bash
sudo neopbx local restore --status
```

## Einen Standby-Server bereithalten {#keep-a-standby-server}

Ein Standby-Server ist eine zweite NeoPBX-Installation, die übernimmt, wenn die erste ausfällt. Bis dahin nimmt er keine Anrufe an. Er holt die geplanten Sicherungen des aktiven Servers von einem Ziel, das beide erreichen, prüft jede und behält die neueste.

1. Lass auf dem aktiven Server den Zeitplan seine Sicherungen auf ein Ziel kopieren, mit einer Passphrase. Der Standby-Server nimmt nur Sicherungen, die sich mit der Passphrase öffnen lassen, die bei ihm gespeichert ist.
2. Füge auf dem zweiten Server dasselbe Ziel hinzu. Öffne dann **Einstellungen** → **Sicherung und Updates**, geh zu **Standby-Server** und stelle **Rolle** auf **Standby-Server**. Gib die Adresse des aktiven Servers, das Ziel und die Passphrase ein.
3. Starte den zweiten Server neu. **Neueste geprüfte Sicherung** zeigt, womit er übernehmen würde.

Stoppe vor einer Übernahme zuerst den alten aktiven Server und wähle dann auf dem Standby-Server **Jetzt übernehmen…**. Er stellt die neueste geprüfte Sicherung wieder her und startet als aktiver Server neu. Was sich seit dieser Sicherung geändert hat, fehlt also. Du brauchst `backup.restore`, und NeoPBX fragt nach deinem Passwort. Mit einem API-Token geht das nicht.

**Selbst übernehmen** ist ab Werk aus. Ist nur das Netz zwischen den beiden gestört, kann der Standby-Server das nicht von einem ausgefallenen Server unterscheiden, und beide wären aktiv. Lass es aus, außer dein Hook-Skript stoppt den alten Server. Der Hook läuft erst, wenn die Sicherung, die Datenbank und die Platte geprüft sind, und höchstens zwei Minuten. Scheitert eine automatische Übernahme, versucht NeoPBX es nach 1, 2, 4, 8 und dann alle 10 Minuten wieder. Einen Hook, der durchgelaufen ist, startet es nicht noch einmal. Die Admin-Startseite sagt dann, dass der alte Server nicht daneben laufen darf. Hast du die Adresse selbst zurückgeholt, schalte **Selbst übernehmen** aus.

Änderst du die Adresse des aktiven Servers oder das Ziel, oder zeigt das Ziel auf einen anderen Ort, verwirft der Standby-Server seine Sicherung. Er sucht sofort eine neue und übernimmt erst, wenn er eine Sicherung aus der neuen Quelle geprüft hat. Sieh nach so einer Änderung bei **Neueste geprüfte Sicherung** nach. Das Ziel kannst du nicht löschen, solange der Standby-Server es nutzt.

Besteht eine Sicherung auf dem Ziel die Prüfung nicht, macht der Standby-Server mit der davor weiter, und seine Admin-Startseite nennt die Datei und den Grund. Ohne geprüfte Sicherung kann er nicht übernehmen, und das Ereignisprotokoll und die Warnmail sagen das jeden Tag. Die Sicherung, mit der er übernehmen würde, kannst du nicht löschen.

Nach einer Übernahme kann der alte aktive Server mit seinem Datenordner zum neuen Standby-Server werden:

1. Lass ihn vom Netz oder stoppe sein Asterisk. Sonst melden sich seine Leitungen neben denen des neuen Servers an. Mit Docker:

   ```bash
   docker stop neopbx-asterisk
   ```

   Bei einer nativen Installation:

   ```bash
   sudo systemctl stop neopbx-asterisk
   ```

2. Schalte seinen Sicherungszeitplan aus und setze **Rolle** auf **Standby-Server**.
3. Starte den Server neu und danach Asterisk wieder. Seine Leitungen meldet er selbst ab. Registrierungen, die du in `custom/` eingetragen hast, nimmst du von Hand heraus.

Ist der Standby-Server eine Kopie des ganzen Rechners, lösche vorher die Datei `server-id` im Datenordner der Kopie.

Der neue aktive Server löscht auf den Zielen keine alten Sicherungen, bis du [dort sagst, dass er weitermacht](#when-another-server-uses-the-same-target).

## Eine Docker-Installation mit Einstellungen sichern {#back-up-a-docker-installation-with-its-settings}

Das Docker-Verwaltungsskript kann die Umgebungsdatei des Hosts einbeziehen, wenn du eine Passphrase setzt. Führe es mit `sudo` aus, während der Server läuft. Ersetze `<passphrase-file>` durch den Pfad zur Datei mit deiner Sicherungspassphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh backup --passphrase-file <passphrase-file>
```

Es speichert das Archiv unter `/opt/neopbx/data/neopbx/backups` (bei einem anderen Datenordner darin unter `neopbx/backups`) und überschreibt nie ein vorhandenes Archiv. Prüfe, ob die Datenbank darin ist. Setze für `<backup-file>` den Pfad ein, den der Befehl ausgegeben hat:

```bash
sudo tar -xOf <backup-file> manifest.json
```

Kopiere das Archiv danach auf ein anderes Gerät.

Zum Wiederherstellen auf dem Docker-Host rufst du das Verwaltungsskript mit `sudo` auf. Es stoppt den Server, lässt Asterisk weiterlaufen, erstellt eine Sicherheitskopie, prüft das Archiv vor dem Ersetzen der Daten und startet den Server wieder. Ersetze `<backup-file>` durch das Archiv und `<passphrase-file>` durch die Datei mit der Passphrase.

```bash
sudo bash /opt/neopbx/neopbx-docker.sh restore <backup-file> --passphrase-file <passphrase-file>
```

Für Befehle über die API siehe die [Befehlsreferenz für Sicherungen](/docs/command-line/reference/backups). Lokale Befehle zur Wiederherstellung stehen in den [Sicherungsanweisungen des Servers](https://github.com/neo-stk/neopbx/blob/main/docs/backup.md#on-the-server).
