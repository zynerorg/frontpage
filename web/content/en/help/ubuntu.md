---
title: How do I change the mirror on Ubuntu?
description: Replace http://archive.ubuntu.com/ubuntu/ with http://mirror.zyner.org/ubuntu/. A country code may come first, for example se.archive.ubuntu.com. Then run apt update.
locale: en
slug: ubuntu
category: mirror
order: 4
---

On Ubuntu 24.04 and later the address is in `/etc/apt/sources.list.d/ubuntu.sources`. On older versions it is in `/etc/apt/sources.list`.

Replace `http://archive.ubuntu.com/ubuntu/` with `http://mirror.zyner.org/ubuntu/`. A country code may come first, for example `se.archive.ubuntu.com`. Then replace `http://se.archive.ubuntu.com/ubuntu/` with the same address. Leave `security.ubuntu.com` as it is.

Then update the package list:

```
sudo apt update
```
