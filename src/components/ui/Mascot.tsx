'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

type MascotType =
  | 'legal'
  | 'privacy'
  | 'about'
  | 'careers'
  | 'docs'
  | 'faq'
  | 'help'
  | 'status'
  | 'contact'
  | 'changelog'
  | 'features'
  | 'pricing'
  | 'newsletter'
  | 'security'
  | 'accessibility'
  | 'cookies'
  | 'demo'
  | 'callcenter'
  | 'secretariat'
  | 'dev'
  | 'support'
  | 'ai'
  | 'blog'
  | 'guides'
  | 'partners'
  | 'press'
  | 'webinars'

interface MascotProps {
  type: MascotType
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'uniform'
  position?: 'left' | 'right'
  className?: string
  animate?: boolean
}

const mascotImages: Record<MascotType, string> = {
  about: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_3_talrz7.webp',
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
  pricing: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484476/Max_a_voici_une_photo___j_4_hgwmut.webp',
  help: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484475/Max_a_voici_une_photo___j_5_gce3po.webp',
  docs: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484474/Max_a_voici_une_photo___j_6_yuu1ce.webp',
  changelog: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484473/Max_a_voici_une_photo___j_7_ztwm9c.webp',
  security: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484472/Max_a_voici_une_photo___j_9_kb0xmp.webp',
  newsletter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484470/Max_a_voici_une_photo___j_phidwq.webp',
  callcenter: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484445/Gemini_Generated_Image_yiwb5vyiwb5vyiwb_transparent_w8pvd9.webp',
  secretariat: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_4s6ul34s6ul34s6u_transparent_krnpjv.webp',
  dev: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796484444/Gemini_Generated_Image_oh4y7zoh4y7zoh4y_transparent_jnna4y.webp',
  ai: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Max_a_voici_une_photo___j_3__transparent_z7tsrl.webp',
  blog: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Max_a_voici_une_photo___j_4__transparent_uho8vz.webp',
  guides: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Max_a_voici_une_photo___j_2__transparent_rccm5o.webp',
  partners: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Gemini_Generated_Image_dwknfodwknfodwkn_transparent_qfrbq4.webp',
  press: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Max_a_voici_une_photo___j__transparent_p9l1lv.webp',
  webinars: 'https://res.cloudinary.com/kd5ujryr/image/upload/v1796671489/Max_a_voici_une_photo___j_1__transparent_yo5gsn.webp',
}

const sizeConfig = {
  sm: { width: 80, height: 80, className: 'w-20 h-20' },
  md: { width: 120, height: 120, className: 'w-[120px] h-[120px]' },
  lg: { width: 160, height: 160, className: 'w-40 h-40' },
  xl: { width: 200, height: 200, className: 'w-[200px] h-[200px]' },
  '2xl': { width: 280, height: 280, className: 'w-[280px] h-[280px]' },
  uniform: { width: 240, height: 240, className: 'w-[240px] h-[240px] md:w-[200px] md:h-[200px] sm:w-[160px] sm:h-[160px]' },
}

export function Mascot({
  type,
  size = 'lg',
  position = 'left',
  className = '',
  animate = false
}: MascotProps) {
  const imageUrl = mascotImages[type]
  const config = sizeConfig[size]

  return (
    <motion.div
      className={`flex-shrink-0 ${position === 'right' ? 'order-last' : ''} ${className}`}
      initial={animate ? { opacity: 0, scale: 0.95 } : false}
      animate={animate ? { opacity: 1, scale: 1 } : {}}
      transition={animate ? { duration: 0.4, ease: 'easeOut' } : {}}
    >
      <div className={`${config.className} relative`}>
        <Image
          src={imageUrl}
          alt={`Mascotte ${type}`}
          width={config.width}
          height={config.height}
          className="object-contain drop-shadow-lg"
          priority
        />
      </div>
    </motion.div>
  )
}

interface MascotPageLayoutProps {
  type: MascotType
  title: string
  children: React.ReactNode
  mascotSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'uniform'
  mascotPosition?: 'left' | 'right'
}

export function MascotPageLayout({
  type,
  title,
  children,
  mascotSize = 'xl',
  mascotPosition = 'left'
}: MascotPageLayoutProps) {
  return (
    <div className={`flex flex-col md:flex-row items-start gap-8 ${mascotPosition === 'right' ? 'md:flex-row-reverse' : ''}`}>
      <Mascot type={type} size={mascotSize} position={mascotPosition} />
      <div className="flex-1 min-w-0">
        <h1 className="text-[36px] sm:text-[48px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-8">
          {title}
        </h1>
        {children}
      </div>
    </div>
  )
}
