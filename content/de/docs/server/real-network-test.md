---
title: Test im echten Netz
description: Prüfe Registrierung, Anrufwege, Ton und Rufnummernanzeige über einen echten Trunk mit Anrufgrenze.
order: 12
---

Der Test im echten Netz prüft einen registrierten Trunk auf einem eigenen Testserver. Er kann über den Anbieter hinaus und über eine eigene Rufnummer des Trunks wieder hinein anrufen. NeoPBX prüft den Ton in beide Richtungen, die übermittelte Rufnummer und die Anrufliste.

## Einen Test-Trunk einrichten {#configure-a-test-trunk}

Verwende einen Test-Trunk, der Anrufe machen und annehmen kann. Hinterlege seine eigenen Rufnummern, ein Testziel und die zu übermittelnde Nummer im internationalen Format. Der Test braucht eine eigene API-Token-Datei und eine Einstellungsdatei, die nur der Serverbenutzer lesen kann. Die Einstellungsdatei liegt standardmäßig unter realnet/settings.json im Datenverzeichnis. Die vollständige Einrichtung steht bei den [Einstellungen und Token-Berechtigungen](https://github.com/neo-stk/neopbx/blob/main/docs/real-network-test.md#the-settings-file).

Der Test legt vorübergehend Nebenstellen und eine Regel an und ändert das Ziel der Testrufnummer. Anschließend stellt er die Einstellungen wieder her und entfernt seine Einträge. Jeder echte Anruf zählt gegen die eingestellte Tagesgrenze. Der Test wählt nur erlaubte Ziele. Die Nummern 110 und 112 prüft er mit einem Testlauf ohne Anruf.

## Die Prüfungen ausführen {#run-the-checks}

Prüfe auf dem Testserver zuerst die Konfiguration und den Anrufweg ohne Testanruf.

```bash
neopbx-server realnet run --dry-run
```

Starte danach den Testanruf.

```bash
neopbx-server realnet run
```

Lies das letzte Ergebnis und die Zahl der Anrufe für heute.

```bash
neopbx-server realnet status
```

## Einen allgemeinen Trunk prüfen {#probe-a-generic-trunk}

Die Prüfung probiert Rufnummernformate und verschiedene Stellen aus, an denen die angerufene Rufnummer eintreffen kann. Sie ruft die eigene Testrufnummer des Trunks an und zählt jeden Versuch gegen die Tagesgrenze. Danach setzt sie die Trunk-Einstellungen zurück, außer du rufst sie mit `--apply` auf. Das Ergebnis nennt die Einstellung, die funktioniert hat, und verdeckt Rufnummern und Anmeldedaten.

```bash
neopbx-server realnet probe
```
