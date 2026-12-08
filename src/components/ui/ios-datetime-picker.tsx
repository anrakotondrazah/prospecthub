'use client'

import { useState, useEffect } from 'react'
import { IOSDatePicker } from './ios-date-picker'
import { IOSTimePicker } from './ios-time-picker'
import { format, parse, isValid } from 'date-fns'

interface IOSDateTimePickerProps {
 value: string
 onChange: (value: string) => void
 disabled?: boolean
 className?: string
 label?: string
 placeholder?: string
 minDate?: Date
 maxDate?: Date
}

export function IOSDateTimePicker({
 value,
 onChange,
 disabled = false,
 className = '',
 label,
 placeholder = 'Selectionner date et heure',
 minDate,
 maxDate,
}: IOSDateTimePickerProps) {
 const [dateValue, setDateValue] = useState('')
 const [timeValue, setTimeValue] = useState('09:00')

 useEffect(() => {
  if (value) {
   try {
    const date = new Date(value)
    if (isValid(date)) {
     setDateValue(format(date, 'yyyy-MM-dd'))
     setTimeValue(format(date, 'HH:mm'))
    }
   } catch {
    // Invalid date, ignore
   }
  } else {
   setDateValue('')
   setTimeValue('09:00')
  }
 }, [value])

 const handleDateChange = (newDate: string) => {
  setDateValue(newDate)
  if (newDate) {
   const dateTimeString = `${newDate}T${timeValue}:00.000Z`
   try {
    const dateObj = parse(dateTimeString, "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", new Date())
    if (isValid(dateObj)) {
     onChange(dateObj.toISOString())
    }
   } catch {
    // Invalid combination, ignore
   }
  } else {
   onChange('')
  }
 }

 const handleTimeChange = (newTime: string) => {
  setTimeValue(newTime)
  if (dateValue) {
   const dateTimeString = `${dateValue}T${newTime}:00.000Z`
   try {
    const dateObj = parse(dateTimeString, "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", new Date())
    if (isValid(dateObj)) {
     onChange(dateObj.toISOString())
    }
   } catch {
    // Invalid combination, ignore
   }
  }
 }

 return (
  <div className={className}>
   {label && (
    <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
     {label}
    </label>
   )}
   <div className="grid grid-cols-2 gap-3">
    <IOSDatePicker
     value={dateValue}
     onChange={handleDateChange}
     disabled={disabled}
     placeholder="Date"
     minDate={minDate}
     maxDate={maxDate}
    />
    <IOSTimePicker
     value={timeValue}
     onChange={handleTimeChange}
     disabled={disabled}
     placeholder="Heure"
    />
   </div>
  </div>
 )
}
