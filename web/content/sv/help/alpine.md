---
title: Hur byter jag mirror på Alpine?
description: På 3.24 och äldre byter du ut dl-cdn.alpinelinux.org/alpine. Från 3.25 byter du ut cdn.alpinelinux.org mot mirror.zyner.org/alpine. Kör sedan apk update.
locale: sv
slug: alpine
category: mirror
order: 5
---

Adressen står i `/etc/apk/repositories`.

På Alpine 3.24 och äldre byter du ut `dl-cdn.alpinelinux.org/alpine` mot `mirror.zyner.org/alpine`.

Från Alpine 3.25 står adressen som `cdn.alpinelinux.org/v3.25/main`, utan `/alpine`. Byt ut `cdn.alpinelinux.org` mot `mirror.zyner.org/alpine`.

Uppdatera sedan paketlistan:

```
apk update
```
