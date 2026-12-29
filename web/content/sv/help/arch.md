---
title: Hur byter jag mirror på Arch Linux?
description: Lägg till mirror.zyner.org/archlinux/$repo/os/$arch ovanför de andra Server-raderna. Kör sedan pacman -Syu.
locale: sv
slug: arch
category: mirror
order: 2
---

Adressen står i `/etc/pacman.d/mirrorlist`.

Lägg till den här raden ovanför de andra `Server`-raderna:

```
Server = https://mirror.zyner.org/archlinux/$repo/os/$arch
```

Uppdatera sedan systemet:

```
sudo pacman -Syu
```
