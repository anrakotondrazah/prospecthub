'use client'

import { ModernStepper } from '@/components/ui/modern-stepper'
import { ModernSelect } from '@/components/ui/modern-select'

interface QuoteSummaryProps {
 subtotal: number
 discountType: 'percentage' | 'fixed'
 discountValue: number
 discountAmount: number
 taxAmount: number
 total: number
 currency?: string
 onDiscountTypeChange?: (type: 'percentage' | 'fixed') => void
 onDiscountValueChange?: (value: number) => void
 editable?: boolean
}

export function QuoteSummary({
 subtotal,
 discountType,
 discountValue,
 discountAmount,
 taxAmount,
 total,
 currency = 'EUR',
 onDiscountTypeChange,
 onDiscountValueChange,
 editable = true,
}: QuoteSummaryProps) {
 const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('fr-FR', {
   minimumFractionDigits: 2,
   maximumFractionDigits: 2,
  }).format(value)
 }

 return (
  <div className="bg-[#F5F7F9] rounded-[14px] p-5">
   <h3 className="text-sm font-semibold text-[#0D0F14] mb-4">Recapitulatif</h3>

   <div className="space-y-3">
    {/* Subtotal */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A]">Sous-total HT</span>
     <span className="text-sm font-medium text-[#0D0F14]">{formatCurrency(subtotal)} {currency}</span>
    </div>

    {/* Discount */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A]">Remise globale</span>
     {editable ? (
      <div className="flex items-center gap-2">
       <div className="w-32">
        <ModernStepper
         value={discountValue}
         onChange={(v) => onDiscountValueChange?.(v)}
         min={0}
         step={1}
        />
       </div>
       <ModernSelect
        value={discountType}
        onChange={(v) => onDiscountTypeChange?.(v as 'percentage' | 'fixed')}
        options={[
         { value: 'percentage', label: '%' },
         { value: 'fixed', label: currency || 'EUR' },
        ]}
        ariaLabel="Type de remise"
       />
      </div>
     ) : (
      <span className="text-sm text-[#B42318]">
       -{formatCurrency(discountAmount)} {currency}
      </span>
     )}
    </div>

    {/* Show discount amount when editable */}
    {editable && discountAmount > 0 && (
     <div className="flex items-center justify-between pl-4">
      <span className="text-xs text-[#9BA0A6]">Montant remise</span>
      <span className="text-xs text-[#B42318]">-{formatCurrency(discountAmount)} {currency}</span>
     </div>
    )}

    {/* Tax */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A]">TVA</span>
     <span className="text-sm text-[#0D0F14]">{formatCurrency(taxAmount)} {currency}</span>
    </div>

    {/* Divider */}
    <div className="border-t border-[#E2E4E6] my-3"></div>

    {/* Total */}
    <div className="flex items-center justify-between">
     <span className="text-base font-semibold text-[#0D0F14]">Total TTC</span>
     <span className="text-xl font-bold text-[#0D0F14]">{formatCurrency(total)} {currency}</span>
    </div>
   </div>
  </div>
 )
}
