---
title: Kubernetes with Helm
description: Install one NeoPBX instance on a fixed node and set up its network, ingress and volume.
order: 11
icon: deployed_code
---

The Helm chart in the product checkout runs one NeoPBX Pod on one Linux node. It needs Kubernetes with restartable init containers, Helm, kubectl and a persistent filesystem volume. The server and Asterisk use the node's network.

## Prepare the node

Use an amd64 or arm64 node with a stable address. Set `nodeHostname` to its hostname label. Phones and trunks reach the node directly on the SIP and media ports. If they reach it through NAT, set `sip.externalAddress` to the reachable address or name and set `sip.localNetworks` to the local IPv4 ranges. Keep ARI on loopback and block its port at the node firewall. NetworkPolicy support for host-network Pods depends on the network plugin.

## Install the chart

Set the image repositories or tags to builds from the checkout if the target node needs them. Use a namespace that permits host networking and create the owner Secret referenced by the chart. Set the node, SIP network and storage in your own values file. SQLite uses the volume by default. You can point the chart at a PostgreSQL connection Secret instead.

Run this from the product checkout, with your Helm settings saved as pbx-values.yaml. The [chart setup instructions](https://github.com/neo-stk/neopbx/blob/main/docs/kubernetes.md#install) give the commands to create the namespace and owner Secret.

```bash
helm upgrade --install neopbx ./deploy/helm/neopbx -n neopbx -f pbx-values.yaml --wait
```

For the console you can enable HTTPS Ingress with a TLS Secret and trusted proxy addresses, or enable direct HTTPS on the node. Choose an Ingress controller that passes WebSocket upgrades. SIP and RTP still go directly to the node. If you also use the Ingress certificate for SIP TLS, mount the TLS Secret as the server's file certificate source.

## Plan for downtime and recovery

The chart supports a single replica. Updates that replace the Pod interrupt Asterisk and active calls. The chart has no node failover or call migration. Keep an encrypted [backup](/docs/server/backup) off the volume and save a separate copy of your Helm values and referenced Secrets. The chart retains its volume claim on uninstall.
