---
sidebar_position: 14
---

# Tickets (Support client)

## C'est quoi les tickets?

Les tickets, c'est votre systeme de support client. Quand un client a un probleme ou une question, il cree un ticket. Vous recevez le message, vous repondez, et vous suivez jusqu'a resolution.

**En termes simples:** Tickets = les demandes d'aide de vos clients, organisees et suivies.

## A quoi ca sert?

- **Centraliser les demandes** - Tout au meme endroit, plus de mails perdus
- **Ne rien oublier** - Chaque demande est tracee
- **Suivre la resolution** - Ouvert, en cours, resolu
- **Mesurer la qualite** - Temps de reponse, satisfaction
- **Travailler en equipe** - Assigner les tickets aux bonnes personnes

## Comment acceder aux tickets?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Tickets**
3. Vous voyez la liste de tous les tickets

![Tickets](/img/screenshots/app-tickets.png)

## Creer un ticket manuellement

### Etape 1: Ouvrir le formulaire
Cliquez sur **+ Nouveau ticket** en haut a droite.

### Etape 2: Remplir les informations

| Champ | Description | Exemple |
|-------|-------------|---------|
| **Sujet** | Resume du probleme | Probleme de connexion |
| **Description** | Details du probleme | Depuis ce matin, je ne peux plus... |
| **Contact** | Qui a le probleme | Marie Dupont |
| **Priorite** | Urgence | Haute / Moyenne / Basse |
| **Categorie** | Type de probleme | Technique / Facturation / Autre |

### Etape 3: Assigner (optionnel)
Selectionnez le membre de l'equipe qui va traiter ce ticket.

### Etape 4: Creer
Cliquez sur **Creer**. Le ticket apparait dans la liste.

## Reception automatique des tickets

### Par email
1. Allez dans **Parametres > Tickets > Email**
2. Configurez une adresse email de support (ex: support@votreentreprise.com)
3. Les emails recus a cette adresse deviennent automatiquement des tickets

### Par formulaire
1. Creez un formulaire de type "Support"
2. Integrez-le sur votre site (page Contact, page Aide)
3. Les soumissions deviennent des tickets

## Les statuts des tickets

| Statut | Signification | Couleur |
|--------|---------------|---------|
| **Ouvert** | Nouveau, pas encore traite | Rouge |
| **En cours** | Quelqu'un travaille dessus | Orange |
| **En attente** | On attend une reponse du client | Jaune |
| **Resolu** | Probleme regle | Vert |
| **Ferme** | Termine et archive | Gris |

## Repondre a un ticket

### Etape 1: Ouvrir le ticket
Cliquez sur le ticket dans la liste.

### Etape 2: Lire l'historique
Faites defiler pour voir tous les echanges precedents.

### Etape 3: Rediger votre reponse
1. En bas, cliquez dans la zone "Repondre..."
2. Ecrivez votre reponse
3. Ajoutez des pieces jointes si necessaire

### Etape 4: Envoyer
- **Envoyer** : La reponse part, le ticket reste ouvert
- **Envoyer et fermer** : La reponse part et le ticket passe en "Resolu"

## Utiliser les reponses predefinies

Pour les questions frequentes, utilisez des modeles:

### Creer un modele
1. Allez dans **Parametres > Tickets > Reponses predefinies**
2. Cliquez sur **+ Nouveau**
3. Ecrivez le titre et le contenu
4. Enregistrez

### Utiliser un modele
1. Dans un ticket, cliquez sur **Reponses predefinies** (icone eclair)
2. Selectionnez le modele
3. Le texte est insere automatiquement
4. Personnalisez si necessaire, puis envoyez

## Priorites et SLA

### Les priorites

| Priorite | Temps de reponse cible | Exemple |
|----------|------------------------|---------|
| **Urgente** | 1 heure | Site en panne |
| **Haute** | 4 heures | Bug bloquant |
| **Moyenne** | 24 heures | Question generale |
| **Basse** | 48 heures | Suggestion |

### Configurer les SLA (Service Level Agreement)
1. Allez dans **Parametres > Tickets > SLA**
2. Definissez les temps de reponse par priorite
3. Activez les alertes en cas de depassement

## Regles automatiques

Automatisez le traitement des tickets:

### Exemples de regles
- **Si** sujet contient "facture" **alors** assigner a l'equipe Facturation
- **Si** priorite = Urgente **alors** envoyer une notification Slack
- **Si** pas de reponse depuis 24h **alors** envoyer un rappel

### Creer une regle
1. Allez dans **Parametres > Tickets > Regles**
2. Cliquez sur **+ Nouvelle regle**
3. Definissez la condition et l'action
4. Activez

## Tableau de bord Support

Suivez vos performances:

| Metrique | Description | Bon score |
|----------|-------------|-----------|
| **Tickets ouverts** | En attente de traitement | Le moins possible |
| **Temps moyen de reponse** | Rapidite de premiere reponse | Moins de 4h |
| **Temps de resolution** | Duree pour resoudre | Moins de 24h |
| **Satisfaction client** | Note moyenne des clients | Plus de 4/5 |

## Astuces de pro

1. **Repondez vite** - Meme juste pour dire "On s'en occupe"
2. **Utilisez les modeles** - Gagnez du temps sur les questions frequentes
3. **Categorisez bien** - Pour analyser les types de problemes
4. **Fermez les tickets** - Ne laissez pas trainer les tickets resolus
5. **Demandez un feedback** - Apres resolution, demandez si c'est OK

## Erreurs a eviter

- **Laisser des tickets sans reponse** - Repondez au moins pour accuser reception
- **Fermer trop vite** - Verifiez que le client est satisfait
- **Pas de suivi** - Si vous dites "Je reviens vers vous", faites-le
- **Reponses copier-coller** - Personnalisez un minimum
- **Ignorer les priorites** - Les urgences d'abord

## Questions frequentes

**Q: Comment savoir si un client est satisfait?**
Apres fermeture, envoyez automatiquement un email de satisfaction (Parametres > Tickets > Satisfaction).

**Q: Puis-je voir tous les tickets d'un client?**
Ouvrez la fiche du contact, onglet "Tickets".

**Q: Comment fusionner deux tickets du meme probleme?**
Ouvrez un ticket, cliquez sur "Fusionner" et selectionnez l'autre ticket.

**Q: Les tickets supprimes sont-ils recuperables?**
Oui, dans les 30 jours. Allez dans Parametres > Tickets > Corbeille.

**Q: Puis-je personnaliser les statuts?**
Oui, dans Parametres > Tickets > Statuts personnalises.

## Prochaines etapes

- [Creer une base de connaissances](/features/knowledge-base) - Repondre aux questions avant qu'elles ne soient posees
- [Gerer vos contacts](/features/leads) - Voir l'historique complet d'un client
- [Automatiser](/features/automations) - Creer des regles automatiques
