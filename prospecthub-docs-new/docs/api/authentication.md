---
sidebar_position: 2
title: Authentification
description: Comment obtenir et utiliser votre cle API pour acceder a l'API ProspectHub
---

# Authentification

## C'est quoi l'authentification?

L'authentification, c'est comme montrer votre badge pour entrer dans un batiment. Vous prouvez que vous etes bien vous et que vous avez le droit d'acceder aux donnees.

ProspectHub utilise des **cles API** pour l'authentification. Une cle API est un code secret unique qui vous identifie.

## A quoi ca sert?

- **Securite**: Seules les personnes autorisees peuvent acceder a vos donnees
- **Identification**: ProspectHub sait qui fait chaque requete
- **Suivi**: Vous pouvez voir l'historique des appels API

## Comment obtenir votre cle API?

### Etape 1: Connectez-vous a ProspectHub

Allez sur [prospecthub.fr](https://prospecthub-silk.vercel.app) et connectez-vous avec vos identifiants.

### Etape 2: Accedez aux parametres API

1. Cliquez sur votre **avatar** en bas a gauche
2. Selectionnez **Parametres**
3. Dans le menu, cliquez sur **Integrations**
4. Cliquez sur l'onglet **API**

### Etape 3: Generez votre cle

1. Cliquez sur le bouton **+ Nouvelle cle API**
2. Donnez un nom a votre cle (exemple: "Mon site web", "Integration Zapier")
3. Cliquez sur **Generer**
4. **IMPORTANT**: Copiez immediatement votre cle! Elle ne sera plus visible apres.

Votre cle ressemble a ceci:
```
pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

## Comment utiliser votre cle API?

### Methode 1: Header Authorization (Recommandee)

Ajoutez votre cle dans le header `Authorization` avec le prefixe `Bearer`:

```bash
curl -X GET "https://api.prospecthub.fr/v1/leads" \
  -H "Authorization: Bearer pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
```

### En JavaScript (Node.js)

```javascript
// Avec fetch
const response = await fetch('https://api.prospecthub.fr/v1/leads', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data);
```

### En Python

```python
import requests

headers = {
    'Authorization': 'Bearer pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    'Content-Type': 'application/json'
}

response = requests.get('https://api.prospecthub.fr/v1/leads', headers=headers)
data = response.json()
print(data)
```

### En PHP

```php
$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.prospecthub.fr/v1/leads",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
        "Content-Type: application/json"
    ]
]);

$response = curl_exec($curl);
$data = json_decode($response, true);
print_r($data);
```

## Tester votre cle API

### Test rapide avec curl

Ouvrez un terminal et tapez:

```bash
curl -X GET "https://api.prospecthub.fr/v1/me" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

**Si ca marche**, vous recevrez vos informations:

```json
{
  "id": "user_123",
  "email": "vous@exemple.fr",
  "firstName": "Votre",
  "lastName": "Nom",
  "organization": "Votre Entreprise"
}
```

**Si ca ne marche pas**, vous verrez:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid API key"
  }
}
```

## Bonnes pratiques de securite

### A FAIRE

| Bonne pratique | Pourquoi |
|----------------|----------|
| Gardez votre cle secrete | Comme un mot de passe! |
| Utilisez des variables d'environnement | Ne mettez jamais la cle dans le code |
| Creez des cles separees | Une cle par application/usage |
| Regenerez si compromise | Si quelqu'un a vu votre cle |

### A NE PAS FAIRE

| Mauvaise pratique | Risque |
|-------------------|--------|
| Mettre la cle dans le code source | Visible si votre code est public |
| Partager la cle par email | Peut etre interceptee |
| Utiliser la meme cle partout | Difficile a revoquer si probleme |
| Mettre la cle dans le frontend | Visible par tout le monde |

### Exemple: Utiliser des variables d'environnement

**Fichier .env** (ne jamais commit ce fichier!):
```
PROSPECTHUB_API_KEY=pk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

**Dans votre code JavaScript**:
```javascript
const apiKey = process.env.PROSPECTHUB_API_KEY;

const response = await fetch('https://api.prospecthub.fr/v1/leads', {
  headers: {
    'Authorization': `Bearer ${apiKey}`
  }
});
```

## Gerer vos cles API

### Voir vos cles actives

Allez dans **Parametres** > **Integrations** > **API** pour voir:
- Nom de chaque cle
- Date de creation
- Derniere utilisation
- Statut (active/inactive)

### Revoquer une cle

Si vous pensez qu'une cle a ete compromise:
1. Allez dans **Parametres** > **Integrations** > **API**
2. Trouvez la cle concernee
3. Cliquez sur **Revoquer**
4. Generez une nouvelle cle
5. Mettez a jour vos applications

## Erreurs d'authentification

| Code | Message | Cause | Solution |
|------|---------|-------|----------|
| 401 | `Invalid API key` | Cle incorrecte ou mal formatee | Verifiez que vous avez copie la cle entiere |
| 401 | `API key expired` | Cle revoquee ou expiree | Generez une nouvelle cle |
| 401 | `Missing Authorization header` | Header manquant | Ajoutez le header Authorization |
| 403 | `Insufficient permissions` | Pas les droits necessaires | Contactez votre admin |

## FAQ

### Ma cle ne marche pas, pourquoi?

Verifiez ces points:
1. Avez-vous bien mis `Bearer ` (avec l'espace) avant la cle?
2. Avez-vous copie la cle entiere sans espaces supplementaires?
3. La cle n'a-t-elle pas ete revoquee?
4. Etes-vous bien en mode Production et non Test?

### Quelle est la difference entre cle de test et production?

| Type | Prefixe | Usage |
|------|---------|-------|
| Test | `pk_test_...` | Pour developper sans toucher aux vraies donnees |
| Production | `pk_live_...` | Pour acceder a vos vraies donnees |

### Puis-je avoir plusieurs cles API?

Oui! C'est meme recommande. Creez une cle par application:
- Une cle pour votre site web
- Une cle pour Zapier
- Une cle pour votre script d'import

### Ma cle a ete vue par quelqu'un, que faire?

1. **Immediatement**: Revoquez la cle dans les parametres
2. Generez une nouvelle cle
3. Mettez a jour toutes vos applications
4. Verifiez l'historique des appels API pour detecter un usage suspect

### Les cles expirent-elles?

Non, les cles n'expirent pas automatiquement. Mais vous pouvez les revoquer a tout moment.

## Prochaine etape

Maintenant que vous savez vous authentifier, apprenez a [gerer vos leads](/docs/api/leads) avec l'API.
