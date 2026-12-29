---
title: How do I use a YubiKey for SSH?
description: Create the key with ssh-keygen -t ed25519-sk. The public key is in id_ed25519_sk.pub.
locale: en
slug: yubikey
category: resources
order: 10
---

On a Mac you first need to install OpenSSH with `brew install openssh` and open a new terminal.

Plug in the YubiKey and create the key:

```
ssh-keygen -t ed25519-sk
```

Touch the key when it blinks. If the key does not support ed25519, run `ssh-keygen -t ecdsa-sk` instead. The public key is then called `id_ecdsa_sk.pub`.

The public key is in `~/.ssh/id_ed25519_sk.pub` and starts with `sk-ssh-ed25519@openssh.com`. Copy the whole line and put it in `~/.ssh/authorized_keys` on the machine you log in to. The private key stays on the YubiKey.

You also need the file `~/.ssh/id_ed25519_sk` to log in, not only your YubiKey. Copy it to every computer you log in from and keep a backup.

When you log in, plug in the key and touch it.

You may be asked to choose a PIN the first time and to enter it when you sign in. After eight incorrect attempts in a row the key must be reset, and then every passkey and SSH key on it is gone.
