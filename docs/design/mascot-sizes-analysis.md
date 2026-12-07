# Analyse des Mascottes Cloudinary - ProspectHub

## Resume

- **Total mascottes**: 21
- **Format**: WebP (fond transparent)
- **Source**: Cloudinary (kd5ujryr)
- **Origine**: Images generees IA (Gemini/Max) - resolution standard 1024x1024

## Taille Uniforme Recommandee

**Taille standard: 240x240px** (`size="xl"` ajuste)

Raison:
- Les images Cloudinary sont en haute resolution (1024x1024)
- 240px permet une bonne visibilite sans dominer le contenu
- Ratio 1:1 preserve les proportions
- Compatible responsive (shrink sur mobile)

### Configuration Tailwind recommandee

```tsx
// Nouvelle taille uniforme pour toutes les mascottes
const MASCOT_UNIFORM_SIZE = {
  width: 240,
  height: 240,
  className: 'w-[240px] h-[240px] md:w-[200px] md:h-[200px] sm:w-[160px] sm:h-[160px]'
}
```

## Mapping Mascotte -> Section/Page

| Mascotte | URL Cloudinary | Page/Section | Position |
|----------|----------------|--------------|----------|
| `features` | Max_a_en_te_référençant_a__q6055v.webp | /features - Hero section | Droite |
| `pricing` | Max_a_voici_une_photo___j_4_hgwmut.webp | /pricing - Section tarifs | Gauche |
| `docs` | Max_a_voici_une_photo___j_6_yuu1ce.webp | /docs - Page documentation | Droite |
| `help` | Max_a_voici_une_photo___j_5_gce3po.webp | /help - Centre d'aide | Gauche |
| `faq` | Max_a_voici_une_photo___j_1_n1fjmh.webp | /faq - Questions frequentes | Droite |
| `contact` | Max_a_voici_une_photo___j_2_oaqwvl.webp | /contact - Formulaire contact | Gauche |
| `about` | Max_a_voici_une_photo___j_3_talrz7.webp | /about - A propos | Droite |
| `careers` | Gemini_Generated_Image_40p9kk40p9kk40p9_wv4pmj.webp | /careers - Page recrutement | Gauche |
| `changelog` | Max_a_voici_une_photo___j_7_ztwm9c.webp | /changelog - Historique | Droite |
| `status` | Max_a_par_contre_on_vois_q_1_ibfxck.webp | /status - Etat services | Gauche |
| `legal` | Gemini_Generated_Image_rvxepmrvxepmrvxe_diuqav.webp | /legal - Mentions legales | Droite |
| `privacy` | Max_a_voici_une_photo___j_11_bf2ht7.webp | /privacy - Confidentialite | Gauche |
| `cookies` | Max_a_voici_une_photo___j_10_ponbwo.webp | /cookies - Politique cookies | Droite |
| `security` | Max_a_voici_une_photo___j_9_kb0xmp.webp | /security - Securite | Gauche |
| `accessibility` | Max_a_voici_une_photo___j_13_gar01p.webp | /accessibility - Accessibilite | Droite |
| `newsletter` | Max_a_voici_une_photo___j_phidwq.webp | Section newsletter (footer/CTA) | Gauche |
| `demo` | Max_a_voici_une_photo___j_12_qffpu2.webp | /demo - Demande demo | Droite |
| `support` | Gemini_Generated_Image_jppnsfjppnsfjppn_jpvck2.webp | /support - Support technique | Gauche |
| `callcenter` | Gemini_Generated_Image_yiwb5vyiwb5vyiwb_transparent_w8pvd9.webp | Section call center (contact/services) | Droite |
| `secretariat` | Gemini_Generated_Image_4s6ul34s6ul34s6u_transparent_krnpjv.webp | Section secretariat (services) | Gauche |
| `dev` | Gemini_Generated_Image_oh4y7zoh4y7zoh4y_transparent_jnna4y.webp | /api ou /developers - API docs | Droite |

## URLs Completes

```typescript
const mascotImages = {
  about: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_3_talrz7.webp',
  careers: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484486/Gemini_Generated_Image_40p9kk40p9kk40p9_wv4pmj.webp',
  support: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484485/Gemini_Generated_Image_jppnsfjppnsfjppn_jpvck2.webp',
  legal: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484484/Gemini_Generated_Image_rvxepmrvxepmrvxe_diuqav.webp',
  features: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_en_te_référençant_a__q6055v.webp',
  status: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_par_contre_on_vois_q_1_ibfxck.webp',
  faq: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_voici_une_photo___j_1_n1fjmh.webp',
  cookies: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484481/Max_a_voici_une_photo___j_10_ponbwo.webp',
  privacy: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484481/Max_a_voici_une_photo___j_11_bf2ht7.webp',
  demo: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484479/Max_a_voici_une_photo___j_12_qffpu2.webp',
  accessibility: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484479/Max_a_voici_une_photo___j_13_gar01p.webp',
  contact: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484477/Max_a_voici_une_photo___j_2_oaqwvl.webp',
  pricing: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_4_hgwmut.webp',
  help: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484475/Max_a_voici_une_photo___j_5_gce3po.webp',
  docs: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484474/Max_a_voici_une_photo___j_6_yuu1ce.webp',
  changelog: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484473/Max_a_voici_une_photo___j_7_ztwm9c.webp',
  security: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484472/Max_a_voici_une_photo___j_9_kb0xmp.webp',
  newsletter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484470/Max_a_voici_une_photo___j_phidwq.webp',
  callcenter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484445/Gemini_Generated_Image_yiwb5vyiwb5vyiwb_transparent_w8pvd9.webp',
  secretariat: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_4s6ul34s6ul34s6u_transparent_krnpjv.webp',
  dev: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_oh4y7zoh4y7zoh4y_transparent_jnna4y.webp',
}
```

## Regles de Positionnement

### 1. PAS de mascotte dans le Hero principal (page d'accueil)
Le Hero reste clean avec juste texte + CTAs.

### 2. Mascotte = element principal, texte s'adapte
```
Layout Mascotte Gauche:
+------------------+------------------------+
|     MASCOTTE     |   Titre Section        |
|     (240x240)    |   Description...       |
|                  |   Contenu...           |
+------------------+------------------------+

Layout Mascotte Droite:
+------------------------+------------------+
|   Titre Section        |     MASCOTTE     |
|   Description...       |     (240x240)    |
|   Contenu...           |                  |
+------------------------+------------------+
```

### 3. Alternance position par page
- Pages impaires (features, docs, faq, etc.): Mascotte DROITE
- Pages paires (pricing, help, contact, etc.): Mascotte GAUCHE

### 4. Pas d'animation
- Supprimer `animate` prop ou mettre `animate={false}`
- Position statique uniquement

## Modifications a Faire sur Mascot.tsx

1. **Supprimer animations motion** (ou les desactiver par defaut)
2. **Ajouter taille uniforme** `'uniform'` = 240x240
3. **Changer default animate** de `true` a `false`
4. **Simplifier le composant** - juste Image + positionnement

## Pages existantes a verifier

Verifier que chaque page utilise la BONNE mascotte:
- `/features` -> `<Mascot type="features" />`
- `/pricing` -> `<Mascot type="pricing" />`
- `/docs` -> `<Mascot type="docs" />`
- etc.

Les mascottes NE DOIVENT PAS apparaitre dans page.tsx (accueil) sauf dans les sections specifiques APRES le Hero.
