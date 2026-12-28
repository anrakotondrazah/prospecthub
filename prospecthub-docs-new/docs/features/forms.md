---
sidebar_position: 7
---

# Formulaires

## C'est quoi un formulaire?

Un formulaire, c'est comme un questionnaire en ligne que vous placez sur votre site web. Quand quelqu'un le remplit, ses informations sont automatiquement ajoutees a ProspectHub comme nouveau lead.

**En termes simples:** Formulaire = un moyen de capturer des contacts automatiquement depuis votre site web.

## A quoi ca sert?

- **Capturer des leads 24h/24** - Meme quand vous dormez, les gens peuvent s'inscrire
- **Ne plus recopier les donnees** - Les infos vont directement dans votre CRM
- **Qualifier automatiquement** - Posez les bonnes questions pour savoir si c'est un bon prospect
- **Automatiser les suivis** - Declencheur parfait pour les automatisations
- **Mesurer vos conversions** - Savoir combien de visiteurs deviennent des leads

## Comment acceder aux formulaires?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Formulaires**
3. Vous voyez la liste de tous vos formulaires

![Formulaires](/img/screenshots/app-forms.png)

## Creer votre premier formulaire

### Etape 1: Demarrer
Cliquez sur **+ Nouveau formulaire** en haut a droite.

### Etape 2: Choisir le type

| Type | Description | Quand l'utiliser? |
|------|-------------|-------------------|
| **Contact simple** | Prenom, email, message | Page contact |
| **Demande de demo** | Infos entreprise + RDV | Page produit |
| **Newsletter** | Juste l'email | Footer du site |
| **Telechargement** | Infos contre un PDF | Livre blanc, guide |
| **Personnalise** | Vous choisissez tout | Cas specifiques |

### Etape 3: Configurer les champs

**Champs de base (recommandes):**
- Prenom (obligatoire)
- Email (obligatoire)
- Telephone (optionnel)
- Entreprise (optionnel)
- Message (optionnel)

**Comment ajouter un champ:**
1. Cliquez sur **+ Ajouter un champ**
2. Choisissez le type (texte, email, telephone, liste deroulante...)
3. Donnez un nom au champ
4. Cochez **Obligatoire** si necessaire
5. Cliquez sur **Ajouter**

### Etape 4: Personnaliser l'apparence

**Couleurs et style:**
1. Cliquez sur l'onglet **Design**
2. Choisissez la couleur du bouton
3. Modifiez le texte du bouton (ex: "Envoyer", "Telecharger", "Demander une demo")
4. Ajoutez votre logo (optionnel)

### Etape 5: Configurer ce qui se passe apres l'envoi

**Message de confirmation:**
1. Cliquez sur l'onglet **Confirmation**
2. Ecrivez le message qui s'affiche apres l'envoi
3. Exemple: "Merci! Nous vous recontacterons sous 24h."

**Redirection (optionnel):**
- Redirigez vers une page "Merci" de votre site
- Ou vers une page de telechargement

### Etape 6: Integrer sur votre site

**Option 1: Code HTML (recommande)**
1. Cliquez sur **Publier**
2. Copiez le code HTML fourni
3. Collez-le dans le code de votre site web
4. Le formulaire apparait!

**Option 2: Lien direct**
1. Copiez le lien du formulaire
2. Partagez-le par email ou sur les reseaux sociaux
3. Les gens cliquent et remplissent

**Option 3: Popup**
1. Activez l'option **Afficher en popup**
2. Copiez le code JavaScript
3. Le formulaire apparait en popup sur votre site

## Que se passe-t-il quand quelqu'un remplit le formulaire?

1. **Lead cree automatiquement** - Les infos sont ajoutees a votre liste de leads
2. **Notification** - Vous recevez un email (si active)
3. **Automatisation** - Si configuree, une action se declenche (email de bienvenue, assignation...)
4. **Tags appliques** - Le lead peut etre automatiquement tagge (ex: "Site web", "Livre blanc")

## Voir les soumissions

1. Cliquez sur le formulaire dans la liste
2. L'onglet **Soumissions** montre toutes les reponses
3. Pour chaque soumission:
   - Date et heure
   - Donnees saisies
   - Lead cree (lien direct)
   - Statut (nouveau, traite...)

## Statistiques du formulaire

Consultez les performances:

| Metrique | Description | Bon score |
|----------|-------------|-----------|
| **Vues** | Nombre de personnes qui ont vu le formulaire | - |
| **Soumissions** | Nombre de formulaires envoyes | - |
| **Taux de conversion** | Soumissions / Vues x 100 | Plus de 5% |

## Connecter a une automatisation

Pour envoyer un email automatique aux nouveaux inscrits:

1. Allez dans **Automatisations**
2. Creez une nouvelle automatisation
3. Declencheur: **Formulaire soumis** > selectionnez votre formulaire
4. Action: **Envoyer un email** > choisissez votre template

## Astuces de pro

1. **Moins de champs = plus de conversions** - Ne demandez que l'essentiel
2. **Bouton visible** - Utilisez une couleur contrastee
3. **Texte du bouton explicite** - "Telecharger le guide" marche mieux que "Envoyer"
4. **Mobile friendly** - Verifiez que ca marche sur telephone
5. **Page de confirmation** - Dites clairement ce qui va se passer

## Erreurs a eviter

- **Trop de champs** - Chaque champ en plus reduit les conversions de 5-10%
- **Pas de message de confirmation** - Le visiteur ne sait pas si ca a marche
- **Champs mal nommes** - "Prenom" pas "first_name"
- **Formulaire cache** - Mettez-le bien en evidence sur la page
- **Pas de test** - Toujours tester avant de mettre en ligne

## Questions frequentes

**Q: Ou voir les leads crees par le formulaire?**
Dans Leads, filtrez par Source = "Formulaire" ou par le tag applique automatiquement.

**Q: Puis-je modifier un formulaire deja en ligne?**
Oui, les modifications sont immediates. Pas besoin de rechanger le code sur votre site.

**Q: Comment ajouter une case RGPD?**
Ajoutez un champ de type "Case a cocher" avec le texte "J'accepte la politique de confidentialite".

**Q: Le formulaire marche sur WordPress?**
Oui, collez le code HTML dans un bloc HTML de votre page.

**Q: Comment eviter les spams?**
Activez le reCAPTCHA dans les parametres du formulaire.

## Prochaines etapes

- [Creer une automatisation](/features/automations) - Envoyez un email automatique aux nouveaux inscrits
- [Gerer vos leads](/features/leads) - Travaillez avec les contacts captures
- [Lancer une campagne](/features/campaigns) - Recontactez vos nouveaux leads
