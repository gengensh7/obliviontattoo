import { ChevronRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { CtaLink } from '@/components/ui/cta-link'
import { Link } from '@/i18n/navigation'
import type { AppLocale } from '@/i18n/routing'
import { CONTACT_TELEGRAM } from '@/lib/contactLinks'
import type { Course } from '@/lib/courses'
import { buildCoursePageJsonLd } from '@/lib/jsonld'
import { cn } from '@/lib/utils'
import { PermanentHeroBackground, PiercingHeroBackground, TattooHeroBackground } from '@/shared/ServiceHeroBackgrounds'

type CourseSectionProps = { course: Course; locale: AppLocale }

const courseHeroBackgrounds = {
  tattoo: { Background: TattooHeroBackground, surface: 'tattoo-hero bg-zinc-900' },
  permanent: { Background: PermanentHeroBackground, surface: 'bg-zinc-950' },
  piercing: { Background: PiercingHeroBackground, surface: 'bg-zinc-950' }
}

export async function CourseHero({ course, locale }: CourseSectionProps) {
  const t = await getTranslations({ locale, namespace: 'coursesPage' })
  const detail = `details.${course.key}` as const
  const { Background, surface } = courseHeroBackgrounds[course.key]
  const fee = t('fee', { price: course.programs[0].price })

  return (
    <section aria-labelledby="course-title" className={cn('relative isolate grid min-h-screen overflow-hidden', surface)}>
      <Background />
      <div className="container relative z-10 flex flex-col gap-5 pt-24 pb-12 sm:gap-7 sm:pt-28 sm:pb-16">
        <nav aria-label={t('details.breadcrumbLabel')} className="text-sm text-zinc-400">
          <ol className="flex flex-wrap items-center gap-x-2.5">
            <li>
              <Link href="/course" className="inline-flex min-h-11 items-center rounded-sm font-medium text-zinc-200 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red motion-safe:transition-colors motion-safe:duration-150">
                {t('details.catalog')}
              </Link>
            </li>
            <li aria-current="page" className="inline-flex items-center gap-2.5">
              <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
              {t(`${detail}.menu`)}
            </li>
          </ol>
        </nav>

        <div className="grid grow content-center items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <div className="grid min-w-0 justify-items-start gap-5 sm:gap-6 lg:col-span-6">
            <h1 id="course-title" className="text-3xl/tight font-bold tracking-tight text-balance wrap-anywhere text-white sm:text-5xl/tight 2xl:text-6xl/tight">
              {t(`${detail}.title`)}
            </h1>
            <p className="text-lg/relaxed text-zinc-300 lg:w-11/12">{t(`${detail}.lead`)}</p>
            <ul className="grid list-disc gap-x-8 gap-y-2 ps-5 text-sm/relaxed text-zinc-200 marker:text-brand-red sm:grid-cols-2">
              {(t.raw(`${detail}.guide.benefits`) as string[]).map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="text-xl font-semibold text-white">
              {t(course.key === 'tattoo' ? 'details.tattoo.guide.from' : `details.${course.key}.guide.price`, { price: fee })}
            </p>
            <CtaLink href={CONTACT_TELEGRAM} data-gtm="telegram" data-gtm-course={course.tracking} target="_blank" rel="noopener noreferrer">
              {t('details.book')}
            </CtaLink>
          </div>

          <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/10 lg:col-span-6">
            <Image
              src={course.image}
              alt={course.image === '/images/piercingPage/piercing.webp' ? t('details.piercing.fallbackAlt') : t(`${detail}.imageAlt`)}
              fill
              sizes="(min-width: 1536px) 696px, (min-width: 1024px) 50vw, 100vw"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export async function CourseStructuredData({ course, locale }: CourseSectionProps) {
  const structuredData = await buildCoursePageJsonLd(locale, course)

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
  )
}
