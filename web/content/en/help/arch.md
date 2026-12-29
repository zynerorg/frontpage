---
title: How do I change the mirror on Arch Linux?
description: Add mirror.zyner.org/archlinux/$repo/os/$arch above the other Server lines. Then run pacman -Syu.
locale: en
slug: arch
category: mirror
order: 2
---

The address is in `/etc/pacman.d/mirrorlist`.

Add this line above the other `Server` lines:

```
Server = https://mirror.zyner.org/archlinux/$repo/os/$arch
```

Then update the system:

```
sudo pacman -Syu
```
