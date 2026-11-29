'use client'

import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { CampaignRow, CampaignInsert, CampaignUpdate } from '@/types/database'

export type CampaignWithList = CampaignRow & {
  lists: { id: number; name: string; member_count: number; type: 'static' | 'dynamic' } | null
}

interface UseCampaignsOptions {
  organizationId: number
}

interface UseCampaignsReturn {
  campaigns: CampaignWithList[]
  isLoading: boolean
  error: string | null
  fetchCampaigns: () => Promise<void>
  createCampaign: (data: CampaignInsert) => Promise<CampaignRow>
  updateCampaign: (id: number, data: CampaignUpdate) => Promise<void>
  deleteCampaign: (id: number) => Promise<void>
}

export function useCampaigns({ organizationId }: UseCampaignsOptions): UseCampaignsReturn {
  const [campaigns, setCampaigns] = useState<CampaignWithList[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchCampaigns = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const { data, error: fetchError } = await supabase
        .from('campaigns')
        .select(`*, lists(id, name, member_count, type)`)
        .eq('organization_id', organizationId)
        .neq('status', 'cancelled')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      setCampaigns(data || [])
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement des campagnes')
    } finally {
      setIsLoading(false)
    }
  }, [organizationId, supabase])

  const createCampaign = useCallback(async (data: CampaignInsert): Promise<CampaignRow> => {
    const res = await fetch('/api/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.message || 'Erreur lors de la creation de la campagne')
    }
    const result = await res.json()
    await fetchCampaigns()
    return result.data
  }, [fetchCampaigns])

  const updateCampaign = useCallback(async (id: number, data: CampaignUpdate): Promise<void> => {
    const res = await fetch(`/api/campaigns/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.message || 'Erreur lors de la mise a jour de la campagne')
    }
    await fetchCampaigns()
  }, [fetchCampaigns])

  const deleteCampaign = useCallback(async (id: number): Promise<void> => {
    const res = await fetch(`/api/campaigns/${id}`, { method: 'DELETE' })
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.message || 'Erreur lors de la suppression de la campagne')
    }
    await fetchCampaigns()
  }, [fetchCampaigns])

  return {
    campaigns,
    isLoading,
    error,
    fetchCampaigns,
    createCampaign,
    updateCampaign,
    deleteCampaign,
  }
}
