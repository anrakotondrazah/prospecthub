# Contenu Enrichi ProspectHub - Original

**Date:** 2026-12-07
**Auteur:** Fork content-writer-original

---

## Modifications Appliquees

### 1. Problem Section (page.tsx lignes 260-295)

**AVANT:** Descriptions courtes sans stats
**APRES:** Stats concretes + badges impact

| Probleme | Stat ajoutee | Badge |
|----------|--------------|-------|
| Fichiers perimes | 73% obsoletes apres 6 mois | Perte: 4h/semaine |
| Numeros errones | 15% changent/an | 1 appel sur 6 inutile |
| Entreprises fermees | 60 000/an en France | +160 fermetures/jour |

**Intro ajoutee:**
> Chaque jour, les commerciaux perdent en moyenne 2h a verifier des donnees ou a appeler des numeros errones.

### 2. CTA Final Section (page.tsx lignes 575-610)

**AVANT:** 1 ligne de reassurance
**APRES:** 3 garanties explicites

- Annulation a tout moment
- Pas d engagement
- Support francais reactif

---

## Contenu Additionnel (Non Applique - Pour Reference)

### Hero - Variantes de Tagline

```
Option 1: "Des leads a jour. Un CRM pour les travailler."
Option 2: "Vos prochains clients sont dans notre base."
Option 3: "Prospectez avec des donnees verifiees, pas des fichiers Excel."
```

### Solution Section - Exemples Concrets

**Fraicheur:**
> Par exemple: Une fiche mise a jour le 15 novembre 2026 affiche clairement "Verifie il y a 3 semaines". Vous savez instantanement si les coordonnees sont fiables.

**Transparence:**
> Par exemple: Le numero de telephone provient du registre Sirene (source officielle), l email a ete valide par notre partenaire Hunter.io, et l activite reelle est confirmee par Google Maps.

**Simplicite:**
> Par exemple: Trouvez une PME dans le BTP a Lyon, revelez ses coordonnees en 1 clic, et envoyez votre premier email de prospection - tout ca en moins de 5 minutes, sans quitter urcrm.

### Features Cards - Use Cases Detailles

| Feature | Use Case Concret |
|---------|-----------------|
| Gestion des Leads | "Importez vos 500 contacts Excel, urcrm detecte automatiquement les doublons et attribue un score de fraicheur a chaque fiche." |
| Base Entreprises | "Recherchez 'restaurants Marseille +10 salaries' et obtenez 234 resultats avec SIRET, gerant, et chiffre d'affaires." |
| Tableaux de Bord | "Visualisez en temps reel que 67% de vos leads viennent de LinkedIn et que votre taux de conversion est de 12%." |
| Gestion des Taches | "Creez une tache 'Relancer Dupont SARL' pour demain 14h, urcrm vous notifie et pre-remplit l'email." |
| Multi-tenant | "Chaque commercial voit uniquement ses propres leads. Le manager accede a toutes les stats sans voir les donnees sensibles." |
| API & Integrations | "Configurez un webhook en 5 min: chaque nouveau lead dans urcrm cree automatiquement un deal dans Pipedrive." |

### Pricing - FAQ Inline

```markdown
**Puis-je changer de plan a tout moment?**
Oui, upgrade ou downgrade instantane. La difference est calculee au prorata.

**Les credits non utilises sont-ils reportes?**
Non, les credits expirent a la fin du mois. Mais vous pouvez acheter des packs supplementaires.

**Y a-t-il des frais caches?**
Aucun. Le prix affiche est le prix paye. Pas de frais de setup, pas de minimum d engagement.

**Comment fonctionne l essai gratuit?**
14 jours d acces complet au plan Pro. Pas de carte bancaire requise. Vous decidez apres.
```

### Trust - Metriques a Afficher (Quand Disponibles)

- "+500 entreprises utilisent urcrm" (quand atteint)
- "12 000 leads enrichis ce mois" (compteur dynamique)
- "98% de satisfaction client" (quand sondage fait)
- "Temps moyen de reponse support: 2h" (quand mesure)

---

## Ton de Voix - Regles Appliquees

1. **Vouvoiement** sur le site, tutoiement dans l'app
2. **Chiffres concrets** plutot que promesses vagues
3. **Verbes d'action** (Trouvez, Revelez, Contactez)
4. **Pas de superlatifs** ("le meilleur", "revolutionnaire")
5. **RGPD et securite** en avant sans etre anxiogene
6. **Francais courant** sans jargon technique inutile

---

## Fichiers Modifies

- `src/app/page.tsx` - Problem section + CTA final
