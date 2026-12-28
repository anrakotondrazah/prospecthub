---
title: RGPD et conformite
description: Comment ProspectHub vous aide a respecter le RGPD et a proteger les donnees personnelles de vos contacts.
sidebar_position: 1
---

# RGPD et conformite

## Resume

Le RGPD (Reglement General sur la Protection des Donnees) est une loi europeenne qui protege les donnees personnelles. Ce guide vous explique comment ProspectHub vous aide a etre conforme.

## Avant de commencer

Vous devez comprendre:
- Le RGPD s'applique a toutes les entreprises qui traitent des donnees de residents europeens
- Les sanctions peuvent aller jusqu'a 4% du chiffre d'affaires
- ProspectHub vous aide mais ne remplace pas un conseil juridique

## Ce que dit le RGPD en simple

### Les donnees personnelles

Tout ce qui permet d'identifier une personne:
- Nom, prenom
- Email, telephone
- Adresse IP
- Cookies

### Les 6 principes du RGPD

| Principe | Ce que ca veut dire |
|----------|---------------------|
| **Liceite** | Vous avez le droit de traiter ces donnees |
| **Finalite** | Vous savez pourquoi vous les collectez |
| **Minimisation** | Vous ne collectez que le necessaire |
| **Exactitude** | Les donnees sont a jour |
| **Conservation** | Vous ne les gardez pas eternellement |
| **Securite** | Vous les protegez contre les fuites |

## Comment ProspectHub vous aide

### 1. Gestion du consentement

**Ce que fait ProspectHub:**
- Enregistre le consentement de chaque contact
- Garde un historique des changements
- Permet de retirer le consentement facilement

**Comment l'utiliser:**
1. Ouvrez la fiche d'un contact
2. Allez dans l'onglet **Conformite**
3. Vous voyez le statut de consentement
4. L'historique complet est disponible

### 2. Droits des personnes

Le RGPD donne des droits a vos contacts. Voici comment les respecter:

**Droit d'acces (savoir quelles donnees vous avez):**
1. Ouvrez la fiche du contact
2. Cliquez sur **...** puis **Exporter les donnees**
3. Un fichier avec toutes les donnees se telecharge
4. Envoyez-le au contact

**Droit de rectification (corriger les donnees):**
1. Ouvrez la fiche du contact
2. Modifiez les informations incorrectes
3. Sauvegardez

**Droit a l'effacement (etre supprime):**
1. Ouvrez la fiche du contact
2. Cliquez sur **...** puis **Supprimer definitivement**
3. Confirmez
4. Toutes les donnees sont effacees (irreversible)

**Droit a la portabilite (recuperer ses donnees):**
1. Exportez les donnees (voir droit d'acces)
2. Le format est standard (CSV ou JSON)
3. Le contact peut les importer ailleurs

### 3. Base legale du traitement

Vous devez avoir une raison legale de traiter les donnees:

| Base legale | Quand l'utiliser | Exemple |
|-------------|------------------|---------|
| **Consentement** | La personne a dit oui | Inscription newsletter |
| **Contrat** | Pour executer un contrat | Client qui a achete |
| **Interet legitime** | Votre interet business | Prospection B2B |
| **Obligation legale** | La loi l'exige | Facturation |

**Comment le configurer:**
1. Allez dans **Parametres** puis **Conformite**
2. Definissez la base legale par defaut
3. Vous pouvez la modifier par contact si necessaire

### 4. Conservation des donnees

Ne gardez pas les donnees indefiniment:

**Configurer la retention:**
1. Allez dans **Parametres** puis **Donnees** puis **Retention**
2. Definissez des regles:
   - Leads inactifs depuis 2 ans: Archiver
   - Contacts desabonnes depuis 1 an: Supprimer
3. Les regles s'appliquent automatiquement

### 5. Securite des donnees

ProspectHub protege vos donnees:

| Mesure | Description |
|--------|-------------|
| **Chiffrement en transit** | HTTPS pour toutes les connexions |
| **Chiffrement au repos** | Donnees chiffrees sur les serveurs |
| **Authentification forte** | 2FA disponible |
| **Logs d'acces** | Tracabilite de qui accede a quoi |
| **Sauvegardes** | Quotidiennes et chiffrees |

### 6. Localisation des donnees

**Ou sont stockees vos donnees:**
- Serveurs principaux: France (Paris)
- Sauvegardes: Allemagne (Francfort)
- Aucun transfert hors UE sans votre accord

## Checklist conformite RGPD

Verifiez ces points regulierement:

- [ ] Mes formulaires ont une case de consentement
- [ ] Je sais pourquoi je collecte chaque donnee
- [ ] Je peux exporter les donnees d'un contact en 1 clic
- [ ] Je peux supprimer definitivement un contact
- [ ] J'ai defini une duree de conservation
- [ ] Mon equipe sait comment traiter les demandes RGPD
- [ ] J'ai un DPO ou un responsable RGPD designe

## Que faire quand un contact vous contacte

**"Je veux savoir quelles donnees vous avez sur moi":**
1. Identifiez le contact (demandez une preuve d'identite si necessaire)
2. Exportez ses donnees depuis ProspectHub
3. Envoyez-lui le fichier
4. Delai: 1 mois maximum

**"Je veux etre supprime":**
1. Verifiez qu'il n'y a pas d'obligation legale de garder les donnees
2. Supprimez le contact de ProspectHub
3. Confirmez par email
4. Delai: 1 mois maximum

**"Je ne veux plus recevoir d'emails":**
1. Ouvrez sa fiche
2. Allez dans **Conformite**
3. Desactivez le consentement marketing
4. Il reste dans votre base mais ne recoit plus d'emails

## Conseils

- **Documentez tout** - Gardez une trace de vos actions RGPD
- **Formez votre equipe** - Chacun doit connaitre les bases
- **Repondez vite** - 1 mois maximum pour les demandes
- **En cas de doute, supprimez** - Mieux vaut supprimer que risquer une amende

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Pas d'onglet Conformite | Ancienne version | Mettez a jour ProspectHub |
| Export impossible | Droits insuffisants | Demandez a un admin |
| Suppression bloquee | Deals en cours | Cloturez d'abord les deals |
| Historique manquant | Contact importe | L'historique commence a l'import |

## Articles lies

- [Gerer le consentement](/help/securite/gerer-consentement)
- [Importer des contacts](/help/contacts/importer-csv)
- [Creer un lead](/help/contacts/creer-lead)
