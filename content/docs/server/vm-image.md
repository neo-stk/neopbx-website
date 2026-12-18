---
title: VM image
description: Import NeoPBX as a ready virtual machine into Proxmox VE, VMware, Hyper-V or VirtualBox and set it up in the browser.
order: 15
icon: dns
related: /docs/server/updates, /docs/getting-started/first-sign-in
---

The VM image is the [native install](/docs/server/native-install) on Debian 13, ready to import. You start it, open the address its screen shows and make the owner account. Updates, backups and certificates run from the console.

::: no-release
NeoPBX has no release yet, so there is no image to download. Until there is, [install a development build](/docs/getting-started/install).
:::

::: release
## Download the image

Each release has the image in four formats, built from the same disk. Take the one your hypervisor reads from the [download page](/download/).

| File | For |
|---|---|
| `neopbx-{{VERSION}}-amd64.qcow2` | Proxmox VE, KVM, libvirt, OpenStack |
| `neopbx-{{VERSION}}-amd64.ova` | VMware ESXi and Workstation, VirtualBox |
| `neopbx-{{VERSION}}-amd64.vhdx.zip` | Hyper-V, generation 2; unpack the VHDX from it first |
| `neopbx-{{VERSION}}-amd64.raw.xz` | Anything that takes a raw disk; unpack it with `xz -d` |

[Check the download](/docs/server/updates#check-a-release) before you import it.

## What the machine needs

Give the virtual machine 2 CPUs, 4 GB of memory and one network card in the phones' network. The disk is 32 GB and thin: it takes about 2 GB on the host until NeoPBX stores more. The image starts with UEFI or BIOS, whichever the hypervisor offers.

## Import

**Proxmox VE.** Make a VM without a disk: no media, machine q35, CPU type `host` or `x86-64-v2-AES`, a VirtIO network card. Then import the disk on the host and boot from it. Replace `120` with your VM's ID.

```bash
qm disk import 120 neopbx-{{VERSION}}-amd64.qcow2 local-lvm
qm set 120 --scsihw virtio-scsi-single --scsi0 local-lvm:vm-120-disk-0,discard=on --boot order=scsi0
qm start 120
```

**VMware ESXi and Workstation.** Choose "Deploy a virtual machine from an OVF or OVA file" in ESXi, or File > Open in Workstation, pick the OVA and choose the network.

**VirtualBox.** Choose File > Import Appliance and pick the OVA. Set the network card to "Bridged Adapter" so the phones reach the VM.

**Hyper-V.** Make a generation 2 VM with 4096 MB of startup memory and a virtual switch in the phones' network, and use the VHDX from the zip as its disk. Before the first start, set the Secure Boot template under Security to "Microsoft UEFI Certificate Authority".

**Other hypervisors.** Write the unpacked raw image to the VM's disk, or convert it with `qemu-img convert`.

## The first start

The VM takes its address by DHCP. The first start takes a minute longer than later ones while NeoPBX makes the keys and the certificate of this VM. Then the screen shows the console's address and a setup code.

Open the address in a browser. It warns about the certificate once: the VM uses its own until you set a host name and [a trusted certificate](/docs/server/certificates). The first-run page asks for the company name, the owner's account and the setup code from the screen. Continue with [First sign-in](/docs/getting-started/first-sign-in).

There is no default password. SSH is off until the owner turns it on with a key in the console.
:::
