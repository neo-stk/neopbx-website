---
title: VM-Image
description: Importiere NeoPBX als fertige virtuelle Maschine in Proxmox VE, VMware, Hyper-V oder VirtualBox und richte es im Browser ein.
order: 15
---

Das VM-Image ist die [native Installation](/docs/server/native-install) auf Debian 13, bereit zum Importieren. Du startest es, öffnest die Adresse, die sein Bildschirm zeigt, und legst das Inhaber-Konto an. Updates, Sicherungen und Zertifikate laufen über die Konsole.

::: no-release
NeoPBX ist noch nicht veröffentlicht, daher gibt es noch kein Image zum Herunterladen. Bis dahin kannst du [einen Entwicklungsstand installieren](/docs/getting-started/install).
:::

::: release
## Das Image herunterladen {#download-the-image}

Jede Version enthält das Image in vier Formaten, gebaut aus derselben Festplatte. Nimm auf der [Download-Seite](/de/download/) das Format, das dein Hypervisor liest.

| Datei | Für |
|---|---|
| `neopbx-{{VERSION}}-amd64.qcow2` | Proxmox VE, KVM, libvirt, OpenStack |
| `neopbx-{{VERSION}}-amd64.ova` | VMware ESXi und Workstation, VirtualBox |
| `neopbx-{{VERSION}}-amd64.vhdx.zip` | Hyper-V, Generation 2; entpacke vorher die VHDX |
| `neopbx-{{VERSION}}-amd64.raw.xz` | Alles, was eine rohe Festplatte nimmt; entpacke sie mit `xz -d` |

[Prüfe den Download](/docs/server/updates#check-a-release), bevor du ihn importierst.

## Was die Maschine braucht {#what-the-machine-needs}

Gib der virtuellen Maschine 2 CPUs, 4 GB Arbeitsspeicher und eine Netzwerkkarte im Netz der Telefone. Die Festplatte hat 32 GB und ist dünn bereitgestellt: Auf dem Host belegt sie etwa 2 GB, bis NeoPBX mehr speichert. Das Image startet mit UEFI oder BIOS, je nachdem, was der Hypervisor anbietet.

## Importieren {#import}

**Proxmox VE.** Lege eine VM ohne Festplatte an: kein Medium, Maschine q35, CPU-Typ `host` oder `x86-64-v2-AES`, eine VirtIO-Netzwerkkarte. Importiere dann die Festplatte auf dem Host und starte von ihr. Ersetze `120` durch die ID deiner VM.

```bash
qm disk import 120 neopbx-{{VERSION}}-amd64.qcow2 local-lvm
qm set 120 --scsihw virtio-scsi-single --scsi0 local-lvm:vm-120-disk-0,discard=on --boot order=scsi0
qm start 120
```

**VMware ESXi und Workstation.** Wähle in ESXi „Virtuelle Maschine aus einer OVF- oder OVA-Datei bereitstellen“ oder in Workstation Datei > Öffnen, nimm die OVA und wähle das Netzwerk.

**VirtualBox.** Wähle Datei > Appliance importieren und nimm die OVA. Stelle die Netzwerkkarte auf „Netzwerkbrücke“, damit die Telefone die VM erreichen.

**Hyper-V.** Lege eine VM der Generation 2 mit 4096 MB Startspeicher und einem virtuellen Switch im Netz der Telefone an und nimm die VHDX aus dem Zip als Festplatte. Stelle vor dem ersten Start unter Sicherheit die Secure-Boot-Vorlage auf „Microsoft UEFI-Zertifizierungsstelle“.

**Andere Hypervisoren.** Schreibe das entpackte rohe Image auf die Festplatte der VM oder wandle es mit `qemu-img convert` um.

## Der erste Start {#the-first-start}

Die VM bezieht ihre Adresse per DHCP. Der erste Start dauert eine Minute länger als spätere, weil NeoPBX die Schlüssel und das Zertifikat dieser VM erzeugt. Dann zeigt der Bildschirm die Adresse der Konsole und einen Einrichtungscode.

Öffne die Adresse im Browser. Er warnt einmal vor dem Zertifikat: Die VM verwendet ihr eigenes, bis du einen Hostnamen und [ein vertrauenswürdiges Zertifikat](/docs/server/certificates) einrichtest. Die Einrichtungsseite fragt nach dem Firmennamen, dem Konto des Inhabers und dem Einrichtungscode vom Bildschirm. Weiter geht es mit der [ersten Anmeldung](/docs/getting-started/first-sign-in).

Es gibt kein Standardpasswort. SSH bleibt aus, bis der Inhaber es in der Konsole mit einem Schlüssel einschaltet.
:::
