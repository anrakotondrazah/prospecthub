'use client'

import { useState, useMemo } from 'react'
import { Monitor, Smartphone } from 'lucide-react'

type ViewMode = 'desktop' | 'mobile'

interface CampaignPreviewProps {
  htmlContent: string
  subject?: string
  previewText?: string
  className?: string
}

const EMAIL_WRAPPER_STYLES = `
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: #f5f5f5;
  }
  .email-container {
    max-width: 100%;
    margin: 0 auto;
    background-color: #ffffff;
  }
`

export function CampaignPreview({
  htmlContent,
  subject,
  previewText,
  className = '',
}: CampaignPreviewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('desktop')

  const iframeWidth = viewMode === 'desktop' ? 600 : 320

  const wrappedHtml = useMemo(() => {
    return `
      <!DOCTYPE html>
      <html lang="fr">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>${EMAIL_WRAPPER_STYLES}</style>
        </head>
        <body>
          <div class="email-container">
            ${htmlContent}
          </div>
        </body>
      </html>
    `
  }, [htmlContent])

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] border-b border-[#E2E4E6] dark:border-[#30363D] rounded-t-[14px]">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
            Apercu
          </span>
          {subject && (
            <span className="text-xs text-[#4E525A] dark:text-[#8B949E] truncate max-w-[200px]">
              - {subject}
            </span>
          )}
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D]">
          <button
            onClick={() => setViewMode('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all ${
              viewMode === 'desktop'
                ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
            }`}
            aria-label="Vue bureau"
            aria-pressed={viewMode === 'desktop'}
          >
            <Monitor className="w-3.5 h-3.5" />
            Bureau
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all ${
              viewMode === 'mobile'
                ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
            }`}
            aria-label="Vue mobile"
            aria-pressed={viewMode === 'mobile'}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile
          </button>
        </div>
      </div>

      {/* Email Client Simulation */}
      <div className="flex-1 bg-[#E5E7EB] dark:bg-[#21262D] p-6 rounded-b-[14px] overflow-auto">
        <div className="flex justify-center">
          {/* Email Client Frame */}
          <div
            className="bg-white dark:bg-[#161B22] rounded-[10px] shadow-lg overflow-hidden transition-all duration-300"
            style={{ width: iframeWidth, maxWidth: '100%' }}
          >
            {/* Email Client Header */}
            <div className="bg-[#F5F7F9] dark:bg-[#0D1117] border-b border-[#E2E4E6] dark:border-[#30363D] p-3">
              {/* Window Controls */}
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>

              {/* Email Meta */}
              <div className="space-y-1">
                {subject && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] w-12">Objet:</span>
                    <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                      {subject}
                    </span>
                  </div>
                )}
                {previewText && (
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] w-12">Apercu:</span>
                    <span className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-1">
                      {previewText}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Email Content */}
            <iframe
              srcDoc={wrappedHtml}
              title="Apercu de l'email"
              className="w-full border-0"
              style={{
                height: '500px',
                backgroundColor: '#ffffff',
              }}
              sandbox="allow-same-origin"
            />
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
        <span>Largeur: {iframeWidth}px</span>
        <span className="w-1 h-1 rounded-full bg-current" />
        <span>Mode: {viewMode === 'desktop' ? 'Bureau' : 'Mobile'}</span>
      </div>
    </div>
  )
}
