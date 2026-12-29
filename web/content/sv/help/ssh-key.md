---
title: Vilken SSH-nyckel ska jag ange?
description: Ange din publika nyckel, den som slutar på .pub. Den privata nyckeln ska du aldrig skicka till någon.
locale: sv
slug: ssh-key
category: resources
order: 8
---

## Om du redan har en nyckel

Visa den publika nyckeln i terminalen och kopiera hela raden:

```
cat ~/.ssh/id_ed25519.pub
```

Raden börjar med `ssh-ed25519`. Andra typer av SSH-nycklar fungerar också i ansökan.

## Om du inte har en nyckel

Skapa ett nyckelpar och visa sedan den publika nyckeln som ovan:

```
ssh-keygen -t ed25519
```

## Om du har en YubiKey

[Så skapar du nyckeln på en YubiKey.](/sv/help/yubikey) Klistra in den publika raden i ansökan.

## Om du hellre vill ha lösenord

Välj lösenord i [ansökan](/sv/join). Då skapar vi ett lösenord åt dig.

## Användarnamnet

Användarnamnet du väljer i ansökan är det du loggar in med på maskinen. Använd små bokstäver, siffror och bindestreck. Det måste börja med en bokstav och får vara högst 32 tecken.
