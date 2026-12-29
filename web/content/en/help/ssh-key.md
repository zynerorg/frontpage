---
title: Which SSH key should I enter?
description: Enter your public key, the one ending in .pub. Never send your private key to anyone.
locale: en
slug: ssh-key
category: resources
order: 8
---

## If you already have a key

Show the public key in a terminal and copy the whole line:

```
cat ~/.ssh/id_ed25519.pub
```

The line starts with `ssh-ed25519`. Other types of SSH key also work in the application.

## If you do not have a key

Create a key pair, then show the public key as above:

```
ssh-keygen -t ed25519
```

## If you have a YubiKey

[Create the key on a YubiKey.](/help/yubikey) Paste the public line into the application.

## If you would rather use a password

Choose password in the [application](/join). We then create a password for you.

## The username

The username you choose in the application is the one you log in with on the machine. Use lowercase letters, digits and hyphens. It must start with a letter and can be up to 32 characters long.
