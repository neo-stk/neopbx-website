---
title: Plugins und Themes
description: Signierte Pakete installieren, Plugin-Rechte prüfen, Abteilungs-Themes zuweisen und Plugins im Notfall stoppen.
order: 15
---

NeoPBX unterstützt installierbare Theme-Pakete und WebAssembly-Plugins im `.neopkg`-Format. Jede Installation, Aktualisierung, Rechteänderung, Schlüsseländerung und jedes Zurücksetzen erzeugt einen Eintrag im [Audit-Log](/docs/administration/audit-log).

## Paketvertrauen und signierte Verzeichnisse {#package-trust-and-signed-directories}

Öffne **Einstellungen** und dann **Darstellung**, um vertrauenswürdige Herausgeberschlüssel und Paketverzeichnisse zu verwalten, oder erledige es über die Kommandozeile.

- **Einstellungen nur für den Eigentümer:** Nur die angemeldete Eigentümerin oder der angemeldete Eigentümer (nie ein API-Token) darf die Signaturpflicht abschalten, vertrauenswürdige Schlüssel oder Verzeichnisse hinzufügen oder entfernen, einen gemerkten Herausgeber zurücksetzen oder den Wechsel zu einem anderen Herausgeber oder einem unsignierten Paket bestätigen.
- **Herausgeber-Bindung und Downgrade-Schutz:** NeoPBX merkt sich den Herausgeberschlüssel pro Paketkennung auch nach dem Löschen. Eine ältere Version erfordert eine Bestätigung durch Personen mit Verwaltungsrecht; ein anderer Herausgeber oder ein unsigniertes Paket statt eines signierten erfordert die Bestätigung der angemeldeten Eigentümerin oder des Eigentümers.
- **Rollback-Schutz für Verzeichnisse:** Signierte Verzeichnis-Indizes werden per Ed25519 geprüft und abgelehnt, wenn ihr Zeitstempel älter ist als der zuletzt gesehene Index. Bei einer Bestätigung per URL oder Verzeichnis wird genau der im Dialog angezeigte SHA-256-Prüfwert festgebunden.

## Themes installieren und zuweisen {#install-and-assign-themes}

Lade unter **Einstellungen** und **Darstellung** eine `.neopkg`-Datei hoch, installiere per HTTPS-URL oder wähle ein Paket aus einem vertrauenswürdigen Verzeichnis.

- Ein systemweites Theme gestaltet Konsole, Anmeldeseite, Web-Telefon, ausgehende E-Mails, Live-Chat-Widget, Desktop-App und Browser-Erweiterung.
- Themes mit `department_configurable` lassen sich einzelnen Abteilungen zuweisen. Abteilungs-Themes greifen erst nach der Anmeldung und ändern nie die öffentliche Anmeldeseite.
- Mitgelieferte Themes lassen sich weder durch einen Upload überschreiben noch löschen.

Um sofort zum Standard-Design zurückzukehren, wähle in den Einstellungen **Auf Standard-Theme zurücksetzen** oder nutze den Rettungsbefehl auf dem Server:

```bash
neopbx-server theme reset
```

Mit `--all` entfernst du zusätzlich alle Abteilungs-Zuweisungen. Den aktuellen Stand zeigst du so an:

```bash
neopbx-server theme status
```

## Plugins installieren und Rechte prüfen {#install-plugins-and-review-permissions}

Öffne **Einstellungen** und dann **Plugins**, um ein Plugin hochzuladen oder zu installieren. Vor dem Einschalten zeigt NeoPBX jedes angeforderte Recht in einem klaren Satz an, sensible Rechte zuerst:

