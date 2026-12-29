---
title: Countries
description: The countries a NeoPBX server can be in, their emergency numbers and where each list comes from.
order: 26
icon: location_on
---

Choose the server's country under **Settings** → **Server** (under **Calling**). It decides how dialled numbers are read, which numbers are emergency numbers and help lines, which premium ranges are refused, and the tones people hear. A [site in another country](/docs/phone-system/emergency) can have that country's emergency numbers.

If your country is not in the list, the server does not know its emergency numbers. Do not pick a neighbouring country instead.

## Emergency numbers and their sources

| Country | Emergency numbers | Source |
|---|---|---|
| Austria | 112, 122, 128, 133, 140, 141, 142, 144, 147 | [KEM-V 2009, § 18](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20006383) |
| Belgium | 112, 100, 101, 102, 103, 104, 106, 107, 108, 110, 1813, 1712 | [Royal decree of 27 April 2007, art. 59; BIPT](https://www.bipt.be/sectors/telecommunications/security/access-to-emergency-services) |
| Czechia | 112, 150, 155, 156, 158 | [Decree 117/2007 Sb., annex 1](https://www.zakonyprolidi.cz/cs/2007-117) |
| Denmark | 112 | [BEK nr 1883 of 7 December 2020, § 13](https://www.retsinformation.dk/eli/lta/2020/1883) |
| France | 112, 15, 17, 18, 114, 115, 119, 191, 196, 197, 116000, 116117 | [Arcep decision 2022-2372, annex](https://www.arcep.fr/uploads/tx_gsavis/22-2372.pdf) |
| Germany | 110, 112 | [TKG § 164](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/start.html) |
| Ireland | 112, 999 | [ComReg 15/136R4, Appendix 10](https://www.comreg.ie/media/2024/04/ComReg-15136R4.pdf) |
| Italy | 112, 113, 114, 115, 118, 1530 | [AGCOM delibera 8/15/CIR, art. 12](https://www.agcom.it/sites/default/files/migration/attachment/Allegato%2020-2-2015.pdf) |
| Liechtenstein | 112, 117, 118, 143, 144, 145, 147, 1414 | [LGBl. 2025 Nr. 54, art. 25](https://www.gesetze.li/konso/pdf/2025054000); 1414: [Landespolizei](https://www.landespolizei.li/adressen/rettungsorganisationen) |
| Luxembourg | 112, 113 | [ILR 14/174/ILR, art. 64](https://legilux.public.lu/eli/etat/leg/rilr/2014/07/14/n2/jo) |
| Netherlands | 112 | [Nummerplan telefoon- en ISDN-diensten](https://wetten.overheid.nl/BWBR0010198/2025-10-03) |
| Poland | 112, 984, 985, 986, 987, 991, 992, 993, 994, 995, 996, 997, 998, 999 | [Dz.U. 2024 poz. 1862, § 9](https://eli.gov.pl/api/acts/DU/2024/1862/text.pdf) |
| Spain | 112, 061, 062, 080, 085, 088, 091, 092, 1006 | [BOE-A-2008-19663; Real Decreto 2296/2004](https://www.boe.es/buscar/doc.php?id=BOE-A-2008-19663) |
| Switzerland | 112, 117, 118, 142, 143, 144, 145, 147, 1414, 1415 | [AEFV art. 28, 28a and 29](https://www.bakom.admin.ch/dam/de/sd-web/Z0P7gateTOUQ/Def_zur_Sig_TAV_PTA_-_2.2_-_Edition8_-_d.pdf) |
| United Kingdom | 999, 112, 18000 | [GOV.UK, 999 and 112](https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers); 18000 (text relay): [BT, Relay UK](https://www.bt.com/pricing/current/Call_Charges_boo/2-1408_d0e5.htm) |
| United States | 911, 988 | [47 CFR 9.16 and 52.200](https://www.ecfr.gov/current/title-47/section-9.16) |

Every number works as people dial it: alone, after an outside-line 0, and with the country code (`+44 999`, `0044 999`). No internal number can be one of them. Some lists hold help lines the law routes like emergency numbers, such as 143 in Switzerland and Liechtenstein, 107 in Belgium and 988 in the United States. Calls to those stay in the call log without the number.

## What is different in a country

- **United Kingdom and Ireland**: `141` before a number hides your number for one call. Everywhere, `#31#` does the same.
- **United Kingdom**: directory enquiry numbers (118xxx) cannot be dialled.
- **Ireland**: premium numbers (15XX) cannot be dialled, and no setting turns them on. Their digits also start Dublin numbers.
- **Spain**: `067` before a number hides your number.
- **Belgium**: 100 to 104, 106 to 108 and 110 are emergency numbers, so start your extensions elsewhere, for example at 200.
- **Poland**: 984 to 987 and 991 to 999 are emergency numbers.
- **Netherlands**: use `#31#` to hide your number, not `*31*`. The refused range 0900 also holds the police's number for no emergency, 0900-8844.
- **Liechtenstein**: dial 0 and the Swiss number for Switzerland. Swiss 0900, 0901 and 0906 numbers are refused.
- **United States**: dial ten digits with or without the 1, and 011 for other countries. 911 also works after a 9. Calls to 900 numbers, 411 and Caribbean area codes are refused until you remove the range under **Lines** → **Outgoing rules** → **Refused ranges**. Configure each site's address and recipients under **Lines** → **Emergency calls** (**Where the phones are and who is told**): when a phone there dials 911 (not 988), NeoPBX calls and messages the configured people and mails the configured addresses without delaying the emergency call; see [Tell people on site](/docs/phone-system/emergency#tell-people-on-site). To include the configured address in the SIP call, enable **Send the place with emergency calls** on a TCP or TLS trunk and test it with your provider; see [Send the address with the call](/docs/phone-system/emergency#send-the-address-with-the-call). These settings do not by themselves guarantee compliance with 47 CFR 9.16.

Before you rely on it, ask your provider how to test emergency calls on your line. **Try an emergency call** on the Emergency calls page shows the route without calling.
