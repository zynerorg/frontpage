---
title: Hur använder jag en YubiKey för SSH?
description: Skapa nyckeln med ssh-keygen -t ed25519-sk. Den publika nyckeln ligger i id_ed25519_sk.pub.
locale: sv
slug: yubikey
category: resources
order: 10
---

På en Mac behöver du först installera OpenSSH med `brew install openssh` och öppna en ny terminal.

Sätt i din YubiKey och skapa nyckeln:

```
ssh-keygen -t ed25519-sk
```

Rör vid nyckeln när den blinkar. Om nyckeln inte stöder ed25519, kör `ssh-keygen -t ecdsa-sk` i stället. Den publika nyckeln heter då `id_ecdsa_sk.pub`.

Den publika nyckeln står i `~/.ssh/id_ed25519_sk.pub` och börjar med `sk-ssh-ed25519@openssh.com`. Kopiera hela raden och lägg den i `~/.ssh/authorized_keys` på maskinen du loggar in på. Den privata nyckeln stannar på din YubiKey.

Du behöver också filen `~/.ssh/id_ed25519_sk` för att logga in, inte bara din YubiKey. Kopiera den till varje dator du loggar in från och spara en säkerhetskopia.

När du loggar in sätter du i nyckeln och rör vid den.

Du kan bli ombedd att välja en PIN-kod första gången och att ange den när du loggar in. Efter åtta felaktiga försök i rad måste nyckeln återställas, och då försvinner alla passkeys och SSH-nycklar på den.
