# Reference Glass iOS - Codes Fournis par User

> Fichier de reference pour l'implementation du glass effect iOS.
> Ces codes ont ete fournis par l'utilisateur le 2026-12-07.

## 1. Glass Sidebar UI (HTML/CSS Pur)

### Variables CSS
```css
:root {
  color-scheme: dark;
  --lime: #C6FE3E;
  --ink: #fff;
  --mute: rgba(255,255,255,.62);
  --glass: rgba(255,255,255,.08);
  --line: rgba(255,255,255,.22);
  --spring: cubic-bezier(.34,1.56,.64,1);
  --smooth: cubic-bezier(.65,0,.35,1);
}
```

### Classe Glass Complete
```css
.glass {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    160deg,
    rgba(255,255,255,.16),
    rgba(255,255,255,.04) 40%,
    rgba(255,255,255,.07)
  );
  backdrop-filter: blur(24px) saturate(1.3);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  box-shadow: 
    0 30px 70px rgba(0,0,0,.45),
    inset 0 1px 0 rgba(255,255,255,.35),
    inset 0 0 0 1px rgba(255,255,255,.14);
  overflow: hidden;
}

/* Film grain overlay */
.glass::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: .18;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,...");
}
```

### Hover Pill Animation (CSS)
```css
.hl {
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 52px;
  border-radius: 26px;
  background: rgba(255,255,255,.1);
  opacity: 0;
  pointer-events: none;
  transition: transform .5s var(--spring), opacity .25s;
}

.item:hover .lab { transform: translateX(5px); }

@keyframes pop {
  0%   { transform: scale(1) }
  35%  { transform: scale(1.28) }
  60%  { transform: scale(.92) }
  80%  { transform: scale(1.06) }
  100% { transform: scale(1) }
}
```

---

## 2. GlassNavbar (React/Framer Motion)

```tsx
const glassStyle = {
  background: 'rgba(255, 255, 255, 0.08)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
}

const glassBlur = {
  backdropFilter: 'blur(24px) saturate(1.8)',
  WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
}

// Active item avec layoutId
{active === i && (
  <motion.div
    layoutId="glass-nav-active"
    className="absolute inset-0 rounded-full"
    style={{ 
      background: 'rgba(255,255,255,0.12)', 
      border: '1px solid rgba(255,255,255,0.1)' 
    }}
    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
  />
)}
```

---

## 3. GlassUserMenu (React/Framer Motion)

### Hover Animation Item
```tsx
<motion.button
  animate={{
    x: hovered ? 3 : 0,
    scale: hovered ? 1.08 : 1,
  }}
  whileTap={{ scale: 0.90 }}
  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
  style={{ transformOrigin: 'left center' }}
>
```

### Dropdown Animation
```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.95, y: -8, filter: 'blur(4px)' }}
  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
  exit={{ opacity: 0, scale: 0.95, y: -8, filter: 'blur(4px)' }}
  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
>
```

### Active Glow Effect
```tsx
const ACTIVE_GLOW = '0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1.5px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.08)'
```

---

## 4. slidePill (GSAP) - A ADAPTER

```typescript
export function slidePill(pill: HTMLElement, target: HTMLElement) {
  const box = pill.parentElement!;
  const W = box.offsetWidth, H = box.offsetHeight;
  const to: Edges = { 
    l: target.offsetLeft, 
    t: target.offsetTop,
    r: W - (target.offsetLeft + target.offsetWidth),
    b: H - (target.offsetTop + target.offsetHeight) 
  };
  
  const fwd = to.t > prev.t;
  const [lead, trail] = fwd ? ['b', 't'] : ['t', 'b'];
  const paint = () => gsap.set(pill, { clipPath: clip(st) });
  
  gsap.to(st, { [lead]: to[lead], duration: 0.36, ease: 'power3.out', onUpdate: paint });
  gsap.to(st, { [trail]: to[trail], duration: 0.55, ease: 'power3.inOut', onUpdate: paint });
}
```

**NOTE:** Remplacer par Framer Motion layoutId pour ProspectHub (pas de GSAP).

---

## 5. Adaptation ProspectHub

### Brand Colors
- Primary: #7C3AED
- Primary Hover: #6D28D9
- Success: #147A3A
- Error: #B42318

### Classe Finale .glass-ios
```css
.glass-ios {
  background: linear-gradient(160deg, rgba(255,255,255,.16), rgba(255,255,255,.04) 40%, rgba(255,255,255,.07));
  backdrop-filter: blur(24px) saturate(180%) brightness(110%);
  -webkit-backdrop-filter: blur(24px) saturate(180%) brightness(110%);
  box-shadow: 0 8px 32px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.35), inset 0 0 0 1px rgba(255,255,255,.14);
  border: 1px solid rgba(255,255,255,.12);
}

.dark .glass-ios {
  background: linear-gradient(160deg, rgba(13,17,23,.72), rgba(13,17,23,.55) 40%, rgba(13,17,23,.65));
  border-color: rgba(255,255,255,.08);
}

@media (prefers-reduced-motion: reduce) {
  .glass-ios { backdrop-filter: none; background: var(--background); }
}
```

### Motion Timing
- SaaS: 180ms
- Springs: stiffness 300-400, damping 25-30
- prefers-reduced-motion: OBLIGATOIRE
