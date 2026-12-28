---
sidebar_position: 6
---

# Automatisations (Workflows)

## C'est quoi une automatisation?

Une automatisation, c'est comme un robot qui travaille pour vous. Vous lui dites "Quand il se passe X, fais Y", et il le fait tout seul, 24h/24, 7j/7.

**En termes simples:** Automatisation = des actions qui se font toutes seules.

## A quoi ca sert?

- **Gagner du temps** - Plus besoin de faire les taches repetitives manuellement
- **Ne rien oublier** - Le robot n'oublie jamais de faire sa tache
- **Reagir instantanement** - Envoi immediat quand quelque chose se passe
- **Travailler meme en vacances** - Les automatisations tournent sans vous
- **Etre plus professionnel** - Reponse rapide = client content

## Comment acceder aux automatisations?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Automatisations**
3. Vous voyez la liste de vos workflows

![Automatisations](/img/screenshots/app-automations.png)

## Comprendre le fonctionnement

Une automatisation a 3 parties:

### 1. Le declencheur (QUAND?)
C'est l'evenement qui demarre l'automatisation.

**Exemples:**
- Quand un nouveau lead est cree
- Quand un deal change d'etape
- Quand un formulaire est soumis
- Quand c'est l'anniversaire d'un contact

### 2. Les conditions (SI?)
C'est un filtre optionnel pour preciser quand agir.

**Exemples:**
- SI le lead vient du site web
- SI le deal vaut plus de 10 000 EUR
- SI le contact est en France

### 3. Les actions (ALORS FAIRE?)
C'est ce que fait l'automatisation.

**Exemples:**
- Envoyer un email
- Creer une tache
- Changer un champ
- Notifier quelqu'un

## Creer votre premiere automatisation

### Exemple: Envoyer un email de bienvenue aux nouveaux leads

**Ce qu'on veut:** Quand un nouveau lead est cree, envoyer automatiquement un email de bienvenue.

### Etape 1: Creer l'automatisation
Cliquez sur **+ Nouvelle automatisation** en haut a droite.

### Etape 2: Choisir le declencheur
1. Cliquez sur **Choisir un declencheur**
2. Selectionnez **Lead cree**
3. Cliquez sur **Suivant**

### Etape 3: Ajouter une condition (optionnel)
1. Cliquez sur **+ Ajouter une condition**
2. Selectionnez **Source** = **Site web**
3. Ainsi, seuls les leads du site web recevront l'email

### Etape 4: Ajouter l'action
1. Cliquez sur **+ Ajouter une action**
2. Selectionnez **Envoyer un email**
3. Choisissez le template "Email de bienvenue"
4. Ou ecrivez votre email directement

### Etape 5: Nommer et activer
1. Donnez un nom: "Bienvenue nouveaux leads web"
2. Cliquez sur **Activer**

**C'est fait!** Chaque nouveau lead du site web recevra automatiquement votre email.

## Les declencheurs disponibles

### Leads / Contacts
| Declencheur | Description |
|-------------|-------------|
| Lead cree | Un nouveau lead est ajoute |
| Lead mis a jour | Un champ du lead change |
| Score atteint | Le lead atteint un certain score |
| Tag ajoute | Un tag est ajoute au lead |

### Deals
| Declencheur | Description |
|-------------|-------------|
| Deal cree | Nouvelle opportunite |
| Deal change d'etape | Le deal avance dans le pipeline |
| Deal gagne | Bravo, vente signee! |
| Deal perdu | Dommage, deal perdu |

### Formulaires
| Declencheur | Description |
|-------------|-------------|
| Formulaire soumis | Quelqu'un remplit un formulaire |

### Temps
| Declencheur | Description |
|-------------|-------------|
| Date atteinte | Anniversaire, echeance... |
| Delai apres evenement | X jours apres la creation |
| Chaque jour/semaine | Routine programmee |

## Les actions disponibles

### Communication
- **Envoyer un email** - A partir d'un template ou personnalise
- **Envoyer un SMS** - Notification rapide (credits requis)
- **Notifier un collegue** - Email ou notification dans l'app

