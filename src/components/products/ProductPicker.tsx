'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import type { KeyboardEvent } from 'react'

type Product = {
 id: number
 uuid: string
 sku: string | null
 name: string
 description: string | null
 unit_price: number
 currency: string
 unit: string
 tax_rate: number
 category: string | null
 is_recurring: boolean
 is_active: boolean
}

type ProductPickerProps = {
 isOpen: boolean
 onClose: () => void
 onSelect: (product: Product) => void
 onAddEmpty: () => void
 products: Product[]
}

export function ProductPicker({
 isOpen,
 onClose,
 onSelect,
 onAddEmpty,
 products,
}: ProductPickerProps) {
 const [searchQuery, setSearchQuery] = useState('')
 const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
 const dialogRef = useRef<HTMLDivElement>(null)
 const searchInputRef = useRef<HTMLInputElement>(null)
 const previousFocusRef = useRef<HTMLElement | null>(null)

 useEffect(() => {
  if (!isOpen) return

  previousFocusRef.current = document.activeElement instanceof HTMLElement
   ? document.activeElement
   : null
  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  searchInputRef.current?.focus()

  return () => {
   document.body.style.overflow = previousOverflow
   // Only restore focus if element is still in the document
   if (previousFocusRef.current && document.body.contains(previousFocusRef.current)) {
    previousFocusRef.current.focus()
   }
   previousFocusRef.current = null
  }
 }, [isOpen])

 const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
  if (event.key === 'Escape') {
   event.preventDefault()
   event.stopPropagation()
   onClose()
   return
  }

  if (event.key !== 'Tab') return

  const focusableElements = Array.from(
   dialogRef.current?.querySelectorAll<HTMLElement>(
    'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
   ) ?? []
  ).filter((element) => element.getClientRects().length > 0)
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  if (!firstElement || !lastElement) {
   event.preventDefault()
   dialogRef.current?.focus()
   return
  }

  if (event.shiftKey && (document.activeElement === firstElement || document.activeElement === dialogRef.current)) {
   event.preventDefault()
   lastElement.focus()
  } else if (!event.shiftKey && document.activeElement === lastElement) {
   event.preventDefault()
   firstElement.focus()
  }
 }

 const categories = useMemo(() => {
  const cats = new Set<string>()
  products.forEach((p) => {
   if (p.category) cats.add(p.category)
  })
  return Array.from(cats).sort()
 }, [products])

 const filteredProducts = useMemo(() => {
  return products.filter((product) => {
   if (!product.is_active) return false

   const matchesSearch = searchQuery === '' ||
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchQuery.toLowerCase())

   const matchesCategory = !selectedCategory || product.category === selectedCategory

   return matchesSearch && matchesCategory
  })
 }, [products, searchQuery, selectedCategory])

 const formatCurrency = (value: number, currency: string) => {
  // Validate currency code (must be 3 uppercase letters)
  const validCurrency = /^[A-Z]{3}$/.test(currency) ? currency : 'EUR'
  try {
   return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: validCurrency,
    minimumFractionDigits: 2,
   }).format(value)
  } catch {
   // Fallback if currency is still invalid
   return `${value.toFixed(2)} EUR`
  }
 }

 if (!isOpen) return null

 return (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
   {/* Backdrop */}
   <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

   {/* Modal */}
   <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="product-picker-title"
    ref={dialogRef}
    tabIndex={-1}
    onKeyDown={handleDialogKeyDown}
    className="relative bg-background dark:bg-[#161B22] rounded-[14px] shadow-lg max-w-2xl w-full max-h-[80vh] flex flex-col"
    onClick={(e) => e.stopPropagation()}
   >
    {/* Header */}
    <div className="flex items-center justify-between p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
     <h2 id="product-picker-title" className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Ajouter un produit</h2>
     <button
      type="button"
      onClick={onClose}
      className="w-8 h-8 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] flex items-center justify-center transition-all duration-200 active:scale-95"
      aria-label="Fermer"
     >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="text-[#4E525A] dark:text-[#8B949E]">
       <line x1="18" y1="6" x2="6" y2="18" />
       <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
     </button>
    </div>

    {/* Search & Filters */}
    <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D] space-y-3">
     <div className="relative">
      <svg
       className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9BA0A6] dark:text-[#8B949E]"
       width="16"
       height="16"
       viewBox="0 0 24 24"
       fill="none"
       stroke="currentColor"
       strokeWidth="2"
       aria-hidden="true">
       <circle cx="11" cy="11" r="8" />
       <path d="M21 21l-4.35-4.35" />
      </svg>
      <input
       ref={searchInputRef}
       type="text"
       aria-label="Rechercher un produit"
       placeholder="Rechercher un produit..."
       value={searchQuery}
       onChange={(e) => setSearchQuery(e.target.value)}
       className="w-full pl-10 pr-4 py-2.5 bg-[#F5F7F9] dark:bg-[#21262D] border border-transparent rounded-[10px] text-sm text-foreground focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#9F7AEA] focus:bg-white dark:focus:bg-[#161B22] transition-colors"
      />
     </div>

     {categories.length > 0 && (
      <div role="group" aria-label="Filtrer par catégorie" className="flex gap-2 flex-wrap">
       <button
        type="button"
        onClick={() => setSelectedCategory(null)}
        aria-pressed={!selectedCategory}
        className={`px-3 py-1.5 rounded-[10px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
         !selectedCategory
          ? 'bg-[#17191F] dark:bg-white text-white dark:text-[#17191F]'
          : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
        }`}
       >
        Tous
       </button>
       {categories.map((cat) => (
        <button
         type="button"
         key={cat}
         onClick={() => setSelectedCategory(cat)}
         aria-pressed={selectedCategory === cat}
         className={`px-3 py-1.5 rounded-[10px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
          selectedCategory === cat
           ? 'bg-[#17191F] dark:bg-white text-white dark:text-[#17191F]'
           : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
         }`}
        >
         {cat}
        </button>
       ))}
      </div>
     )}
    </div>

    {/* Products list */}
    <div className="flex-1 overflow-y-auto p-4">
     {filteredProducts.length === 0 ? (
      <div className="text-center py-12">
       <div className="w-16 h-16 mx-auto mb-4 rounded-[14px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="text-[#9BA0A6] dark:text-[#8B949E]">
         <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        </svg>
       </div>
       <p role="status" aria-live="polite" className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
        {searchQuery || selectedCategory
         ? 'Aucun produit ne correspond à votre recherche'
         : 'Aucun produit dans le catalogue'}
       </p>
      </div>
     ) : (
      <div className="grid gap-3">
       {filteredProducts.map((product) => (
        <button
         type="button"
         key={product.id}
         onClick={() => onSelect(product)}
         className="w-full text-left p-4 bg-white dark:bg-[#21262D] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:border-[#7C3AED]/50 dark:hover:border-[#9F7AEA]/50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] transition-all group"
        >
         <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
           <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] group-hover:text-[#7C3AED] dark:group-hover:text-[#9F7AEA]">{product.name}</span>
            {product.is_recurring && (
             <span className="text-xs px-1.5 py-0.5 rounded bg-[#7C3AED]/10 text-[#7C3AED] dark:text-[#9F7AEA] font-medium">
              Récurrent
             </span>
            )}
           </div>
           {product.description && (
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] line-clamp-1">{product.description}</p>
           )}
           <div className="flex items-center gap-3 mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
            {product.sku && <span>REF: {product.sku}</span>}
            {product.category && <span>{product.category}</span>}
            <span>TVA {product.tax_rate}%</span>
           </div>
          </div>
          <div className="text-right flex-shrink-0">
           <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {formatCurrency(product.unit_price, product.currency)}
           </p>
           <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">/ {product.unit}</p>
          </div>
         </div>
        </button>
       ))}
      </div>
     )}
    </div>

    {/* Footer */}
    <div className="p-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
     <button
      type="button"
      onClick={onAddEmpty}
      className="w-full px-4 py-2.5 border border-dashed border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] rounded-[10px] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] hover:border-[#7C3AED]/50 dark:hover:border-[#9F7AEA]/50 transition-colors flex items-center justify-center gap-2"
     >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
       <line x1="12" y1="5" x2="12" y2="19" />
       <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      Ajouter une ligne personnalisée
     </button>
    </div>
   </div>
  </div>
 )
}
