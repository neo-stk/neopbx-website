---
title: Single Sign-on und Anmeldung per Verzeichnisdienst
description: Verbinde einen OpenID-Connect-Anbieter oder einen LDAP-Verzeichnisdienst und vergib Konten und Rollen anhand von Gruppen.
order: 8
seoTitle: Single Sign-on und Verzeichnisdienst - NeoPBX-Doku
---

Öffne **Einstellungen** → **Anmeldung und Sicherheit**. Unter **Single Sign-on** verbindest du einen OpenID-Connect-Anbieter. Unter **Verzeichnisdienst** richtest du einen LDAP-Verzeichnisdienst oder Active Directory ein. Du brauchst die Berechtigung, Integrationen zu ändern. Wohin Anmeldungen gehen, ändert nur ein Inhaber: die Adressen eines Anbieters, die Verbindung zum Verzeichnis und, solange eine Gruppe eine Systemrolle vergibt, wie Gruppen gelesen werden. Systemadmins sehen diese Einstellungen und können sie testen. Lokale Konten verwenden weiterhin ihr NeoPBX-Passwort.

## OpenID-Connect-Anbieter verbinden {#connect-an-openid-connect-provider}

1. Wähle unter **Single Sign-on** die Schaltfläche **Anbieter hinzufügen**. Kopiere die **Redirect-URI** aus dem Formular. Trage sie beim Identitätsanbieter ein. Verwende dabei die Konsolenadresse, die die Benutzer tatsächlich öffnen.
2. Gib den Namen für die Anmeldeschaltfläche, **Issuer-URL** und **Client-ID** ein. Gib auch das **Client-Secret** ein, falls der Anbieter eines liefert. NeoPBX nutzt standardmäßig das Discovery-Dokument des Issuers. Wenn du unter **Erweitert** einen Endpunkt einträgst, hat dieser Vorrang vor dem Wert aus dem Discovery-Dokument.
3. Wähle **Discovery testen**, um zu prüfen, ob der Server den Issuer erreicht und seine Signaturschlüssel lesen kann. Liegt der Anbieter in einem privaten Netz, füge unter **Erlaubte private Netze** seine Adresse oder seinen CIDR-Bereich hinzu. Bei Microsoft Entra ID füge außerdem dem ID-Token der App-Registrierung den [optionalen Claim `auth_time`](/docs/administration/provider-check#microsoft-entra-id) hinzu, sonst kann niemand darüber geschützte Änderungen bestätigen.
4. Lege fest, wie NeoPBX [Konten und Rollen](#accounts-and-roles) behandelt. Aktiviere **Auf der Anmeldeseite zeigen** und speichere. Teste den ganzen Ablauf über die Schaltfläche des Anbieters auf der Anmeldeseite.

![Die Einstellungen für Single Sign-on mit dem Beispielanbieter Fernhill Login](shot:single-sign-on)

Du kannst mehrere Anbieter verbinden. Jeder aktive Anbieter hat seine eigene Schaltfläche. Aktiviere **Auch beim Anbieter abmelden**, wenn die Abmeldung dort weitergehen soll und der Anbieter das unterstützt. Solange Konten mit einem Anbieter verknüpft sind, kannst du ihn nicht entfernen.

## Anmeldungen beenden, wenn sich jemand beim Anbieter abmeldet {#end-sign-ins-when-people-sign-out-at-the-provider}

Ein gespeicherter Anbieter zeigt seine **Back-Channel-Logout-URI**. Trage sie beim Identitätsanbieter als Back-Channel-Logout-Adresse des Clients ein. Meldet sich eine Person dort ab oder beendet ein Administrator dort ihre Sitzungen, sagt der Anbieter es NeoPBX. Die Browser und Apps, in denen sich die Person über ihn angemeldet hat, werden dann auch hier abgemeldet. NeoPBX prüft bei jeder dieser Nachrichten die Signatur des Anbieters und ignoriert alles andere. Auch wenn nur bestimmte Netze die Konsole öffnen dürfen, kommt der Anbieter durch.

Keycloak und authentik schicken diese Nachrichten. Microsoft Entra ID schickt keine.

Zwei Einstellungen gelten für Personen, die gehen, ohne sich abzumelden:

- **Beim Anbieter nach jeder Person fragen alle (Stunden)**: So oft fragt NeoPBX den Anbieter, ob sich jede Person noch anmelden darf, und meldet ab, wer es nicht mehr darf. Das gilt für alle, die sich danach anmelden, und der Anbieter muss diesem Client Offline-Zugriff (`offline_access`) erlauben. Das Konto bleibt bestehen: Wessen Zugang beim Anbieter nur abgelaufen ist, meldet sich wieder an. Bis dahin stoppen auch Passkeys, Apps und API-Tokens der Person, und mit ihnen Skripte, die einen solchen Token nutzen. Der letzte Inhaber, der sich anmelden kann, wird nicht gestoppt.
- **Wieder beim Anbieter anmelden nach (Tagen)**: Passkeys, Sitzungen, Apps und API-Tokens eines Kontos stoppen, bis sich die Person wieder beim Anbieter anmeldet. Dafür braucht es nichts vom Anbieter.

Bei 0 sind beide aus. Eine Abmeldung beim Anbieter stoppt auch Passkeys und API-Tokens nur, wenn die zweite gesetzt ist.

## Einen Inhaber wieder hereinlassen, der sich beim Anbieter nicht anmelden kann {#let-an-owner-back-in-who-cannot-sign-in-at-the-provider}

Führe das auf dem Server aus. Das Konto meldet sich danach mit einem Passwort hier an, und der Befehl gibt ein neues aus:

```bash
sudo neopbx local reset-password USERNAME --sign-in-here
```

Mit Docker:

```bash
docker exec -it -u neopbx neopbx-server neopbx-server reset-password USERNAME --sign-in-here
```

Sitzungen, App-Anmeldungen, Passkeys und API-Tokens des Kontos enden. Rolle, Nebenstelle und Telefone bleiben. Beim VM-Image bietet **Neues Passwort für ein Konto** am Bildschirm der VM dasselbe an.

## Symbol für die Anmeldeschaltfläche hinzufügen {#add-an-icon-to-a-sign-in-button}

Öffne unter **Single Sign-on** einen gespeicherten Anbieter. Wähle neben dem Namen der Schaltfläche eine PNG-, WebP- oder SVG-Datei. Sie darf höchstens 131.072 Byte groß sein. Vorschau und Anmeldeschaltfläche ändern sich sofort. Mit **Symbol entfernen…** und einer Bestätigung löschst du das Symbol.

Mit den [Befehlen für Identitätsanbieter](/docs/command-line/reference/oidc) kannst du ein Symbol hochladen. Ersetze die Anbieter-ID und den Dateinamen aus dem Beispiel durch deine eigenen.


```bash
neopbx oidc set-icon 1 --file icon.svg
```

## LDAP-Verzeichnisdienst verbinden {#connect-an-ldap-directory}

1. Gib unter **Verzeichnisdienst** den **LDAP-Server**, den **Port** und die Einstellung für **Sicherheit** an. Verschlüssle die Verbindung mit **StartTLS** oder **LDAPS**. Öffne **Weitere Verzeichniseinstellungen**, wenn du unter **CA-Zertifikat** das PEM-Zertifikat einer privaten Zertifizierungsstelle oder unter **Erlaubte private Netze** eine Adresse oder einen Bereich in einem privaten Netz eintragen willst.
2. Setze dort unter **Suche** die **Basis-DN** und den **Benutzerfilter** so, dass ein Benutzername genau einen Eintrag findet. `{username}` steht für den eingegebenen Namen. Wenn das Verzeichnis für die Suche eine Anmeldung verlangt, setze **DN des Dienstkontos** und **Passwort des Dienstkontos**. Lässt sich die DN des Benutzers direkt aus dem Benutzernamen ableiten, kannst du eine **DN für direkte Bindung** angeben.
3. Wähle **Verbindung testen**. Fülle **Gesuchter Benutzername** aus, wenn du auch prüfen willst, ob die Suche die Person und ihre Gruppen findet. Lege Standardrolle und Standardabteilung fest. Aktiviere dann **Mit dem Verzeichnisdienst anmelden** und speichere.

![Die Verbindungseinstellungen des Beispielverzeichnisses von Fernhill IT](shot:directory)

Benutzer geben ihren Benutzernamen und ihr Passwort aus dem Verzeichnisdienst im normalen Anmeldeformular ein. Sperren und Authenticator-Codes von NeoPBX gelten wie bei der lokalen Anmeldung. Wer über die Schaltfläche eines Anbieters einsteigt, folgt dessen Regeln zum zweiten Faktor. Wenn eine Änderung eine erneute Bestätigung verlangt, kann sich ein Anbieterkonto erneut beim Anbieter anmelden.

## Verzeichniskonten aktuell halten {#keep-directory-accounts-up-to-date}

Ohne Abgleich folgen Name, E-Mail-Adresse und Rollen einer Person dem Verzeichnis nur, wenn sie sich anmeldet. Setze unter **Verzeichnisdienst** → **Weitere Verzeichniseinstellungen** → **Konten und Rollen** den Wert **Konten aus dem Verzeichnis abgleichen alle (Stunden)**, damit NeoPBX alle regelmäßig aktualisiert. Schalte **Konten schon vor der ersten Anmeldung anlegen** ein, wenn Personen schon vorher in NeoPBX stehen sollen, etwa um ihnen eine Nebenstelle zu geben. Der Abgleich legt dann für jede Person, die der **Benutzerfilter** findet, ein Konto an.

Der Abgleich durchsucht das Verzeichnis mit dem Dienstkonto. Er braucht deshalb eine **Basis-DN** und geht nicht mit einer **DN für direkte Bindung**. Das Dienstkonto muss die Gruppen lesen dürfen.

Änderst du Server, Port, Sicherheit oder die Zertifikatsprüfung, gib das **Passwort des Dienstkontos** noch einmal ein. Dasselbe gilt für das **Client-Secret** eines Anbieters, wenn du seine **Issuer-URL** oder den **Token-Endpunkt** änderst.

![Die Einstellungen des Verzeichnisabgleichs, darunter Jetzt abgleichen](shot:directory-sync)

**Jetzt abgleichen…** zeigt zuerst, wie viele Konten sich ändern würden, und beginnt nach deiner Bestätigung. Der Abgleich deaktiviert und löscht nie ein Konto und ändert nie ein lokales Konto. Er ändert gar nichts, wenn:

- das Verzeichnis nicht antwortet oder die Suche ablehnt
- das Verzeichnis niemanden findet oder so viele verknüpfte Konten fehlen, wie **Zurückhalten ab (%)** sagt
- sich die Rollen von so vielen Konten auf einmal ändern würden. Hast du die Gruppenzuordnung mit Absicht geändert, nimm **Jetzt abgleichen…** und bestätige.

Die Einstellungen sagen, was der letzte Abgleich getan hat oder warum er zurückgehalten hat. Hält er zurück, bekommen die Administratoren eine Benachrichtigung.

Wer das Verzeichnis verlässt, wird durch eine eigene Prüfung alle 15 Minuten gefunden. Sie deaktiviert das Konto.

## Geschützte Änderungen bestätigen {#confirm-protected-changes}

Manche Änderungen, etwa unter **Einstellungen > Server** oder bei den Anmeldeeinstellungen, verlangen zuerst eine Bestätigung, dass du es bist. Wer ein Passwort hat, gibt es noch einmal ein. Wer sich über einen Anbieter anmeldet, bestätigt dort: **Weiter** öffnet ein Fenster, in dem der Anbieter die Person anmeldet, und die Änderung wird gespeichert, sobald der Anbieter bestätigt. Die Änderung bleibt so lange auf der Seite. Scheitert die Bestätigung, sagt der Dialog warum und bietet **Erneut versuchen** an.

NeoPBX nimmt die Bestätigung nur an, wenn die Antwort des Anbieters sagt, dass sich die Person vor höchstens fünf Minuten angemeldet hat. Genau das verlangt NeoPBX vom Anbieter: eine neue Anmeldung (`prompt=login`), die nicht älter als fünf Minuten ist (`max_age=300`). So antworten die Anbieter:

- Die meisten Anbieter fragen jedes Mal nach dem Passwort.
- authentik fragt bei `prompt=login` einmal pro authentik-Sitzung und wieder, sobald die eigene Anmeldung älter als fünf Minuten ist. Innerhalb von fünf Minuten nach der Anmeldung bei authentik geht eine Bestätigung ohne neues Passwort durch.
- Ein Anbieter, der beides übergeht, kann nicht bestätigen. Die Person liest dann, dass der Anbieter sie nicht erneut nach der Anmeldung gefragt hat. Nach einer Abmeldung beim Anbieter und einer neuen Anmeldung dort klappt die Bestätigung für die nächsten fünf Minuten.

[Deinen Anmeldeanbieter prüfen](/docs/administration/provider-check) sagt, wie du das testest, was Microsoft Entra ID braucht und wo authentik, Keycloak und Entra ID jede Bestätigung zeigen.

Eine Person kann auch einen [Passkey](/docs/administration/passkeys) hinzufügen und damit ohne den Anbieter bestätigen. Für den ersten Passkey braucht es eine Bestätigung über den Anbieter.

## Konten und Rollen {#accounts-and-roles}

Schalte **Konten bei der Anmeldung anlegen** ein, wenn NeoPBX neue Konten aus dem Anbieter oder Verzeichnisdienst anlegen soll. Ein vorhandenes Konto mit demselben Benutzernamen behält seine eigene Anmeldemethode. Mit **Konten über die E-Mail-Adresse verknüpfen** kannst du lokale Konten zu einem OpenID-Connect-Anbieter umziehen. Eine bestätigte Adresse muss dazu zu genau einem lokalen Konto passen. Dessen lokales Passwort endet. Konten mit Systemrollen sind ausgenommen.

Um ein einzelnes Konto von Hand umzuziehen, öffne die Person und wähle **Anmeldeweg ändern…**. Das Konto meldet sich dann bei einem Anbieter, mit dem Passwort des Verzeichnisses oder wieder mit einem Passwort in NeoPBX an. Für einen Anbieter gibst du dessen ID der Person ein, den Claim `sub`. Zeigt dein Anbieter sie nicht, lass die Person einmal versuchen, sich anzumelden: Im **Audit-Log** steht die ID dann im Eintrag der abgelehnten Anmeldung. Die Person wird überall abgemeldet, ihr Passwort, ihre Passkeys, ihr zweiter Faktor und ihre API-Tokens funktionieren nicht mehr, und sie bekommt eine Mail. Du brauchst die Berechtigung, Konten in allen Abteilungen zu bearbeiten. Ein aktiver Inhaber behält immer ein Passwort in NeoPBX, damit jemand hineinkommt, wenn der Anbieter oder das Verzeichnis ausfällt.

Lege Standardabteilung und Standardrolle für Personen fest, auf deren Gruppen keine Regel passt. Wähle in der **Gruppenzuordnung** die Gruppe und die Rolle, die sie vergibt. Abteilungsrollen brauchen auch eine Abteilung. Regeln für Anbieter verwenden die Gruppennamen aus dem eingestellten **Gruppen-Claim**. LDAP-Regeln können mit Gruppenname, CN oder voller DN abgleichen.

Sind Gruppenregeln eingerichtet, berechnet NeoPBX diese Rollen bei jeder Anmeldung neu und entfernt Mitgliedschaften, die nicht mehr passen. Pro Abteilung gilt die höchste passende Rolle. Im [Mehrfirmenbetrieb](/docs/administration/departments#multi-company-mode) bleibt eine Abteilung. Der Inhaber kann Regeln für Systemrollen einrichten. Die Rolle Inhaber selbst wird nie über eine Gruppe vergeben.

Microsoft Entra ID nennt die Gruppen einer Person nicht, wenn sie in mehr als 200 ist. Sie behält dann ihre Rollen, auch wenn sie eine Gruppe verlassen hat, und das Audit-Log nennt sie (`account.roles_kept`). Ändere ihre Rollen in dem Fall von Hand. Schickt ein Anbieter für eine Person plötzlich keine Gruppen mehr und würden sich dadurch ihre Rollen ändern, lehnt NeoPBX die Anmeldung ab. Prüfe dann die Scopes beim Anbieter. Ist die Person dort mit Absicht in keiner Gruppe, nimm ihr die Rollen unter **Personen** weg. Ein Inhaber kommt immer hinein.
