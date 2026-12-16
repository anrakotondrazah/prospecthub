'use client'

import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { AnimatedCheckbox } from '@/components/ui/buttons'
import { ModernSelect } from '@/components/ui/modern-select'
import { IOSDatePicker } from '@/components/ui/ios-date-picker'
import { ModernStepper } from '@/components/ui/modern-stepper'
import type { FormRow, FormField, FormSettings } from '@/types/database'

interface FormPublicClientProps {
 form: FormRow
}

export function FormPublicClient({ form }: FormPublicClientProps) {
 const [formData, setFormData] = useState<Record<string, string | string[] | number>>({})
 const [isSubmitting, setIsSubmitting] = useState(false)
 const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
 const [errorMessage, setErrorMessage] = useState<string | null>(null)

 const fields = (form.fields as unknown as FormField[]) || []
 const settings = (form.settings as unknown as FormSettings) || {}

 const handleInputChange = (name: string, value: string | string[] | number) => {
  setFormData((prev) => ({ ...prev, [name]: value }))
 }

 const handleCheckboxChange = (name: string, value: string, checked: boolean) => {
  setFormData((prev) => {
   const current = Array.isArray(prev[name]) ? prev[name] as string[] : []
   if (checked) {
    return { ...prev, [name]: [...current, value] }
   } else {
    return { ...prev, [name]: current.filter((v) => v !== value) }
   }
  })
 }

 const validateForm = (): boolean => {
  for (const field of fields) {
   if (field.required) {
    const value = formData[field.name]
    if (!value || (typeof value === 'string' && value.trim() === '')) {
     setErrorMessage(`Le champ "${field.label}" est requis`)
     return false
    }
    if (Array.isArray(value) && value.length === 0) {
     setErrorMessage(`Le champ "${field.label}" est requis`)
     return false
    }
   }

   // Email validation (same regex as API)
   if (field.type === 'email' && formData[field.name]) {
    const email = formData[field.name] as string
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
     setErrorMessage(`Le champ "${field.label}" doit etre une adresse email valide`)
     return false
    }
   }

   // URL validation
   if (field.type === 'url' && formData[field.name]) {
    const url = formData[field.name] as string
    try {
     new URL(url)
    } catch {
     setErrorMessage(`Le champ "${field.label}" doit etre une URL valide`)
     return false
    }
   }
  }

  return true
 }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setErrorMessage(null)

  if (!validateForm()) {
   return
  }

  setIsSubmitting(true)

  try {
   const response = await fetch(`/api/f/${form.slug}`, {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
    body: JSON.stringify({
     data: formData,
     source_url: window.location.href,
    }),
   })

   const result = await response.json()

   if (result.success) {
    setSubmitStatus('success')
    setFormData({})

    // Redirect if configured (validate URL first)
    if (settings.redirectUrl) {
     const redirectUrl = settings.redirectUrl as string
     const isRelative = redirectUrl.startsWith('/')
     const isHttps = redirectUrl.startsWith('https://')
     if (isRelative || isHttps) {
      setTimeout(() => {
       window.location.href = redirectUrl
      }, 2000)
     }
    }
   } else {
    setSubmitStatus('error')
    setErrorMessage(result.message || 'Une erreur est survenue lors de la soumission')
   }
  } catch {
   setSubmitStatus('error')
   setErrorMessage('Impossible de soumettre le formulaire. Veuillez reessayer.')
  } finally {
   setIsSubmitting(false)
  }
 }

 const renderField = (field: FormField) => {
  const baseInputClasses =
   'w-full px-4 py-2.5 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] transition-colors'

  const labelClasses = 'block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2'

  switch (field.type) {
   case 'textarea':
    return (
     <div key={field.name} className="mb-4">
      <label htmlFor={field.name} className={labelClasses}>
       {field.label}
       {field.required && <span className="text-[#B42318] ml-1">*</span>}
      </label>
      <textarea
       id={field.name}
       name={field.name}
       value={(formData[field.name] as string) || ''}
       onChange={(e) => handleInputChange(field.name, e.target.value)}
       placeholder={field.placeholder}
       required={field.required}
       rows={4}
       className={baseInputClasses}
      />
     </div>
    )

   case 'select':
    return (
     <div key={field.name} className="mb-4">
      <span className={labelClasses}>
       {field.label}
       {field.required && <span className="text-[#B42318] ml-1">*</span>}
      </span>
      <ModernSelect
       value={(formData[field.name] as string) || ''}
       onChange={(value) => handleInputChange(field.name, value)}
       options={[
        { value: '', label: 'Selectionnez une option' },
        ...(field.options?.map((option) => ({ value: option, label: option })) || [])
       ]}
       placeholder="Selectionnez une option"
       ariaLabel={field.label}
      />
     </div>
    )

   case 'checkbox':
    return (
     <fieldset key={field.name} className="mb-4 border-none p-0 m-0">
      <legend className={labelClasses}>
       {field.label}
       {field.required && <span className="text-[#B42318] ml-1">*</span>}
      </legend>
      <div className="space-y-2">
       {field.options?.map((option, optionIndex) => {
        // Use field index + option index for collision-free IDs
        const fieldIndex = fields.indexOf(field)
        const checkboxId = `field-${fieldIndex}-option-${optionIndex}`
        return (
         <label key={option} className="flex items-center space-x-2 cursor-pointer">
          <AnimatedCheckbox
           id={checkboxId}
           checked={
            Array.isArray(formData[field.name]) &&
            (formData[field.name] as string[]).includes(option)
           }
           onChange={(checked) => handleCheckboxChange(field.name, option, checked)}
           aria-label={option}
          />
          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{option}</span>
         </label>
        )
       })}
      </div>
     </fieldset>
    )

   case 'radio':
    return (
     <fieldset key={field.name} className="mb-4 border-none p-0 m-0">
      <legend className={labelClasses}>
       {field.label}
       {field.required && <span className="text-[#B42318] ml-1">*</span>}
      </legend>
      <div className="space-y-2">
       {field.options?.map((option, optionIndex) => {
        const fieldIndex = fields.indexOf(field)
        const radioId = `radio-${fieldIndex}-option-${optionIndex}`
        const isSelected = (formData[field.name] as string) === option
        return (
         <label
          key={option}
          htmlFor={radioId}
          className="flex items-center gap-3 cursor-pointer group"
         >
          <div className="relative flex items-center justify-center">
           <input
            type="radio"
            id={radioId}
            name={field.name}
            value={option}
            checked={isSelected}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className="sr-only peer"
           />
           <div
            className={`
             w-[18px] h-[18px] rounded-full border-2 transition-all duration-200
             ${isSelected
              ? 'border-[#7C3AED] bg-[#7C3AED]'
              : 'border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] group-hover:border-[#7C3AED]/50'
             }
             peer-focus-visible:ring-2 peer-focus-visible:ring-[#7C3AED]/30 peer-focus-visible:ring-offset-2
            `}
           >
            {isSelected && (
             <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
             </div>
            )}
           </div>
          </div>
          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{option}</span>
         </label>
        )
       })}
      </div>
     </fieldset>
    )

   case 'date':
    return (
     <div key={field.name} className="mb-4">
      <IOSDatePicker
       value={(formData[field.name] as string) || ''}
       onChange={(value) => handleInputChange(field.name, value)}
       label={`${field.label}${field.required ? ' *' : ''}`}
       placeholder={field.placeholder || 'Selectionnez une date'}
      />
     </div>
    )

   case 'number':
    return (
     <div key={field.name} className="mb-4">
      <ModernStepper
       value={typeof formData[field.name] === 'number' ? formData[field.name] as number : parseFloat((formData[field.name] as string) || '0')}
       onChange={(value) => handleInputChange(field.name, value)}
       label={`${field.label}${field.required ? ' *' : ''}`}
       ariaLabel={field.label}
       step={0.01}
      />
     </div>
    )

   default:
    return (
     <div key={field.name} className="mb-4">
      <label htmlFor={field.name} className={labelClasses}>
       {field.label}
       {field.required && <span className="text-[#B42318] ml-1">*</span>}
      </label>
      <input
       type={field.type}
       id={field.name}
       name={field.name}
       value={(formData[field.name] as string) || ''}
       onChange={(e) => handleInputChange(field.name, e.target.value)}
       placeholder={field.placeholder}
       required={field.required}
       className={baseInputClasses}
      />
     </div>
    )
  }
 }

 if (submitStatus === 'success') {
  return (
   <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center max-w-md">
     <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#D1FAE5] dark:bg-[#147A3A]/10 flex items-center justify-center">
      <CheckCircle2 className="w-8 h-8 text-[#147A3A]" />
     </div>
     <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
      {settings.successMessage || 'Formulaire soumis avec succes'}
     </h2>
     <p className="text-[#4E525A] dark:text-[#8B949E]">
      Merci pour votre soumission. Nous vous contacterons bientot.
     </p>
    </div>
   </div>
  )
 }

 return (
  <div className="w-full max-w-2xl mx-auto px-4 py-8">
   <div
    className="bg-white dark:bg-[#0D1117] rounded-[14px] shadow-lg p-8"
    style={{ backgroundColor: settings.backgroundColor || undefined }}
   >
    <div className="mb-6">
     <h1 className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
      {form.name}
     </h1>
     {form.description && (
      <p className="text-[#4E525A] dark:text-[#8B949E]">{form.description}</p>
     )}
    </div>

    <form onSubmit={handleSubmit}>
     {fields.map((field) => renderField(field))}

     {errorMessage && (
      <div className="mb-4 p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#B42318]/20 rounded-[14px]">
       <p className="text-sm text-[#B42318]">{errorMessage}</p>
      </div>
     )}

     <button
      type="submit"
      disabled={isSubmitting}
      className="w-full bg-[#0066FF] text-white font-medium py-3 px-6 rounded-[10px] hover:bg-[#0052CC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
     >
      {isSubmitting ? (
       <>
        <Loader2 className="w-5 h-5 mr-2 animate-spin" aria-hidden="true" />
        <span>Envoi en cours...</span>
       </>
      ) : (
       <span>{settings.submitButtonText || 'Envoyer'}</span>
      )}
     </button>
    </form>
   </div>

   <div className="text-center mt-6">
    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
     Powered by <span className="font-semibold">ProspectHub</span>
    </p>
   </div>
  </div>
 )
}
