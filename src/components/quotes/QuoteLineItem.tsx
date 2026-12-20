'use client'

import { useState, useId } from 'react'
import { ModernStepper } from '@/components/ui/modern-stepper'
import { ModernSelect } from '@/components/ui/modern-select'

export type QuoteLine = {
 id?: number
 uuid?: string
 product_id: number | null
 name: string
 description: string | null
 sku: string | null
 quantity: number
 unit: string
 unit_price: number
 discount_type: 'percentage' | 'fixed'
 discount_value: number
 discount_amount: number
 tax_rate: number
 tax_amount: number
 subtotal: number
 total: number
 display_order: number
}

interface QuoteLineItemProps {
 line: QuoteLine
 index: number
 onUpdate: (index: number, line: QuoteLine) => void
 onRemove: (index: number) => void
 onMoveUp?: (index: number) => void
 onMoveDown?: (index: number) => void
 isFirst: boolean
 isLast: boolean
 disabled?: boolean
}

export function QuoteLineItem({
 line,
 index,
 onUpdate,
 onRemove,
 onMoveUp,
 onMoveDown,
 isFirst,
 isLast,
 disabled = false,
}: QuoteLineItemProps) {
 const [isExpanded, setIsExpanded] = useState(false)
 const lineId = useId()

 const calculateLine = (updates: Partial<QuoteLine>): QuoteLine => {
  const updated = { ...line, ...updates }

  // Calculate discount amount
  const baseAmount = updated.quantity * updated.unit_price
  if (updated.discount_type === 'percentage') {
   updated.discount_amount = Math.round(baseAmount * (updated.discount_value / 100) * 100) / 100
  } else {
   updated.discount_amount = updated.discount_value
  }

  // Calculate subtotal
  updated.subtotal = Math.round((baseAmount - updated.discount_amount) * 100) / 100

  // Calculate tax
  updated.tax_amount = Math.round(updated.subtotal * (updated.tax_rate / 100) * 100) / 100

  // Calculate total
  updated.total = Math.round((updated.subtotal + updated.tax_amount) * 100) / 100

  return updated
 }

 const handleChange = (field: keyof QuoteLine, value: string | number) => {
  const updated = calculateLine({ [field]: value })
  onUpdate(index, updated)
 }

 const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('fr-FR', {
   minimumFractionDigits: 2,
   maximumFractionDigits: 2,
  }).format(value)
 }

 return (
  <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4 hover:border-[#17191F]/20 dark:hover:border-[#9F7AEA]/30 transition-colors">
   {/* Main row */}
   <div className="flex items-start gap-4">
    {/* Drag handle & order */}
    <div className="flex flex-col items-center gap-1 pt-2">
     <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E] font-medium">{index + 1}</span>
     <div className="flex flex-col gap-0.5">
      <button
       type="button"
       onClick={() => onMoveUp?.(index)}
       disabled={disabled || isFirst}
       aria-label={`Déplacer la ligne ${index + 1} vers le haut`}
       className="w-8 h-8 rounded flex items-center justify-center text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
       <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polyline points="18 15 12 9 6 15" />
       </svg>
      </button>
      <button
       type="button"
       onClick={() => onMoveDown?.(index)}
       disabled={disabled || isLast}
       aria-label={`Déplacer la ligne ${index + 1} vers le bas`}
       className="w-8 h-8 rounded flex items-center justify-center text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
       <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polyline points="6 9 12 15 18 9" />
       </svg>
      </button>
     </div>
    </div>

    {/* Product info */}
    <div className="flex-1 min-w-[200px]">
     <input
      type="text"
      value={line.name}
      onChange={(e) => handleChange('name', e.target.value)}
      aria-label={`Nom du produit — ligne ${index + 1}`}
      placeholder="Nom du produit"
      disabled={disabled}
      className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#21262D] border border-transparent rounded-[10px] text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] dark:placeholder:text-[#8B949E] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#9F7AEA] focus:bg-white dark:focus:bg-[#161B22] transition-colors disabled:opacity-50"
     />
     {isExpanded && (
      <textarea
       value={line.description || ''}
       onChange={(e) => handleChange('description', e.target.value)}
       aria-label={`Description du produit — ligne ${index + 1}`}
       placeholder="Description (optionnel)"
       disabled={disabled}
       rows={2}
       className="w-full mt-2 px-3 py-2 bg-[#F5F7F9] dark:bg-[#21262D] border border-transparent rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] dark:placeholder:text-[#8B949E] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#9F7AEA] focus:bg-white dark:focus:bg-[#161B22] transition-colors resize-none disabled:opacity-50"
      />
     )}
    </div>

    {/* Quantity */}
    <div className="w-24">
     <label className="block text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase mb-1">Qté</label>
     <ModernStepper
      value={line.quantity}
      onChange={(val) => handleChange('quantity', val)}
      min={0}
      step={0.1}
      disabled={disabled}
      ariaLabel={`Quantité — ligne ${index + 1}`}
     />
    </div>

    {/* Unit price */}
    <div className="w-36">
     <label className="block text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase mb-1">Prix HT</label>
     <ModernStepper
      value={line.unit_price}
      onChange={(val) => handleChange('unit_price', val)}
      min={0}
      step={0.01}
      currency
      showQuickPills={false}
      disabled={disabled}
      ariaLabel={`Prix unitaire — ligne ${index + 1}`}
     />
    </div>

    {/* Total */}
    <div className="w-28 text-right pt-5">
     <p className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{formatCurrency(line.subtotal)} EUR</p>
     {line.tax_amount > 0 && (
      <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">+{formatCurrency(line.tax_amount)} TVA</p>
     )}
    </div>

    {/* Actions */}
    <div className="flex items-center gap-1 pt-5">
     <button
      type="button"
      onClick={() => setIsExpanded(!isExpanded)}
      aria-label={isExpanded ? `Réduire la ligne ${index + 1}` : `Développer la ligne ${index + 1}`}
      aria-expanded={isExpanded}
      aria-controls={`${lineId}-details`}
      className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] transition-colors"
      title={isExpanded ? 'Réduire' : 'Étendre'}
     >
      <svg
       width="16"
       height="16"
       viewBox="0 0 24 24"
       fill="none"
       stroke="currentColor"
       strokeWidth="2"
       className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
       aria-hidden="true">
       <polyline points="6 9 12 15 18 9" />
      </svg>
     </button>
     <button
      type="button"
      onClick={() => onRemove(index)}
      disabled={disabled}
      aria-label={`Supprimer la ligne ${index + 1}${line.name ? ` : ${line.name}` : ''}`}
      className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[#B42318] dark:text-[#F87171] hover:bg-[#FDE8E5] dark:hover:bg-[#B42318]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      title="Supprimer"
     >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
       <polyline points="3 6 5 6 21 6" />
       <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
      </svg>
     </button>
    </div>
   </div>

   {/* Expanded details */}
   <div
    id={`${lineId}-details`}
    hidden={!isExpanded}
    className={isExpanded ? 'mt-4 pt-4 border-t border-[#EFF1F3] dark:border-[#30363D] grid grid-cols-4 gap-4' : 'hidden'}
   >
     <div className="min-w-0">
      <label htmlFor={`${lineId}-sku`} className="block text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase mb-1">Référence/SKU</label>
      <input
       id={`${lineId}-sku`}
       type="text"
       value={line.sku || ''}
       onChange={(e) => handleChange('sku', e.target.value)}
       placeholder="REF-001"
       disabled={disabled}
       className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#21262D] border border-transparent rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#9F7AEA] focus:bg-white dark:focus:bg-[#161B22] transition-colors disabled:opacity-50"
      />
     </div>
     <div className="relative z-30 min-w-0">
      <ModernSelect
       value={line.unit}
       onChange={(val) => handleChange('unit', val)}
       options={[
        { value: 'unit', label: 'Unité' },
        { value: 'hour', label: 'Heure' },
        { value: 'day', label: 'Jour' },
        { value: 'month', label: 'Mois' },
        { value: 'year', label: 'Année' },
        { value: 'kg', label: 'Kg' },
        { value: 'm2', label: 'm²' },
       ]}
       label="Unité"
       disabled={disabled}
      />
     </div>
     <div className="min-w-0">
      <label className="block text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase mb-1">Remise</label>
      <div className="flex gap-2 items-start">
       <div className="flex-1 min-w-0 flex-shrink">
        <ModernStepper
         value={line.discount_value}
         onChange={(val) => handleChange('discount_value', val)}
         min={0}
         step={line.discount_type === 'percentage' ? 1 : 0.01}
         max={line.discount_type === 'percentage' ? 100 : undefined}
         disabled={disabled}
         ariaLabel={`Valeur de remise — ligne ${index + 1}`}
        />
       </div>
       <div className="w-20 flex-shrink-0 relative z-20">
        <ModernSelect
         value={line.discount_type}
         onChange={(val) => handleChange('discount_type', val)}
         options={[
          { value: 'percentage', label: '%' },
          { value: 'fixed', label: 'EUR' },
         ]}
         disabled={disabled}
         ariaLabel={`Type de remise — ligne ${index + 1}`}
        />
       </div>
      </div>
     </div>
     <div className="relative z-40 min-w-0">
      <ModernSelect
       value={line.tax_rate.toString()}
       onChange={(val) => handleChange('tax_rate', parseFloat(val))}
       options={[
        { value: '0', label: '0%' },
        { value: '5.5', label: '5.5%' },
        { value: '10', label: '10%' },
        { value: '20', label: '20%' },
       ]}
       label="TVA (%)"
       disabled={disabled}
      />
     </div>
   </div>
  </div>
 )
}
