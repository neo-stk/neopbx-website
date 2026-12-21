---
title: Kubernetes mit Helm
description: Installiere eine NeoPBX-Instanz auf einem festen Node und richte Netzwerk, Ingress und Speicher ein.
order: 11
---

Das Helm-Chart im Produkt-Checkout betreibt einen NeoPBX-Pod auf einem Linux-Node. Es braucht Kubernetes mit neu startbaren Init-Containern, Helm, kubectl und ein persistentes Dateisystem-Volume. Server und Asterisk teilen sich das Netz des Nodes.

## Den Node vorbereiten {#prepare-the-node}

Verwende einen amd64- oder arm64-Node mit fester Adresse. Setze `nodeHostname` auf das Hostname-Label des Nodes. Telefone und Trunks erreichen den Node direkt über die SIP- und Medienports. Falls sie ihn per NAT erreichen, setze `sip.externalAddress` auf die erreichbare Adresse oder den Namen. Trage unter `sip.localNetworks` die lokalen IPv4-Netze ein. Lass ARI auf Loopback und sperre den Port an der Firewall des Nodes. Ob eine NetworkPolicy für Pods im Host-Netz greift, hängt vom Netzwerk-Plugin ab.

## Das Chart installieren {#install-the-chart}

Setze bei Bedarf Image-Repository oder Tag auf Builds aus dem Checkout. Verwende einen Namespace, der das Host-Netz erlaubt, und lege das im Chart hinterlegte Secret für den Inhaber an. Trage Node, SIP-Netz und Speicher in deine eigene Values-Datei ein. SQLite verwendet standardmäßig das Volume. Alternativ kannst du ein Secret mit einer PostgreSQL-Verbindung angeben.

Führe den Befehl im Produkt-Checkout aus und speichere deine Helm-Einstellungen als pbx-values.yaml. Die [Einrichtungsanleitung des Charts](https://github.com/neo-stk/neopbx/blob/main/docs/kubernetes.md#install) nennt die Befehle für den Namespace und das Secret des Inhabers.

```bash
helm upgrade --install neopbx ./deploy/helm/neopbx -n neopbx -f pbx-values.yaml --wait
```

Für die Konsole kannst du einen HTTPS-Ingress mit TLS-Secret und vertrauenswürdigen Proxy-Adressen einrichten oder HTTPS direkt auf dem Node einschalten. Verwende einen Ingress-Controller, der WebSocket-Upgrades durchreicht. SIP und RTP gehen weiterhin direkt an den Node. Wenn du das Ingress-Zertifikat auch für SIP über TLS verwendest, binde das TLS-Secret als Zertifikatsdateien des Servers ein.

## Ausfallzeit und Wiederherstellung einplanen {#plan-for-downtime-and-recovery}

Das Chart unterstützt eine Replik. Aktualisierungen, die den Pod ersetzen, unterbrechen Asterisk und laufende Gespräche. Das Chart bietet keinen Wechsel auf einen anderen Node und keine Migration laufender Anrufe. Bewahre eine verschlüsselte [Sicherung](/docs/server/backup) außerhalb des Volumes auf. Sichere Helm-Werte und verwendete Secrets separat. Die Deinstallation des Charts behält den Volume-Claim.