### Donnees
- **Modifier un champ** - Changer le statut, le score, etc.
- **Ajouter un tag** - Etiqueter automatiquement
- **Assigner a quelqu'un** - Attribuer le lead a un commercial

### Taches
- **Creer une tache** - Rappel pour une action manuelle
- **Creer un rendez-vous** - Ajouter au calendrier

### Avance
- **Appeler un webhook** - Envoyer des donnees a un autre systeme
- **Attendre** - Pause de X jours avant la prochaine action

## Exemples d'automatisations utiles

### 1. Relance automatique apres 3 jours
**Declencheur:** Lead cree
**Condition:** Statut = "Nouveau" (pas encore contacte)
**Attendre:** 3 jours
**Action:** Envoyer un email de relance

### 2. Notification deal gagne
**Declencheur:** Deal gagne
**Action:** Envoyer un email a toute l'equipe "Bravo, nouveau client!"

### 3. Assignation par region
**Declencheur:** Lead cree
**Condition:** Ville = "Paris"
**Action:** Assigner a "Marie" (commercial zone Paris)

### 4. Alerte deal bloque
**Declencheur:** Deal sans activite depuis 7 jours
**Action:** Creer une tache "Relancer ce deal" pour le responsable

### 5. Email anniversaire
**Declencheur:** Date anniversaire du contact
**Action:** Envoyer un email "Joyeux anniversaire!"

## Tester une automatisation

Avant d'activer, testez:

1. Cliquez sur **Tester** en haut a droite
2. Selectionnez un contact de test
3. L'automatisation simule l'execution (sans envoyer d'email reel)
4. Verifiez le resultat dans le log
5. Si OK, activez pour de vrai

## Surveiller vos automatisations

### Le tableau de bord
Pour chaque automatisation, voyez:
- **Executions totales** - Combien de fois elle a tourne
- **Reussites** - Combien ont fonctionne
- **Echecs** - Combien ont echoue (et pourquoi)

### L'historique
Cliquez sur une automatisation, puis **Historique** pour voir:
- Chaque execution
- Le contact concerne
- Les actions effectuees
- Les erreurs eventuelles

## Astuces de pro

1. **Commencez simple** - Une action, puis ajoutez-en d'autres
2. **Testez avant d'activer** - Evitez les mauvaises surprises
3. **Nommez clairement** - "Relance J+3 leads web" est mieux que "Automatisation 1"
4. **Verifiez regulierement** - Les automatisations peuvent se casser si vous modifiez vos templates
5. **Pensez aux cas limites** - Que se passe-t-il si le contact n'a pas d'email?

## Erreurs a eviter

- **Trop d'automatisations** - Ca devient ingerable
- **Boucles infinies** - Une action qui declenche elle-meme (email qui modifie qui envoie email...)
- **Pas de test** - Vous risquez d'envoyer des mails a tous vos clients
- **Oublier de desactiver** - Une vieille automatisation qui tourne pour rien
- **Conditions trop larges** - "Tous les leads" sans filtre = trop de bruit

## Questions frequentes

**Q: Combien d'automatisations puis-je creer?**
Plan Gratuit: 3 / Plan Pro: Illimite

**Q: Une automatisation peut-elle s'executer plusieurs fois sur le meme contact?**
Par defaut non, mais vous pouvez activer l'option "Autoriser les executions multiples".

**Q: Comment voir pourquoi une automatisation a echoue?**
Ouvrez l'automatisation > Historique > Cliquez sur l'execution en echec pour voir le detail.

**Q: Puis-je copier une automatisation?**
Oui, cliquez sur les 3 points (...) et "Dupliquer".

**Q: Les automatisations tournent-elles le week-end?**
Oui, 24h/24 7j/7 sauf si vous configurez des horaires specifiques.

## Prochaines etapes

- [Creer des sequences](/features/sequences) - Automatisation specialisee pour les emails
- [Gerer vos formulaires](/features/forms) - Declencheurs pour vos automatisations
- [Analyser vos resultats](/features/reports) - Mesurez l'impact de vos automatisations
