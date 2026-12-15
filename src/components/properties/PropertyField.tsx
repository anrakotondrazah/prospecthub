'use client'

import { useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { IOSDatePicker } from '@/components/ui/ios-date-picker'
import { ModernStepper } from '@/components/ui/modern-stepper'
import { ModernSelect } from '@/components/ui/modern-select'
import { AnimatedCheckbox } from '@/components/ui/buttons'

export type PropertyType = 'text' | 'number' | 'date' | 'select' | 'multiselect' | 'checkbox' | 'url' | 'email' | 'phone'

export type PropertyOption = {
 value: string
 label: string
}

export type CustomProperty = {
 id: number
 uuid: string
 entity_type: string
 field_name: string
 field_label: string
 field_type: PropertyType
 options?: PropertyOption[]
 default_value?: string
 is_required: boolean
 display_order: number
}

export type PropertyValue = {
 value_text?: string | null
 value_number?: number | null
 value_date?: string | null
 value_boolean?: boolean | null
 value_json?: unknown | null
}

interface PropertyFieldProps {
 property: CustomProperty
 value: PropertyValue
 onChange: (value: PropertyValue) => void
 disabled?: boolean
 error?: string
}

export function PropertyField({
 property,
 value,
 onChange,
 disabled = false,
 error,
}: PropertyFieldProps) {
 const [isSelectOpen, setIsSelectOpen] = useState(false)

 const getCurrentValue = () => {
  switch (property.field_type) {
   case 'checkbox':
    return value.value_boolean ?? false
   case 'number':
    return value.value_number ?? ''
   case 'date':
    return value.value_date ?? ''
   case 'multiselect':
    return value.value_json ?? []
   default:
    return value.value_text ?? ''
  }
 }

 const handleChange = (newValue: unknown) => {
  switch (property.field_type) {
   case 'checkbox':
    onChange({ value_boolean: newValue as boolean })
    break
   case 'number':
    onChange({ value_number: newValue === '' ? null : Number(newValue) })
    break
   case 'date':
    onChange({ value_date: newValue as string || null })
    break
   case 'multiselect':
    onChange({ value_json: newValue })
    break
   default:
    onChange({ value_text: newValue as string || null })
  }
 }

 const toggleMultiselectOption = (optionValue: string) => {
  const currentValues = (value.value_json as string[]) || []
  const newValues = currentValues.includes(optionValue)
   ? currentValues.filter(v => v !== optionValue)
   : [...currentValues, optionValue]
  handleChange(newValues)
 }

 const renderField = () => {
  const baseInputClasses = `
   w-full px-3 py-2 bg-white dark:bg-[#0D1117] border rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3]
   focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10
   transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
   ${error ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/10' : 'border-black/[0.08] dark:border-[#30363D] hover:border-black/[0.12] dark:hover:border-[#484F58]'}
  `

  switch (property.field_type) {
   case 'checkbox':
    return (
     <div className={disabled ? 'opacity-50 pointer-events-none' : ''}>
      <AnimatedCheckbox
       checked={getCurrentValue() as boolean}
       onChange={(v) => handleChange(v)}
       label={property.field_label}
       aria-label={property.field_label}
       id={`checkbox-${property.uuid}`}
      />
     </div>
    )

   case 'select':
    return (
     <ModernSelect
      value={getCurrentValue() as string || ''}
      onChange={(v) => handleChange(v)}
      options={(property.options || []).map(o => ({ value: o.value, label: o.label }))}
      placeholder="Selectionner..."
      disabled={disabled}
     />
    )

   case 'multiselect':
    const selectedValues = (getCurrentValue() as string[]) || []
    return (
     <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5 min-h-[38px] p-2 bg-white/80 dark:bg-[#0D1117]/80 border border-black/[0.08] dark:border-[#30363D] rounded-[14px]">
       {selectedValues.length > 0 ? (
        selectedValues.map((val) => {
         const option = property.options?.find(o => o.value === val)
         return (
          <span
           key={val}
           className="inline-flex items-center gap-1 px-2 py-1 bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-medium rounded"
          >
           {option?.label || val}
           {!disabled && (
            <button
             type="button"
             onClick={() => toggleMultiselectOption(val)}
             className="hover:bg-[#7C3AED]/20 rounded"
            >
             <X className="w-3 h-3" />
            </button>
           )}
          </span>
         )
        })
       ) : (
        <span className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">Aucune selection</span>
       )}
      </div>
      <div className="grid grid-cols-2 gap-1">
       {property.options?.map((option) => (
        <div
         key={option.value}
         className={`px-2 py-1.5 rounded cursor-pointer transition-colors ${
          selectedValues.includes(option.value)
           ? 'bg-[#7C3AED]/10'
           : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117]'
         } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
         <AnimatedCheckbox
          checked={selectedValues.includes(option.value)}
          onChange={() => !disabled && toggleMultiselectOption(option.value)}
          label={option.label}
          aria-label={option.label}
          id={`checkbox-${property.uuid}-${option.value}`}
         />
        </div>
       ))}
      </div>
     </div>
    )

   case 'number':
    return (
     <ModernStepper
      value={typeof getCurrentValue() === 'number' ? getCurrentValue() as number : parseFloat(String(getCurrentValue())) || 0}
      onChange={(v) => handleChange(v)}
      min={-Infinity}
      disabled={disabled}
      ariaLabel={property.field_label || 'Valeur numerique'}
     />
    )

   case 'date':
    return (
     <IOSDatePicker
      value={getCurrentValue() as string}
      onChange={handleChange}
      disabled={disabled}
     />
    )

   case 'url':
    return (
     <input
      type="url"
      value={getCurrentValue() as string}
      onChange={(e) => handleChange(e.target.value)}
      disabled={disabled}
      placeholder="https://..."
      className={baseInputClasses}
     />
    )

   case 'email':
    return (
     <input
      type="email"
      value={getCurrentValue() as string}
      onChange={(e) => handleChange(e.target.value)}
      disabled={disabled}
      placeholder="email@exemple.com"
      className={baseInputClasses}
     />
    )

   case 'phone':
    return (
     <input
      type="tel"
      value={getCurrentValue() as string}
      onChange={(e) => handleChange(e.target.value)}
      disabled={disabled}
      placeholder="+33 1 23 45 67 89"
      className={baseInputClasses}
     />
    )

   default: // text
    return (
     <input
      type="text"
      value={getCurrentValue() as string}
      onChange={(e) => handleChange(e.target.value)}
      disabled={disabled}
      placeholder={property.default_value || 'Entrez une valeur...'}
      className={baseInputClasses}
     />
    )
  }
 }

 // For checkbox, the label is part of the field
 if (property.field_type === 'checkbox') {
  return (
   <div>
    {renderField()}
    {error && <p className="text-xs text-[#B42318] mt-1">{error}</p>}
   </div>
  )
 }

 return (
  <div>
   <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
    {property.field_label}
    {property.is_required && <span className="text-[#B42318] ml-1">*</span>}
   </label>
   {renderField()}
   {error && <p className="text-xs text-[#B42318] mt-1">{error}</p>}
  </div>
 )
}
