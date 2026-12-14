'use client'

import { useCallback, useState } from 'react'
import { DownloadButton } from '@/components/ui/buttons'
import { useToast } from '@/components/ui/Toast'

interface ReportDownloadButtonProps {
 disabled?: boolean
}

export function ReportDownloadButton({ disabled = false }: ReportDownloadButtonProps) {
 const { showToast } = useToast()
 const [isExporting, setIsExporting] = useState(false)

 const handleDownload = useCallback(() => {
  if (isExporting) return

  setIsExporting(true)
  showToast('Export des rapports bientôt disponible', 'info', 3000)

  setTimeout(() => {
   setIsExporting(false)
  }, 1000)
 }, [isExporting, showToast])

 return (
  <DownloadButton
   onClick={handleDownload}
   tooltip="Exporter PDF"
   disabled={disabled || isExporting}
  />
 )
}
