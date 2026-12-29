---
title: How do I change the mirror on Debian?
description: Replace deb.debian.org/debian with mirror.zyner.org/debian. Then run apt update.
locale: en
slug: debian
category: mirror
order: 3
---

The address is in `/etc/apt/sources.list`, or in a file under `/etc/apt/sources.list.d/`.

Replace `deb.debian.org/debian` with `mirror.zyner.org/debian`. Leave the line with `debian-security` as it is.

Then update the package list:

```
sudo apt update
```
