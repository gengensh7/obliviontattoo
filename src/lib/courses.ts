import { SUPABASE_S3_URL } from '@/lib/config'

const tattooMaterials = 'types.tattoo.materials'

export const courseByKey = {
  tattoo: {
    key: 'tattoo', path: '/course/tattoo', service: '/tattoo', tracking: 'tattoo-permanent',
    supplies: tattooMaterials,
    features: ['types.tattoo.techniques', tattooMaterials, 'types.tattoo.support'],
    image: '/images/homePage/hero-section/hero-1.webp',
    programs: [
      {
        key: 'tattoo', price: 450, duration: 'basicDuration', schedule: 'types.tattoo.schedule'
      },
      {
        key: 'tattooExtended', price: 550, duration: 'longDuration', schedule: 'types.tattooExtended.schedule'
      }
    ]
  },
  permanent: {
    key: 'permanent', path: '/course/permanent-makeup', service: '/permanent', tracking: 'tattoo-permanent',
    supplies: 'materials',
    features: ['types.permanent.theory', 'materials'],
    image: '/images/permanentPage/permanent-brovi-kishinev.webp',
    programs: [{
      key: 'permanent', price: 450, duration: 'longDuration', schedule: 'longSchedule'
    }]
  },
  piercing: {
    key: 'piercing', path: '/course/piercing', service: '/piercing', tracking: 'piercing',
    supplies: 'jewellery',
    features: ['types.piercing.theory', 'jewellery'],
    image: SUPABASE_S3_URL ? `${SUPABASE_S3_URL}/Piercing/piercing-1.webp` : '/images/piercingPage/piercing.webp',
    programs: [{
      key: 'piercing', price: 300, duration: 'shortDuration', schedule: 'shortSchedule'
    }]
  }
} as const

export const courses = Object.values(courseByKey)

export type Course = (typeof courses)[number]
