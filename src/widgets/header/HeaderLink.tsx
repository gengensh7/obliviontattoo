'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createContext, Suspense, useContext, useEffect, useRef, type ComponentProps, type ReactNode, type RefObject } from 'react'
import { scrollToTop } from './scrollToTop'

const PendingDestination = createContext<RefObject<string | null> | null>(null)

function ScrollOnArrival({ destination }: { destination: RefObject<string | null> }) {
  const pathname = usePathname()

  useEffect(() => {
    if (destination.current === pathname) window.scrollTo({ top: 0, behavior: 'instant' })
    destination.current = null
  }, [destination, pathname])

  return null
}

export function HeaderLinkScope({ children }: { children: ReactNode }) {
  const destination = useRef<string | null>(null)

  return (
    <PendingDestination.Provider value={destination}>
      <Suspense>
        <ScrollOnArrival destination={destination} />
      </Suspense>
      {children}
    </PendingDestination.Provider>
  )
}

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'onNavigate'> & {
  href: string
  onReselect?: () => void
}

export function HeaderLink({ href, onReselect = scrollToTop, ...props }: Props) {
  const destination = useContext(PendingDestination)

  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        const { pathname, search, hash } = window.location
        if (href === pathname) {
          if (destination) destination.current = null
          if (!search && !hash) event.preventDefault()
          onReselect()
        } else if (destination) {
          destination.current = href
        }
      }}
    />
  )
}
