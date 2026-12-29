---
title: How do I change the mirror on Alpine?
description: On 3.24 and older, replace dl-cdn.alpinelinux.org/alpine. From 3.25, replace cdn.alpinelinux.org with mirror.zyner.org/alpine. Then run apk update.
locale: en
slug: alpine
category: mirror
order: 5
---

The address is in `/etc/apk/repositories`.

On Alpine 3.24 and older, replace `dl-cdn.alpinelinux.org/alpine` with `mirror.zyner.org/alpine`.

From Alpine 3.25 the address is `cdn.alpinelinux.org/v3.25/main`, without `/alpine`. Replace `cdn.alpinelinux.org` with `mirror.zyner.org/alpine`.

Then update the package list:

```
apk update
```
