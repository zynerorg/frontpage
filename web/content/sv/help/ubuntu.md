---
title: Hur byter jag mirror på Ubuntu?
description: Byt ut http://archive.ubuntu.com/ubuntu/ mot http://mirror.zyner.org/ubuntu/. En landskod kan stå först, till exempel se.archive.ubuntu.com. Kör sedan apt update.
locale: sv
slug: ubuntu
category: mirror
order: 4
---

På Ubuntu 24.04 och senare står adressen i `/etc/apt/sources.list.d/ubuntu.sources`. På äldre versioner står den i `/etc/apt/sources.list`.

Byt ut `http://archive.ubuntu.com/ubuntu/` mot `http://mirror.zyner.org/ubuntu/`. Det kan stå en landskod först, till exempel `se.archive.ubuntu.com`. Byt då ut `http://se.archive.ubuntu.com/ubuntu/` mot samma adress. Lämna `security.ubuntu.com` som den är.

Uppdatera sedan paketlistan:

```
sudo apt update
```
