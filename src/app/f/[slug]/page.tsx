import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { FormPublicClient } from './FormPublicClient'
import type { FormRow } from '@/types/database'

export const instant = false

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function FormPublicPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch published form by slug (no auth required)
  let form: FormRow | null = null

  try {
    const { data, error } = await supabase
      .from('forms')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error || !data) {
      return notFound()
    }

    form = data as FormRow
  } catch {
    return notFound()
  }

  if (!form) {
    return notFound()
  }

  return <FormPublicClient form={form} />
}
