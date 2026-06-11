# 2 - 3 bails en ce qui concerne les commandes npx pour Prisma :

## Migration & schéma

```npx prisma migrate dev --name <nom>``` : Crée et applique une migration (dev)

```npx prisma migrate deploy``` : Applique les migrations en production 

```npx prisma migrate reset``` : Réinitialise la BDD et rejoue toutes les migrations

```npx prisma db push``` : Pousse le schéma sans créer de fichier de migration

```npx prisma db pull``` : Importe le schéma depuis une BDD existante

## Génération du client

```npx prisma generate``` : Régénère le client TypeScript après un changement de schéma

## Données

```npx prisma db seed``` : Exécute le fichier seed pour peupler la BDD

## Outils

```npx prisma studio``` : Interface visuelle pour explorer et éditer la BDD

```npx prisma validate``` : Vérifie que le schéma est valide sans migrer

```npx prisma format``` : Formate et trie automatiquement le schema.prisma
