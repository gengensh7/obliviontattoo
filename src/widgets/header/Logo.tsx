'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import { routing } from '@/i18n/routing'
import { HeaderLink } from './HeaderLink'

type Props = { locale: string; alt: string }

function LogoLink({ locale, alt, pathname }: Props & { pathname?: string }) {
  const href = locale === routing.defaultLocale ? '/' : `/${locale}`
  const isPermanent = pathname?.split('/').filter(Boolean).at(-1) === 'permanent'

  return (
    <HeaderLink
      href={href}
      data-gtm="nav-home-logo"
    >
      <Image
        src={isPermanent ? '/logo-fucshia.svg' : '/logo.svg'}
        alt={alt}
        width={256}
        height={362}
        className="h-auto w-12"
        loading="eager"
        unoptimized
      />
    </HeaderLink>
  )
}

function RouteLogo(props: Props) {
  const pathname = usePathname()
  return <LogoLink {...props} pathname={pathname} />
}

export default function Logo(props: Props) {
  return <Suspense fallback={<LogoLink {...props} />}><RouteLogo {...props} /></Suspense>
}
