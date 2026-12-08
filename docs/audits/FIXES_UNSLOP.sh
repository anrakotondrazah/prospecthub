#!/bin/bash
# Script de correction automatique des tells IA
# ProspectHub - Phase 1 (Blocants)
# A executer depuis la racine du projet

set -e

echo "🔍 Audit Anti-IA - Corrections Phase 1"
echo "======================================"
echo ""

# Backup avant modifications
BACKUP_DIR="backups/unslop-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "📦 Backup des fichiers originaux..."
cp src/app/globals.css "$BACKUP_DIR/"
echo "✓ Backup cree: $BACKUP_DIR"
echo ""

# 1. DESACTIVER GRADIENT VIOLET GLOBAL
echo "1️⃣  Desactivation gradient violet global..."
sed -i '/^body::before {$/,/^}$/c\
body::before {\
  content: none; /* Gradient violet generique desactive - voir AUDIT_UNSLOP.md */\
}' src/app/globals.css

sed -i '/^\.dark body::before {$/,/^}$/c\
.dark body::before {\
  content: none; /* Gradient violet generique desactive - voir AUDIT_UNSLOP.md */\
}' src/app/globals.css

echo "✓ Gradient global desactive dans globals.css"
echo ""

# 2. LISTER FICHIERS AVEC GRADIENTS VIOLETS
echo "2️⃣  Detection gradients violets generiques..."
VIOLET_GRADIENT_FILES=$(grep -rl "from-\[#7C3AED\] to-\[#6D28D9\]" src/ 2>/dev/null || true)

if [ -n "$VIOLET_GRADIENT_FILES" ]; then
  echo "⚠️  Fichiers avec gradient violet generique:"
  echo "$VIOLET_GRADIENT_FILES" | while read -r file; do
    echo "   - $file"
  done
  echo ""
  echo "   Action requise: Remplacer manuellement par bg-[#7C3AED] solide"
  echo "   OU creer gradient brand unique (pas violet generique)"
else
  echo "✓ Aucun gradient violet generique trouve"
fi
echo ""

# 3. LISTER FICHIERS AVEC PURPLE EXCESSIF
echo "3️⃣  Detection classes purple excessives..."
PURPLE_FILES=$(grep -rl "bg-purple-\|text-purple-" src/ 2>/dev/null | head -20 || true)

if [ -n "$PURPLE_FILES" ]; then
  echo "⚠️  Fichiers avec classes purple (20 premiers):"
  echo "$PURPLE_FILES" | while read -r file; do
    echo "   - $file"
  done
  echo ""
  echo "   Action requise: Mapper vers couleurs semantiques:"
  echo "   - Security: bg-red-50 text-red-600"
  echo "   - Data: bg-teal-50 text-teal-600"
  echo "   - Automation: bg-blue-50 text-blue-600"
else
  echo "✓ Aucune classe purple trouvee"
fi
echo ""

# 4. LISTER SHADOWS COLOREES
echo "4️⃣  Detection shadows avec glow violet..."
SHADOW_FILES=$(grep -rl "shadow-\[#7C3AED\]" src/ 2>/dev/null || true)

if [ -n "$SHADOW_FILES" ]; then
  echo "⚠️  Fichiers avec shadow glow violet:"
  echo "$SHADOW_FILES" | while read -r file; do
    echo "   - $file"
  done
  echo ""
  echo "   Action requise: Remplacer par shadow-lg neutre"
else
  echo "✓ Aucun shadow glow violet trouve"
fi
echo ""

# 5. RAPPORT FINAL
echo "======================================"
echo "✅ Phase 1 - Correction automatique terminee"
echo ""
echo "📊 Resumé:"
echo "   - Gradient global: DESACTIVE ✓"
echo "   - Gradients violets: DETECTION UNIQUEMENT (correction manuelle)"
echo "   - Classes purple: DETECTION UNIQUEMENT (correction manuelle)"
echo "   - Shadows violets: DETECTION UNIQUEMENT (correction manuelle)"
echo ""
echo "📝 Actions manuelles requises:"
echo "   1. Ouvrir chaque fichier liste ci-dessus"
echo "   2. Remplacer gradients violets par couleur solide"
echo "   3. Mapper purple vers couleurs semantiques"
echo "   4. Remplacer shadows colorees par neutres"
echo ""
echo "📄 Voir AUDIT_UNSLOP.md pour details complets"
echo "🔄 Re-executer audit apres corrections: npm run audit:unslop"
echo ""