- Sensible Rechte (`call.control`, `call.dial`, `call.listen`, `recording.view`, `recording.delete`, `transcript.view`, `network.outbound`, `fax.send`, `chat.edit`) erfordern beim Erteilen eine erneute Bestätigung.
- Plugins mit `network.outbound` zeigen bei der Freigabe die genaue Liste ihrer Ziel-Hosts. Jeder Host wird zusammen mit seinem Port freigegeben (standardmäßig Port 443, sofern du keinen anderen angibst). Geheimnisse für ausgehende Anfragen liegen verschlüsselt auf dem Server und werden nur an genau den Host und Port gesendet, für den sie eingetragen wurden.
- Wählen, Weiterleiten und Auflegen durch ein Plugin laufen nie automatisch; die angemeldete Person bestätigt jede einzelne Anfrage einmalig im Konsolendialog. Halten und Fortsetzen gelten nur für das eigene Nicht-Notruf- und Nicht-Hilfetelefon-Gespräch dieser Person.
- Fordert ein Update neue Rechte oder neue Ziel-Hosts an, bleibt das Plugin ausgeschaltet, bis ein Administrator die Änderungen freigibt.
- Handelt ein Plugin im Auftrag einer angemeldeten Person, erhält es nie mehr Zugriff als die Schnittmenge aus der Rolle dieser Person und den freigegebenen Plugin-Rechten.

## Isolation und Ressourcengrenzen {#isolation-and-resource-limits}

Ein Server ohne aktive Plugins startet keinen Plugin-Hilfsprozess. Erst wenn ein Plugin eingeschaltet und aufgerufen wird, startet NeoPBX dafür einen eigenen Hilfsprozess aus der `neopbx-server`-Binärdatei:

- **Sandbox pro Plugin:** Jeder Hilfsprozess erhält ein eigenes Socket-Verzeichnis, eine eigene Host-Aufruf-Brücke, eine eigene Speichergrenze und einen eigenen Fehlerzähler. Vor dem Ausführen von WebAssembly legt er auf allen Threads alle Capabilities ab, setzt `no_new_privs` und aktiviert Landlock- und seccomp-Filter. Er hat weder Datenbankzugriff noch Server-Geheimnisse, Netzwerk oder Dateisystem.
- **Speicher- und Parallelitätsbudget:** Hilfsprozesse beenden sich nach 5 Minuten ohne Aufrufe oder offene UI-Leases von selbst. Die Gesamtzahl aktiver Hilfsprozesse richtet sich nach dem Arbeitsspeicher (zum Beispiel 2 Hilfsprozesse auf einem Server mit 1 GB, 4 bei 2 GB und bis zu 8 auf größeren Servern), damit Plugins keine Telefongespräche verdrängen. Ist das Limit erreicht, beendet sich der am längsten ungenutzte Hilfsprozess zuerst; sind alle belegt, meldet NeoPBX `helper_capacity` mit dem Hinweis, eine andere Plugin-Seite zu schließen oder ein ungenutztes Plugin abzuschalten.
- **Automatische Fehlerbegrenzung:** Stürzt ein Plugin ab, hängt es, überschreitet sein Speicherlimit oder flutet die Brücke, beendet sich nur sein eigener Hilfsprozess. Nach drei Fehlern innerhalb einer Stunde schaltet NeoPBX genau dieses Plugin mit Grund im Status ab, während alle anderen Plugins und laufende Anrufe ungestört weiterlaufen.
- **Systemd-Voraussetzung:** Die mitgelieferte systemd-Unit enthält `@sandbox` in `SystemCallFilter`, damit Hilfsprozesse seccomp und Landlock aktivieren können. Auf einer älteren Unit ohne `@sandbox` bleiben Plugins sauber abgeschaltet, während die Telefonanlage normal weiterläuft.

## Not-Aus und Status {#emergency-stop-and-status}

Prüfe laufende Hilfsprozesse, ihren Speicherverbrauch und abgeschaltete Plugins auf dem Server:

```bash
neopbx-server plugins status
```

Um alle laufenden Plugin-Hilfsprozesse sofort zu beenden und Plugins auch über Neustarts hinweg abgeschaltet zu lassen, selbst wenn die Web-Konsole nicht lädt:

```bash
neopbx-server plugins disable
```

Schalte Plugins erst wieder ein, wenn das Problem behoben ist:

```bash
neopbx-server plugins enable
```

Über `NEOPBX_PLUGINS=0` in der Umgebungsdatei des Servers bleiben Plugins dauerhaft deaktiviert.

## Backups und Wiederherstellung {#backups-and-restores}

NeoPBX-Backups enthalten installierte Themes, installierte Plugins, Plugin-Einstellungen, den Schlüssel-Wert-Speicher und versiegelte Geheimnisse. Nach dem Wiederherstellen auf einem anderen Server starten Plugins ausgeschaltet, damit du Hosts, Geheimnisse und Rechte vor dem Einschalten prüfen kannst.
