'use client'

import Image from 'next/image'

export const MASCOT_URLS = {
  about: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484487/Gemini_Generated_Image_1b0h0c1b0h0c1b0h_nwdhtk.webp',
  careers: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484486/Gemini_Generated_Image_40p9kk40p9kk40p9_wv4pmj.webp',
  support: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484485/Gemini_Generated_Image_jppnsfjppnsfjppn_jpvck2.webp',
  legal: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484484/Gemini_Generated_Image_rvxepmrvxepmrvxe_diuqav.webp',
  features: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_en_te_r%C3%A9f%C3%A9ren%C3%A7ant_a__q6055v.webp',
  status: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_par_contre_on_vois_q_1_ibfxck.webp',
  faq: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484483/Max_a_voici_une_photo___j_1_n1fjmh.webp',
  cookies: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484481/Max_a_voici_une_photo___j_10_ponbwo.webp',
  privacy: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484481/Max_a_voici_une_photo___j_11_bf2ht7.webp',
  demo: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484479/Max_a_voici_une_photo___j_12_qffpu2.webp',
  accessibility: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484479/Max_a_voici_une_photo___j_13_gar01p.webp',
  contact: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484477/Max_a_voici_une_photo___j_2_oaqwvl.webp',
  aboutAlt: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_3_talrz7.webp',
  pricing: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_4_hgwmut.webp',
  help: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484475/Max_a_voici_une_photo___j_5_gce3po.webp',
  docs: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484474/Max_a_voici_une_photo___j_6_yuu1ce.webp',
  changelog: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484473/Max_a_voici_une_photo___j_7_ztwm9c.webp',
  functionality: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484472/Max_a_voici_une_photo___j_8_wvvkou.webp',
  security: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484472/Max_a_voici_une_photo___j_9_kb0xmp.webp',
  newsletter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484470/Max_a_voici_une_photo___j_phidwq.webp',
  callcenter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484445/Gemini_Generated_Image_yiwb5vyiwb5vyiwb_transparent_w8pvd9.webp',
  secretariat: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_4s6ul34s6ul34s6u_transparent_krnpjv.webp',
  dev: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_oh4y7zoh4y7zoh4y_transparent_jnna4y.webp',
} as const

export type MascotType = keyof typeof MASCOT_URLS

interface MascotProps {
  type: MascotType
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  priority?: boolean
}

const SIZE_MAP = {
  sm: { width: 120, height: 120 },
  md: { width: 180, height: 180 },
  lg: { width: 240, height: 240 },
  xl: { width: 320, height: 320 },
}

export function Mascot({ type, size = 'md', className = '', priority = false }: MascotProps) {
  const { width, height } = SIZE_MAP[size]
  const url = MASCOT_URLS[type]

  return (
    <Image
      src={url}
      alt={`Mascotte ${type}`}
      width={width}
      height={height}
      className={`object-contain select-none pointer-events-none ${className}`}
      priority={priority}
      unoptimized
    />
  )
}

export function MascotDecor({
  type,
  position = 'right',
  size = 'lg',
  className = '',
}: {
  type: MascotType
  position?: 'left' | 'right'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}) {
  const positionClass = position === 'left'
    ? 'left-0 -translate-x-1/2'
    : 'right-0 translate-x-1/2'

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 ${positionClass} hidden lg:block opacity-90 ${className}`}
      aria-hidden="true"
    >
      <Mascot type={type} size={size} />
    </div>
  )
}
