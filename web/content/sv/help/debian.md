---
title: Hur byter jag mirror på Debian?
description: Byt ut deb.debian.org/debian mot mirror.zyner.org/debian. Kör sedan apt update.
locale: sv
slug: debian
category: mirror
order: 3
---

Adressen står i `/etc/apt/sources.list`, eller i en fil under `/etc/apt/sources.list.d/`.

Byt ut `deb.debian.org/debian` mot `mirror.zyner.org/debian`. Lämna raden med `debian-security` som den är.

Uppdatera sedan paketlistan:

```
sudo apt update
```
