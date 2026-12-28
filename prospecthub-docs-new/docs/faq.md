---
sidebar_position: 99
---

# FAQ - Questions frequentes

Retrouvez les reponses aux questions les plus courantes sur urcrm.

## Compte et inscription

<details>
<summary>Comment creer un compte urcrm ?</summary>

Pour creer votre compte urcrm :

1. Rendez-vous sur [urcrm.fr](https://prospecthub-silk.vercel.app)
2. Cliquez sur **Commencer gratuitement**
3. Renseignez votre adresse email professionnelle
4. Choisissez un mot de passe securise (minimum 8 caracteres, incluant majuscules, chiffres et caracteres speciaux)
5. Validez votre email via le lien envoye dans votre boite de reception
6. Completez l'onboarding en 4 etapes : profil, organisation, equipe et preferences

Votre compte est pret a utiliser immediatement apres validation.

</details>

<details>
<summary>Quelle est la periode d'essai gratuit ?</summary>

urcrm propose un essai gratuit de **14 jours** avec acces complet a toutes les fonctionnalites du plan Pro :

- Leads et contacts illimites
- Pipeline de ventes complet
- Automatisations avancees
- Integrations (Gmail, Calendar, etc.)
- Support par email

Aucune carte bancaire n'est requise pour demarrer l'essai. A la fin de la periode, vous pouvez choisir un plan payant ou continuer avec le plan gratuit limite.

</details>

<details>
<summary>Comment inviter des membres de mon equipe ?</summary>

Pour inviter des collaborateurs :

1. Allez dans **Parametres** > **Utilisateurs** > **Membres**
2. Cliquez sur **Inviter un membre**
3. Saisissez l'adresse email du collaborateur
4. Selectionnez son role (Admin, Manager, Commercial, Viewer)
5. Cliquez sur **Envoyer l'invitation**

Le membre recevra un email avec un lien pour creer son compte et rejoindre votre organisation. Les invitations expirent apres 7 jours.

</details>

<details>
<summary>Comment changer mon mot de passe ?</summary>

Pour modifier votre mot de passe :

1. Cliquez sur votre avatar en bas a gauche
2. Selectionnez **Parametres du compte**
3. Allez dans l'onglet **Securite**
4. Cliquez sur **Modifier le mot de passe**
5. Saisissez votre mot de passe actuel
6. Entrez et confirmez votre nouveau mot de passe
7. Cliquez sur **Enregistrer**

Vous recevrez un email de confirmation du changement.

</details>

<details>
<summary>Comment activer l'authentification a deux facteurs ?</summary>

L'authentification a deux facteurs (2FA) renforce la securite de votre compte :

1. Allez dans **Parametres** > **Compte** > **Securite**
2. Dans la section **Authentification a deux facteurs**, cliquez sur **Activer**
3. Scannez le QR code avec une application d'authentification (Google Authenticator, Authy, 1Password)
4. Saisissez le code a 6 chiffres genere par l'application
5. Sauvegardez vos codes de recuperation en lieu sur

A chaque connexion, un code supplementaire sera demande.

</details>

<details>
<summary>Comment recuperer mon compte si j'ai perdu mon mot de passe ?</summary>

Pour reinitialiser votre mot de passe :

1. Sur la page de connexion, cliquez sur **Mot de passe oublie ?**
2. Saisissez l'adresse email de votre compte
3. Cliquez sur **Envoyer le lien de reinitialisation**
4. Consultez votre boite email (verifiez les spams)
5. Cliquez sur le lien recu (valide 24h)
6. Choisissez un nouveau mot de passe

Si vous n'avez pas acces a votre email, contactez le support.

</details>

## Leads et contacts

<details>
<summary>Comment importer mes contacts depuis un fichier CSV ?</summary>

Pour importer vos contacts :

1. Allez dans **Leads** ou **Entreprises**
2. Cliquez sur **Importer** (icone en haut a droite)
3. Selectionnez votre fichier CSV (encodage UTF-8 recommande)
4. Mappez les colonnes de votre fichier aux champs urcrm :
   - Prenom, Nom -> Champs contact
   - Email, Telephone -> Coordonnees
   - Entreprise, Poste -> Informations pro
5. Choisissez le comportement pour les doublons (ignorer, mettre a jour, creer)
6. Lancez l'import

Un rapport detaille vous indiquera le nombre de contacts importes et les eventuelles erreurs.

</details>

<details>
<summary>Comment enrichir automatiquement mes leads ?</summary>

L'enrichissement automatique complete les informations de vos leads :

1. Selectionnez un ou plusieurs leads dans la liste
2. Cliquez sur **Actions** > **Enrichir**
3. L'IA recherche les informations manquantes :
   - Poste et entreprise (via LinkedIn)
   - Telephone et adresse
   - Donnees entreprise (taille, secteur, CA)
4. Validez les informations trouvees

L'enrichissement consomme des credits selon votre plan. Vous pouvez aussi activer l'enrichissement automatique a l'import.

</details>

<details>
<summary>Comment eviter les doublons ?</summary>

urcrm detecte automatiquement les doublons potentiels :

**Prevention a l'import :**
- Choisissez "Ignorer les doublons" ou "Mettre a jour existants"
- Le matching se fait sur l'email ou le telephone

**Detection dans l'application :**
1. Allez dans **Parametres** > **Donnees** > **Doublons**
2. urcrm affiche les contacts similaires
3. Pour chaque groupe, choisissez :
   - **Fusionner** : combiner les informations
   - **Ignorer** : marquer comme non-doublons

**Regles automatiques :**
Activez la detection temps reel dans les parametres pour etre alerte a la creation.

</details>

<details>
<summary>Comment qualifier un lead ?</summary>

La qualification permet de prioriser vos efforts commerciaux :

1. Ouvrez la fiche du lead
2. Dans la section **Qualification**, renseignez :
   - **Budget** : budget disponible pour votre solution
   - **Autorite** : pouvoir de decision du contact
   - **Besoin** : probleme a resoudre
   - **Timing** : echeance du projet
3. Le score de qualification se calcule automatiquement
4. Les leads chauds (score > 70) remontent en priorite

Vous pouvez personnaliser les criteres dans **Parametres** > **Leads** > **Scoring**.

</details>

<details>
<summary>Comment convertir un lead en deal ?</summary>

Pour creer une opportunite a partir d'un lead qualifie :

1. Ouvrez la fiche du lead
2. Cliquez sur **Convertir en deal** (ou utilisez le raccourci `C`)
3. Renseignez les informations du deal :
   - Nom de l'opportunite
   - Montant estime
   - Etape du pipeline
   - Date de cloture prevue
4. Choisissez si le lead reste actif ou passe en "Converti"
5. Cliquez sur **Creer le deal**

Le deal apparait dans votre pipeline avec l'historique du lead associe.

</details>

<details>
<summary>Comment segmenter mes contacts ?</summary>

La segmentation permet de cibler vos actions :

**Via les filtres :**
1. Dans la liste des leads, cliquez sur **Filtres**
2. Combinez les criteres (secteur, taille, score, tags...)
3. Cliquez sur **Enregistrer** pour creer un segment reutilisable

**Via les tags :**
1. Selectionnez les contacts a tagger
2. Cliquez sur **Actions** > **Ajouter un tag**
3. Choisissez ou creez un tag

**Via les listes dynamiques :**
1. Allez dans **Listes**
2. Creez une liste avec des regles (ex: "Score > 50 ET Secteur = SaaS")
3. La liste se met a jour automatiquement

</details>

<details>
<summary>Comment supprimer un contact ?</summary>

Pour supprimer un contact :

1. Ouvrez la fiche du contact
2. Cliquez sur **...** (menu actions) > **Supprimer**
3. Confirmez la suppression

**Suppression en masse :**
1. Dans la liste, selectionnez les contacts
2. Cliquez sur **Actions** > **Supprimer**
3. Confirmez

Les contacts supprimes sont places en corbeille pendant 30 jours avant suppression definitive. Vous pouvez les restaurer depuis **Parametres** > **Donnees** > **Corbeille**.

</details>

<details>
<summary>Comment exporter mes contacts ?</summary>

Pour exporter vos donnees :

1. Allez dans **Leads**, **Entreprises** ou **Contacts**
2. Appliquez des filtres si vous souhaitez un export partiel
3. Cliquez sur **Exporter** (icone en haut a droite)
4. Choisissez le format :
   - **CSV** : compatible Excel, Google Sheets
   - **JSON** : pour integration technique
5. Selectionnez les champs a inclure
6. Lancez l'export

Le fichier est telecharge automatiquement. Les exports volumineux sont envoyes par email.

</details>

## Pipeline et deals

<details>
<summary>Comment personnaliser mon pipeline de ventes ?</summary>

Pour adapter le pipeline a votre processus :

1. Allez dans **Parametres** > **Donnees** > **Pipelines**
2. Selectionnez le pipeline a modifier ou cliquez sur **Nouveau pipeline**
3. Pour chaque etape, configurez :
   - **Nom** : libelle de l'etape
   - **Probabilite** : % de conversion moyen
   - **Couleur** : pour identification visuelle
4. Glissez-deposez pour reordonner les etapes
5. Ajoutez des etapes avec **+ Ajouter une etape**

Vous pouvez creer plusieurs pipelines (ex: Nouveaux clients, Upsell, Partenaires).

</details>

<details>
<summary>Comment deplacer un deal entre les etapes ?</summary>

Plusieurs methodes pour faire avancer vos deals :

**En mode Kanban :**
- Glissez-deposez la carte du deal vers la nouvelle etape

**Depuis la fiche deal :**
1. Ouvrez le deal
2. Cliquez sur l'etape actuelle en haut
3. Selectionnez la nouvelle etape

**En masse :**
1. Dans la vue liste, selectionnez les deals
2. Cliquez sur **Actions** > **Changer d'etape**
3. Choisissez l'etape cible

Chaque changement d'etape est enregistre dans l'historique du deal.

</details>

<details>
<summary>Comment ajouter une note a un deal ?</summary>

Pour documenter vos echanges :

1. Ouvrez la fiche du deal
2. Dans l'onglet **Activites**, cliquez sur **+ Note**
3. Redigez votre note (Markdown supporte)
4. Mentionnez des collegues avec `@prenom`
5. Cliquez sur **Enregistrer**

Les notes sont visibles par tous les membres de l'equipe ayant acces au deal. Vous pouvez epingler les notes importantes.

</details>

<details>
<summary>Comment creer un devis ?</summary>

Pour generer un devis professionnel :

1. Ouvrez le deal concerne
2. Cliquez sur **Devis** > **Nouveau devis**
3. Remplissez les informations :
   - Client (auto-rempli depuis le deal)
   - Produits/services (depuis votre catalogue)
   - Quantites et prix
   - Remises eventuelles
   - Conditions de paiement
4. Personnalisez le design si souhaite
5. Cliquez sur **Generer le PDF**
6. Envoyez par email ou partagez le lien de signature

Le devis peut etre signe electroniquement via OpenSign.

</details>

<details>
<summary>Comment suivre l'historique d'un deal ?</summary>

L'historique complet est accessible dans la fiche deal :

**Onglet Timeline :**
- Toutes les activites chronologiquement
- Emails envoyes/recus
- Appels et reunions
- Changements d'etape
- Modifications de montant

**Onglet Activites :**
- Notes de l'equipe
- Taches completees
- Documents partages

**Filtres disponibles :**
- Par type d'activite
- Par membre de l'equipe
- Par periode

L'historique est conserve indefiniment et ne peut pas etre supprime.

</details>

<details>
<summary>Comment assigner un deal a un commercial ?</summary>

Pour attribuer la responsabilite d'un deal :

1. Ouvrez la fiche du deal
2. Cliquez sur le champ **Responsable**
3. Selectionnez le commercial dans la liste
4. Ou utilisez **Non assigne** pour le remettre dans le pool

**En masse :**
1. Selectionnez plusieurs deals
2. Cliquez sur **Actions** > **Assigner**
3. Choisissez le commercial

Le commercial assigne recoit une notification et voit le deal dans son tableau de bord personnel.

</details>

## Campagnes email

<details>
<summary>Comment creer ma premiere campagne ?</summary>

Pour lancer une campagne d'emailing :

1. Allez dans **Campagnes** > **Nouvelle campagne**
2. Choisissez le type :
   - **Email simple** : envoi unique
   - **Sequence** : serie d'emails automatises
3. Configurez les parametres :
   - Nom de la campagne
   - Expediteur
   - Objet de l'email
4. Creez le contenu avec l'editeur visuel ou HTML
5. Selectionnez les destinataires (liste ou segment)
6. Planifiez ou envoyez immediatement
7. Validez en cliquant sur **Lancer la campagne**

Un email de test est recommande avant l'envoi final.

</details>

<details>
<summary>Comment personnaliser mes emails ?</summary>

Utilisez les variables de personnalisation :

**Variables disponibles :**
- `{{prenom}}` - Prenom du contact
- `{{nom}}` - Nom de famille
- `{{entreprise}}` - Nom de l'entreprise
- `{{poste}}` - Fonction
- `{{commercial.prenom}}` - Votre prenom

**Dans l'editeur :**
1. Positionnez le curseur
2. Cliquez sur **Inserer une variable** ou tapez `{{`
3. Selectionnez la variable

**Contenu conditionnel :**
```handlebars
{{#if entreprise}}
Chez {{entreprise}}, ...
{{else}}
Dans votre entreprise, ...
{{/if}}
```

Testez toujours la personnalisation avant envoi.

</details>

<details>
<summary>Comment planifier un envoi ?</summary>

Pour programmer l'envoi a une date/heure precise :

1. Creez votre campagne normalement
2. A l'etape finale, selectionnez **Planifier**
3. Choisissez :
   - **Date** : jour d'envoi
   - **Heure** : heure exacte (fuseau horaire de votre compte)
   - **Fuseau destinataire** : optionnel, envoie selon le fuseau de chaque contact
4. Cliquez sur **Planifier la campagne**

La campagne apparait dans l'onglet **Planifiees**. Vous pouvez la modifier ou annuler jusqu'a l'heure d'envoi.

</details>

<details>
<summary>Comment suivre les ouvertures et clics ?</summary>

Les statistiques sont disponibles en temps reel :

1. Allez dans **Campagnes** > selectionnez votre campagne
2. Consultez le tableau de bord :
   - **Delivres** : emails arrives a destination
   - **Ouverts** : taux d'ouverture (pixel tracking)
   - **Cliques** : clics sur les liens
   - **Rebonds** : emails non delivres
   - **Desinscrits** : demandes de desinscription

**Details par contact :**
- Cliquez sur un indicateur pour voir la liste des contacts
- Chaque contact affiche : date d'ouverture, liens cliques, appareil utilise

**Export :**
Exportez les statistiques en CSV pour analyse approfondie.

</details>

<details>
<summary>Comment eviter les spams ?</summary>

Bonnes pratiques pour maximiser la delivrabilite :

**Configuration technique :**
- Authentifiez votre domaine (SPF, DKIM, DMARC)
- Utilisez une adresse email professionnelle
- Configurez un sous-domaine dedie si volume important

**Contenu :**
- Evitez les mots declencheurs (GRATUIT, URGENT, etc.)
- Equilibrez texte et images (60/40)
- Incluez toujours un lien de desinscription
- Personnalisez vos emails

**Liste de contacts :**
- N'achetez jamais de listes
- Nettoyez regulierement (supprimez rebonds)
- Obtenez le consentement explicite

urcrm analyse automatiquement votre email et attribue un score de spam avant envoi.

</details>

<details>
<summary>Comment desinscrire un contact ?</summary>

Pour respecter les preferences des contacts :

**Automatiquement :**
- Le lien de desinscription en bas de chaque email
- Le contact est marque "Desabonne" et exclu des futures campagnes

**Manuellement :**
1. Ouvrez la fiche du contact
2. Dans la section **Communication**, decochez **Accepte les emails marketing**
3. Ou ajoutez le tag **Desabonne**

**Reabonnement :**
Un contact desabonne peut se reinscrire via un formulaire avec consentement explicite.

Les desinscriptions sont irreversibles par l'expediteur (conformite RGPD).

</details>

## Automatisations

<details>
<summary>Comment creer un workflow automatique ?</summary>

Pour automatiser vos processus :

1. Allez dans **Automatisations** > **Nouveau workflow**
2. Choisissez un declencheur :
   - Nouveau lead cree
   - Deal change d'etape
   - Formulaire soumis
   - Date atteinte
3. Ajoutez des actions :
   - Envoyer un email
   - Creer une tache
   - Modifier un champ
   - Notifier un commercial
4. Configurez les conditions (si necessaire)
5. Testez le workflow avec un contact fictif
6. Activez le workflow

Le workflow s'execute automatiquement des que le declencheur est active.

</details>

<details>
<summary>Quels sont les declencheurs disponibles ?</summary>

Les declencheurs demarrent automatiquement vos workflows :

**Leads/Contacts :**
- Nouveau lead cree
- Lead mis a jour
- Score de lead atteint
- Tag ajoute/retire

**Deals :**
- Nouveau deal cree
- Deal change d'etape
- Deal gagne/perdu
- Montant modifie

**Formulaires :**
- Formulaire soumis
- Champ specifique rempli

**Temps :**
- Date atteinte (anniversaire, echeance)
- Delai apres evenement (3 jours apres creation)

**Integrations :**
- Webhook recu
- Email recu

</details>

<details>
<summary>Comment tester une automatisation ?</summary>

Avant d'activer un workflow en production :

1. Creez le workflow complet
2. Cliquez sur **Tester** (en haut a droite)
3. Selectionnez un contact de test
4. Le systeme simule l'execution :
   - Actions executees (sans envoi reel d'email)
   - Conditions evaluees
   - Erreurs detectees
5. Consultez le log d'execution detaille
6. Corrigez si necessaire
7. Re-testez jusqu'a satisfaction

Une fois valide, cliquez sur **Activer**.

</details>

<details>
<summary>Comment desactiver une automatisation ?</summary>

Pour mettre en pause ou arreter un workflow :

**Pause temporaire :**
1. Allez dans **Automatisations**
2. Trouvez le workflow
3. Cliquez sur le toggle pour le desactiver
4. Les executions en cours se terminent
5. Les nouvelles executions sont bloquees

**Arret definitif :**
1. Desactivez d'abord le workflow
2. Cliquez sur **...** > **Supprimer**
3. Confirmez la suppression

L'historique des executions passees est conserve dans les logs.

</details>

<details>
<summary>Comment voir l'historique des executions ?</summary>

Pour auditer vos automatisations :

1. Allez dans **Automatisations**
2. Selectionnez un workflow
3. Cliquez sur l'onglet **Historique**
4. Consultez chaque execution :
   - Date et heure
   - Contact concerne
   - Actions executees
   - Statut (succes, echec, en cours)
   - Erreurs eventuelles

**Filtres :**
- Par periode
- Par statut
- Par contact

Exportez l'historique en CSV pour analyse.

</details>

## Integrations

<details>
<summary>Comment connecter Gmail ?</summary>

Pour synchroniser votre messagerie :

1. Allez dans **Parametres** > **Integrations** > **Email**
2. Cliquez sur **Connecter Gmail**
3. Authentifiez-vous avec votre compte Google
4. Autorisez urcrm a acceder a vos emails
5. Configurez la synchronisation :
   - Emails entrants/sortants
   - Dossiers a synchroniser
   - Periode de retroaction

Les emails sont automatiquement lies aux contacts correspondants dans urcrm.

</details>

<details>
<summary>Comment connecter Google Calendar ?</summary>

Pour synchroniser vos rendez-vous :

1. Allez dans **Parametres** > **Integrations** > **Calendrier**
2. Cliquez sur **Connecter Google Calendar**
3. Autorisez l'acces
4. Choisissez les calendriers a synchroniser
5. Configurez :
   - Synchronisation bidirectionnelle ou lecture seule
   - Creation automatique d'evenements urcrm

Vos reunions apparaissent dans les fiches contacts et l'agenda urcrm.

</details>

<details>
<summary>Comment utiliser l'API ?</summary>

L'API REST permet d'integrer urcrm a vos outils :

1. Allez dans **Parametres** > **Integrations** > **API**
2. Generez une cle API
3. Utilisez l'URL de base : `https://api.urcrm.fr/v1`
4. Authentifiez vos requetes :
   ``
   Authorization: Bearer YOUR_API_KEY
   ``
5. Consultez la documentation complete dans `/docs/api`

**Endpoints principaux :**
- `GET /leads` - Lister les leads
- `POST /leads` - Creer un lead
- `GET /deals` - Lister les deals
- `POST /webhooks` - Configurer des webhooks

</details>

<details>
<summary>Comment configurer les webhooks ?</summary>

Les webhooks notifient vos systemes en temps reel :

1. Allez dans **Parametres** > **Integrations** > **Webhooks**
2. Cliquez sur **Nouveau webhook**
3. Configurez :
   - **URL** : endpoint de votre serveur
   - **Evenements** : lead.created, deal.won, etc.
   - **Secret** : pour verifier les signatures
4. Testez avec **Envoyer un test**
5. Activez le webhook

**Format des payloads :**
```json
{
  "event": "lead.created",
  "timestamp": "2026-12-28T10:00:00Z",
  "data": { ... }
}
```

Les webhooks echoues sont reessayes 3 fois.

</details>

<details>
<summary>Comment integrer Zapier ?</summary>

Zapier connecte urcrm a 5000+ applications :

1. Allez sur [zapier.com](https://zapier.com)
2. Creez un nouveau Zap
3. Recherchez "urcrm" comme application
4. Authentifiez avec votre cle API urcrm
5. Choisissez un declencheur (ex: Nouveau lead)
6. Configurez l'action dans l'autre application

**Exemples de Zaps populaires :**
- Nouveau lead urcrm -> Ligne Google Sheets
- Formulaire Typeform -> Lead urcrm
- Deal gagne -> Message Slack
- Lead urcrm -> Contact Mailchimp

</details>

<details>
<summary>Comment connecter Slack ?</summary>

Pour recevoir des notifications dans Slack :

1. Allez dans **Parametres** > **Integrations** > **Slack**
2. Cliquez sur **Connecter Slack**
3. Choisissez votre workspace
4. Selectionnez le canal de notifications
5. Configurez les evenements a notifier :
   - Nouveau lead
   - Deal gagne/perdu
   - Mention dans une note
6. Sauvegardez

Vous recevrez des notifications formatees avec actions directes.

</details>

## Facturation

<details>
<summary>Quels sont les plans disponibles ?</summary>

urcrm propose 3 plans :

**Gratuit**
- 100 contacts
- 1 utilisateur
- Pipeline basique
- Support email

**Pro - 29 EUR/mois/utilisateur**
- Contacts illimites
- Automatisations
- Integrations avancees
- Support prioritaire

**Enterprise - Sur devis**
- Tout Pro +
- SSO/SAML
- API illimitee
- Support dedie
- SLA garanti

Tous les plans beneficient d'un essai gratuit de 14 jours.

</details>

<details>
<summary>Comment changer de plan ?</summary>

Pour upgrader ou downgrader :

1. Allez dans **Parametres** > **Facturation** > **Plan**
2. Cliquez sur **Changer de plan**
3. Selectionnez le nouveau plan
4. Pour un upgrade :
   - Paiement au prorata immediat
   - Nouvelles fonctionnalites accessibles immediatement
5. Pour un downgrade :
   - Effectif a la prochaine echeance
   - Verifiez que vous respectez les limites du nouveau plan

Contactez le support pour les plans Enterprise.

</details>

<details>
<summary>Comment telecharger mes factures ?</summary>

Pour acceder a vos factures :

1. Allez dans **Parametres** > **Facturation** > **Historique**
2. La liste de toutes les factures s'affiche
3. Cliquez sur une facture pour la visualiser
4. Cliquez sur **Telecharger PDF**

**Par email :**
Les factures sont automatiquement envoyees a l'email de facturation configure. Modifiez-le dans **Parametres** > **Facturation** > **Informations**.

</details>

<details>
<summary>Quels moyens de paiement acceptez-vous ?</summary>

urcrm accepte plusieurs modes de paiement :

**Cartes bancaires :**
- Visa
- Mastercard
- American Express

**Autres :**
- Prelevement SEPA (Europe)
- Virement bancaire (Enterprise)
- PayPal (sur demande)

Les paiements sont securises par Stripe. Aucune donnee bancaire n'est stockee sur nos serveurs.

</details>

<details>
<summary>Comment annuler mon abonnement ?</summary>

Pour resilier votre abonnement :

1. Allez dans **Parametres** > **Facturation**
2. Cliquez sur **Annuler l'abonnement**
3. Indiquez la raison (optionnel)
4. Confirmez l'annulation

**Effets :**
- Acces maintenu jusqu'a la fin de la periode payee
- Donnees conservees 30 jours apres expiration
- Possibilite de reactiver a tout moment

Pour les plans annuels, contactez le support pour les conditions de remboursement.

</details>

## Securite et RGPD

<details>
<summary>Mes donnees sont-elles securisees ?</summary>

urcrm applique les plus hauts standards de securite :

**Infrastructure :**
- Hebergement sur serveurs certifies ISO 27001
- Chiffrement TLS 1.3 en transit
- Chiffrement AES-256 au repos
- Sauvegardes quotidiennes chiffrees

**Acces :**
- Authentification forte (2FA disponible)
- Gestion des roles et permissions
- Logs d'audit complets
- Sessions securisees

**Conformite :**
- RGPD
- SOC 2 Type II (en cours)

Consultez notre page securite pour plus de details.

</details>

<details>
<summary>Ou sont stockees les donnees ?</summary>

Vos donnees sont hebergees en Europe :

**Localisation :**
- Serveurs principaux : France (Paris)
- Sauvegardes : Allemagne (Francfort)
- CDN : Edge locations europeennes

**Fournisseurs :**
- Hebergement : Vercel / AWS Europe
- Base de donnees : Supabase (AWS eu-west)

Aucune donnee n'est transferee hors de l'UE sans votre consentement explicite. Nous sommes conformes aux decisions d'adequation de la Commission europeenne.

</details>

<details>
<summary>Comment supprimer mon compte ?</summary>

Pour supprimer definitivement votre compte :

1. Allez dans **Parametres** > **Compte** > **Supprimer le compte**
2. Confirmez en saisissant votre mot de passe
3. Choisissez :
   - **Export prealable** : telecharger toutes vos donnees
   - **Suppression immediate** : sans export
4. Confirmez une derniere fois

**Effets irreversibles :**
- Toutes les donnees sont supprimees sous 30 jours
- Les autres membres perdent l'acces
- Impossible de recuperer le compte

Pour les comptes organisation, seul l'admin peut supprimer.

</details>

<details>
<summary>Comment exercer mes droits RGPD ?</summary>

urcrm facilite l'exercice de vos droits :

**Droit d'acces :**
- **Parametres** > **Donnees personnelles** > **Exporter mes donnees**
- Recevez un fichier JSON/CSV complet

**Droit de rectification :**
- Modifiez vos informations directement dans les parametres
- Ou contactez dpo@urcrm.fr

**Droit a l'effacement :**
- Supprimez votre compte (voir question precedente)
- Ou demandez une suppression selective

**Droit a la portabilite :**
- Export dans un format standard (JSON)

**Droit d'opposition :**
- Desactivez le marketing dans les preferences

Delai de reponse : 30 jours maximum. Contact DPO : dpo@urcrm.fr

</details>

<details>
<summary>Comment signaler une faille de securite ?</summary>

Si vous decouvrez une vulnerabilite :

1. **Ne l'exploitez pas** et ne la divulguez pas publiquement
2. Envoyez un rapport detaille a security@urcrm.fr
3. Incluez :
   - Description de la vulnerabilite
   - Etapes de reproduction
   - Impact potentiel
   - Vos coordonnees

**Notre engagement :**
- Reponse sous 48h
- Correction prioritaire
- Credit dans le Hall of Fame (si souhaite)
- Pas de poursuites pour recherche de bonne foi

Nous ne proposons pas de bug bounty financier actuellement.

</details>

## Divers

<details>
<summary>Comment contacter le support ?</summary>

Plusieurs canaux sont disponibles :

**Email :**
support@urcrm.fr - Reponse sous 24h

**Telephone :**
+33 1 83 62 40 00 - Lun-Ven 9h-18h

**Chat en direct :**
Disponible dans l'application (plans Pro et Enterprise)

**Documentation :**
Consultez notre base de connaissances complete

**Communaute :**
Rejoignez notre communaute Slack (bientot disponible)

</details>

<details>
<summary>L'application est-elle disponible sur mobile ?</summary>

urcrm est accessible sur tous les appareils :

**Application web responsive :**
- Fonctionne sur smartphone et tablette
- Acces via votre navigateur mobile
- Interface adaptee aux petits ecrans

**Application native (bientot) :**
- iOS et Android
- Notifications push
- Mode hors ligne
- Synchronisation automatique

En attendant l'app native, ajoutez urcrm a votre ecran d'accueil pour une experience similaire (PWA).

</details>

<details>
<summary>Proposez-vous des formations ?</summary>

Plusieurs options de formation :

**Gratuit :**
- Documentation complete
- Tutoriels video YouTube
- Webinars mensuels

**Plans Pro :**
- Onboarding personnalise (1h)
- Sessions Q&A avec l'equipe

**Enterprise :**
- Formation sur site
- Programme de certification
- Support dedie

Inscrivez-vous aux webinars sur urcrm.fr/webinars

</details>

<details>
<summary>Quelles langues sont supportees ?</summary>

urcrm est disponible en plusieurs langues :

**Interface :**
- Francais (par defaut)
- Anglais
- Espagnol
- Portugais
- Italien
- Neerlandais

**Changement de langue :**
1. Cliquez sur votre avatar
2. **Parametres** > **Preferences** > **Langue**
3. Selectionnez votre langue

Le contenu (leads, notes) reste dans la langue de saisie. Seule l'interface est traduite.

</details>

<details>
<summary>Comment signaler un bug ?</summary>

Pour nous aider a ameliorer urcrm :

1. Verifiez que le probleme persiste apres rafraichissement
2. Capturez une capture d'ecran ou video
3. Notez les etapes de reproduction
4. Envoyez a support@urcrm.fr avec :
   - Description du bug
   - Comportement attendu vs observe
   - Navigateur et OS utilises
   - Captures d'ecran

Nous traitons les bugs selon leur severite :
- Critique : correction sous 24h
- Majeur : correction sous 72h
- Mineur : prochaine release

</details>
