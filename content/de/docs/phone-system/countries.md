---
title: Länder
description: In welchen Ländern ein NeoPBX-Server stehen kann, welche Notrufnummern dort gelten und woher die Listen stammen.
order: 26
---

Das Land des Servers wählst du unter **Einstellungen** → **Server** (unter **Telefonie**). Es legt fest, wie gewählte Nummern gelesen werden, welche Nummern Notrufnummern und Hilfetelefone sind, welche teuren Bereiche abgelehnt werden und welche Töne zu hören sind. Ein [Standort in einem anderen Land](/docs/phone-system/emergency) kann die Notrufnummern dieses Landes haben.

Fehlt dein Land in der Liste, kennt der Server seine Notrufnummern nicht. Wähle dann kein Nachbarland.

## Notrufnummern und ihre Quellen {#emergency-numbers-and-their-sources}

| Land | Notrufnummern | Quelle |
|---|---|---|
| Belgien | 112, 100, 101, 102, 103, 104, 106, 107, 108, 110, 1813, 1712 | [Royal decree of 27 April 2007, art. 59; BIPT](https://www.bipt.be/sectors/telecommunications/security/access-to-emergency-services) |
| Deutschland | 110, 112 | [TKG § 164](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/start.html) |
| Dänemark | 112 | [BEK nr 1883 of 7 December 2020, § 13](https://www.retsinformation.dk/eli/lta/2020/1883) |
| Frankreich | 112, 15, 17, 18, 114, 115, 119, 191, 196, 197, 116000, 116117 | [Arcep decision 2022-2372, annex](https://www.arcep.fr/uploads/tx_gsavis/22-2372.pdf) |
| Irland | 112, 999 | [ComReg 15/136R4, Appendix 10](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf) |
| Italien | 112, 113, 114, 115, 118, 1530 | [AGCOM delibera 8/15/CIR, art. 12](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf) |
| Liechtenstein | 112, 117, 118, 143, 144, 145, 147, 1414 | [LGBl. 2025 Nr. 54, art. 25](https://www.gesetze.li/konso/pdf/2025054000); 1414: [Landespolizei](https://www.landespolizei.li/adressen/rettungsorganisationen) |
| Luxemburg | 112, 113 | [ILR 14/174/ILR, art. 64](https://legilux.public.lu/eli/etat/leg/rilr/2014/07/14/n2/jo) |
| Niederlande | 112 | [Nummerplan telefoon- en ISDN-diensten](https://wetten.overheid.nl/BWBR0010198/2025-10-03) |
| Österreich | 112, 122, 128, 133, 140, 141, 142, 144, 147 | [KEM-V 2009, § 18](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20006383) |
| Polen | 112, 984, 985, 986, 987, 991, 992, 993, 994, 995, 996, 997, 998, 999 | [Dz.U. 2024 poz. 1862, § 9](https://eli.gov.pl/api/acts/DU/2024/1862/text.pdf) |
| Schweiz | 112, 117, 118, 142, 143, 144, 145, 147, 1414, 1415 | [AEFV art. 28, 28a and 29](https://www.bakom.admin.ch/dam/de/sd-web/Z0P7gateTOUQ/Def_zur_Sig_TAV_PTA_-_2.2_-_Edition8_-_d.pdf) |
| Spanien | 112, 061, 062, 080, 085, 088, 091, 092, 1006 | [BOE-A-2008-19663; Real Decreto 2296/2004](https://www.boe.es/buscar/doc.php?id=BOE-A-2008-19663) |
| Tschechien | 112, 150, 155, 156, 158 | [Decree 117/2007 Sb., annex 1](https://www.zakonyprolidi.cz/cs/2007-117) |
| Vereinigte Staaten | 911, 988 | [47 CFR 9.16 and 52.200](https://www.ecfr.gov/current/title-47/section-9.16) |
| Vereinigtes Königreich | 999, 112, 18000 | [GOV.UK, 999 and 112](https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers); 18000 (Textrelais): [BT, Relay UK](https://www.bt.com/pricing/current/Call_Charges_boo/2-1408_d0e5.htm) |

Jede Nummer funktioniert so, wie Menschen sie wählen: allein, nach einer Amtsnull und mit Landesvorwahl (`+44 999`, `0044 999`). Keine interne Nummer kann so lauten. Manche Listen enthalten Hilfetelefone, die das Gesetz wie Notrufnummern behandelt, etwa 143 in der Schweiz und Liechtenstein, 107 in Belgien und 988 in den Vereinigten Staaten. Anrufe dorthin stehen ohne die Nummer in der Anrufliste.

## Was in einem Land anders ist {#what-is-different-in-a-country}

- **Vereinigtes Königreich und Irland**: `141` vor einer Nummer unterdrückt deine Rufnummer für einen Anruf. Überall geht das auch mit `#31#`.
- **Vereinigtes Königreich**: Auskunftsnummern (118xxx) lassen sich nicht wählen.
- **Irland**: Teure Sondernummern (15XX) lassen sich nicht wählen und auch nicht freigeben. Mit denselben Ziffern beginnen Nummern in Dublin.
- **Spanien**: `067` vor einer Nummer unterdrückt deine Rufnummer.
- **Belgien**: 100 bis 104, 106 bis 108 und 110 sind Notrufnummern. Beginne deine Nebenstellen woanders, zum Beispiel bei 200.
- **Polen**: 984 bis 987 und 991 bis 999 sind Notrufnummern.
- **Niederlande**: Unterdrücke deine Rufnummer mit `#31#`, nicht mit `*31*`. Der gesperrte Bereich 0900 enthält auch die Nummer der Polizei ohne Notfall, 0900-8844.
- **Liechtenstein**: Wähle 0 und die Schweizer Nummer für die Schweiz. Schweizer 0900-, 0901- und 0906-Nummern sind gesperrt.
- **Vereinigte Staaten**: Wähle zehn Ziffern mit oder ohne die 1, und 011 für andere Länder. 911 geht auch nach einer 9. Anrufe zu 900er-Nummern, 411 und Vorwahlen in der Karibik werden abgelehnt, bis du den Bereich unter **Leitungen** → **Ausgehende Regeln** → **Abgelehnte Bereiche** entfernst. Lege Adresse und Empfänger jedes Standorts unter **Leitungen** → **Notrufe** (**Wo die Telefone stehen und wer Bescheid bekommt**) fest: Wählt ein Telefon dort 911 (nicht 988), ruft NeoPBX die eingetragenen Personen an, schickt ihnen eine Nachricht in der App und mailt an die eingetragenen Adressen, ohne den Notruf zu verzögern; siehe [Leuten vor Ort Bescheid geben](/docs/phone-system/emergency#tell-people-on-site). Um die hinterlegte Adresse im SIP-Anruf mitzuschicken, aktiviere **Ort bei Notrufen mitschicken** auf einem TCP- oder TLS-Trunk und prüfe es mit deinem Anbieter; siehe [Die Adresse mitschicken](/docs/phone-system/emergency#send-the-address-with-the-call). Diese Einstellungen garantieren für sich allein nicht die Einhaltung von 47 CFR 9.16.

Frag deinen Anbieter, wie du Notrufe auf deiner Leitung testen kannst, bevor du dich darauf verlässt. **Notruf ausprobieren** auf der Seite Notrufe zeigt den Weg ohne Anruf.
