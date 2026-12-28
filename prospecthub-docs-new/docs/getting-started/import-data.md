---
sidebar_position: 7
---

# Importer vos donnees

> Migrez vos contacts existants vers ProspectHub via import CSV ou connexion directe avec vos outils actuels.

## Prerequis

- Fichier CSV de vos contacts (ou acces API a votre CRM actuel)
- Droits d'import sur le compte

## Methodes d'import

| Methode | Cas d'usage | Complexite |
|---------|-------------|------------|
| CSV | Export depuis Excel, autre CRM | Simple |
| API | Integration automatisee | Avancee |
| Integrations | HubSpot, Salesforce, Pipedrive | Moyenne |

## Import CSV

### Etape 1: Preparer votre fichier

**Format requis:**
- Encodage: UTF-8
- Separateur: Virgule (,) ou point-virgule (;)
- Premiere ligne: En-tetes de colonnes

**Colonnes recommandees:**

| Colonne | Obligatoire | Exemple |
|---------|-------------|---------|
| email | Oui | marie@acme.fr |
| prenom | Recommande | Marie |
| nom | Recommande | Dupont |
| entreprise | Recommande | Acme Corp |
| telephone | Non | +33123456789 |
| poste | Non | Directrice Marketing |
| source | Non | Site web |

**Exemple de fichier:**

```csv
email,prenom,nom,entreprise,telephone,poste
marie@acme.fr,Marie,Dupont,Acme Corp,+33123456789,Directrice Marketing
pierre@beta.com,Pierre,Martin,Beta SA,+33198765432,CEO
```

:::tip Conseil
Nettoyez votre fichier avant l'import: supprimez les doublons, corrigez les emails invalides, standardisez les formats.
:::

### Etape 2: Lancer l'import

1. Allez dans **Parametres > Donnees > Import**
2. Cliquez sur **+ Nouvel import**
3. Selectionnez **Leads** (ou Companies)
4. Glissez votre fichier CSV ou cliquez pour parcourir

### Etape 3: Mapper les colonnes

ProspectHub detecte automatiquement les colonnes. Verifiez le mapping:

| Colonne CSV | Champ ProspectHub |
|-------------|-------------------|
| email | Email |
| prenom | Prenom |
| nom | Nom |
| entreprise | Entreprise > Nom |
| telephone | Telephone |
| poste | Poste |

**Champs non reconnus:**
- Ignorez-les
- Ou mappez vers un champ personnalise

### Etape 4: Configurer les options

**Gestion des doublons:**
- **Ignorer** - Ne pas importer si l'email existe
- **Mettre a jour** - Ecraser les donnees existantes
- **Creer quand meme** - Creer un doublon (non recommande)

**Options supplementaires:**
- Assigner a un proprietaire par defaut
- Appliquer un tag automatiquement
- Definir le statut initial

### Etape 5: Lancer et verifier

1. Cliquez sur **Demarrer l'import**
2. Suivez la progression en temps reel
3. Consultez le rapport:
   - Leads crees
   - Leads mis a jour
   - Lignes ignorees (avec raison)
   - Erreurs

## Limites et quotas

| Plan | Limite par import | Limite mensuelle |
|------|-------------------|------------------|
| Starter | 1 000 lignes | 5 000 lignes |
| Pro | 10 000 lignes | 50 000 lignes |
| Enterprise | 100 000 lignes | Illimite |

## Import depuis d'autres CRM

### HubSpot

1. Allez dans **Parametres > Integrations > HubSpot**
2. Connectez votre compte HubSpot
3. Selectionnez les objets a synchroniser:
   - Contacts → Leads
   - Companies → Entreprises
   - Deals → Deals
4. Lancez la synchronisation initiale

### Salesforce

1. Allez dans **Parametres > Integrations > Salesforce**
2. Authentifiez-vous avec vos identifiants Salesforce
3. Mappez les champs personnalises
4. Configurez la synchronisation bidirectionnelle

### Pipedrive

1. Generez une cle API dans Pipedrive
2. Collez-la dans **Parametres > Integrations > Pipedrive**
3. Lancez l'import initial

## Gestion des erreurs

**Erreurs courantes:**

| Erreur | Cause | Solution |
|--------|-------|----------|
| Email invalide | Format incorrect | Corrigez le format (xxx@yyy.zz) |
| Doublon detecte | Email deja present | Choisissez "Mettre a jour" |
| Champ requis vide | Email manquant | Ajoutez l'email dans le CSV |
| Encodage incorrect | Pas UTF-8 | Re-enregistrez en UTF-8 |

**Telecharger le rapport d'erreurs:**
1. Apres l'import, cliquez sur **Voir le rapport**
2. Telechargez le CSV des lignes en erreur
3. Corrigez et re-importez

## Points importants

:::warning RGPD
N'importez que des contacts ayant donne leur consentement. L'import de listes achetees est interdit.
:::

:::tip Bonnes pratiques
- Faites un import test avec 10-20 lignes d'abord
- Sauvegardez votre fichier original
- Verifiez quelques fiches apres l'import
:::

## Prochaines etapes

- [Enrichir automatiquement vos leads](/features/leads#enrichissement)
- [Creer des segments dynamiques](/features/lists)
- [Lancer votre premiere campagne](/getting-started/first-campaign)
