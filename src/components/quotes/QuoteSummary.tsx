'use client'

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
  <div className="bg-[#F5F7F9] dark:bg-[#21262D] rounded-[14px] p-5">
   <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Récapitulatif</h3>

   <div className="space-y-3">
    {/* Subtotal */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Sous-total HT</span>
     <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{formatCurrency(subtotal)} {currency}</span>
    </div>

    {/* Discount */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Remise globale</span>
     {editable ? (
      <div className="flex items-center gap-2">
       <input
        type="number"
        value={discountValue}
        onChange={(e) => onDiscountValueChange?.(parseFloat(e.target.value) || 0)}
        min="0"
        step="0.01"
        className="w-20 px-2 py-1.5 bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-right text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:border-[#17191F] dark:focus:border-[#58A6FF] transition-colors"
       />
       <select
        value={discountType}
        onChange={(e) => onDiscountTypeChange?.(e.target.value as 'percentage' | 'fixed')}
        className="w-16 px-2 py-1.5 bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:border-[#17191F] dark:focus:border-[#58A6FF] transition-colors"
       >
        <option value="percentage">%</option>
        <option value="fixed">{currency}</option>
       </select>
      </div>
     ) : (
      <span className="text-sm text-[#B42318] dark:text-[#F87171]">
       -{formatCurrency(discountAmount)} {currency}
      </span>
     )}
    </div>

    {/* Show discount amount when editable */}
    {editable && discountAmount > 0 && (
     <div className="flex items-center justify-between pl-4">
      <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Montant remise</span>
      <span className="text-xs text-[#B42318] dark:text-[#F87171]">-{formatCurrency(discountAmount)} {currency}</span>
     </div>
    )}

    {/* Tax */}
    <div className="flex items-center justify-between">
     <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">TVA</span>
     <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{formatCurrency(taxAmount)} {currency}</span>
    </div>

    {/* Divider */}
    <div className="border-t border-[#E2E4E6] dark:border-[#30363D] my-3"></div>

    {/* Total */}
    <div className="flex items-center justify-between">
     <span className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Total TTC</span>
     <span className="text-xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{formatCurrency(total)} {currency}</span>
    </div>
   </div>
  </div>
 )
}
