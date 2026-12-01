import { ArrowRight, Clock3, GraduationCap, Package, UsersRound } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { CtaLink } from '@/components/ui/cta-link'
import { Link } from '@/i18n/navigation'
import { CONTACT_TELEGRAM } from '@/lib/contactLinks'
import { courses } from '@/lib/courses'
import { cn } from '@/lib/utils'
import FadeContent from '@/shared/FadeContent'
import FoldText from '@/shared/FoldText'
import { ScrollCtaLink } from '@/shared/ScrollCtaLink'
import { CourseSparkles } from './CourseSparkles'

const benefits = [
  { key: 'practice', Icon: UsersRound },
  { key: 'materials', Icon: Package },
  { key: 'diploma', Icon: GraduationCap }
] as const

const linkStyle = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-zinc-300 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red motion-safe:transition-colors'
const comparisonId = 'compare-courses'

export async function HeroSection() {
  const t = await getTranslations('coursesPage')

  return (
    <div className="bg-zinc-900 text-white selection:bg-rose-800 selection:text-white">
      <section aria-labelledby="course-hero-title" className="course-hero relative isolate flex h-dvh flex-col overflow-clip pt-25 sm:pt-28 lg:pt-30">
        <CourseSparkles />
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <FadeContent
            effect="focus"
            trigger="mount"
            duration={0.52}
            initialOpacity={0.8}
            className="container flex grow flex-col justify-center gap-4 py-5 sm:gap-5 sm:py-8"
          >
            <div className="grid w-full gap-4 lg:grid-cols-12 lg:gap-x-6">
              <h1 id="course-hero-title" className="service-hero-title font-bold tracking-tight text-balance lg:col-span-11 xl:col-span-10">
                <FoldText text={t('hero.title')} />
              </h1>
              <p className="text-base/relaxed text-zinc-300 sm:text-lg/relaxed lg:col-span-8 xl:col-span-6">
                {t('hero.lead')}
              </p>
            </div>
            <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <CtaLink href={CONTACT_TELEGRAM} data-gtm="telegram" target="_blank" rel="noopener noreferrer" className="grow px-3 sm:grow-0 sm:px-5">
                  {t('cta')}
                </CtaLink>
                <ScrollCtaLink targetId={comparisonId} className="grow px-3 sm:grow-0 sm:px-5">
                  {t('hero.compare')}
                </ScrollCtaLink>
              </div>
              <ul className="flex flex-wrap gap-1.5 text-xs/5 text-zinc-200 sm:gap-2 sm:text-sm/5">
                {benefits.map(({ key, Icon }) => (
                  <li key={key} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/50 px-2 py-1 sm:gap-2 sm:px-3 sm:py-1.5">
                    <Icon aria-hidden="true" className="size-3.5 shrink-0 text-brand-red sm:size-4" />
                    {t(`hero.benefits.${key}`)}
                  </li>
                ))}
              </ul>
            </div>
          </FadeContent>
        </div>
      </section>

      <FadeContent effect="focus" duration={0.44} initialOpacity={0.3} className="container flex flex-col gap-3 pb-16 lg:pb-20">
        <div id={comparisonId} role="region" aria-label={t('hero.compare')} tabIndex={-1} className="grid scroll-mt-26 grid-cols-1 gap-3.5 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red md:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {courses.map(course => {
            const { key, path, service, tracking } = course
            const isTattoo = key === 'tattoo'
            const title = isTattoo ? t('details.tattoo.menu') : t(`types.${key}.title`)
            const titleId = `${key}-course-title`
            const program = course.programs[0]

            return (
              <section
                key={key}
                id={`${key}-course`}
                aria-labelledby={titleId}
                className={cn(
                  'flex min-w-0 scroll-mt-26 flex-col rounded-2xl border border-white/10 bg-zinc-900',
                  isTattoo
                    ? 'gap-4 overflow-hidden bg-linear-to-br from-zinc-800 to-zinc-900 pb-5 md:col-span-2 lg:col-span-7 lg:row-span-2'
                    : 'gap-3 p-4 sm:p-5 lg:col-span-5 xl:p-6'
                )}
              >
                {isTattoo ? (
                  <>
                    <div className="relative isolate flex min-h-32 grow items-end bg-zinc-950 px-5 py-4 sm:min-h-40 sm:px-7 sm:py-6">
                      <Image src={course.image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="-z-20 object-cover grayscale" />
                      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
                      <h2 id={titleId} className="text-2xl/tight font-bold tracking-tight text-white sm:text-3xl/tight xl:text-4xl/tight">
                        <FoldText text={title} subtle />
                      </h2>
                    </div>
                    <div className="flex flex-col px-5 sm:px-7">
                      {course.programs.map(({ key: programKey, price, duration, schedule }) => (
                        <Link
                          key={programKey}
                          href={path}
                          aria-label={`${t('details.link')} · ${t(`types.${programKey}.title`)}`}
                          className="group flex flex-col gap-1.5 rounded-sm no-underline border-b border-white/15 py-4 first:pt-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="text-lg/tight font-bold text-white group-hover:text-brand-red group-focus-visible:text-brand-red motion-safe:transition-colors sm:text-xl/tight">{t(`types.${programKey}.label`)}</h3>
                            <span className="flex shrink-0 items-center gap-2 text-xl/none font-bold whitespace-nowrap text-white tabular-nums sm:text-2xl/none">
                              {t('fee', { price })}
                              <ArrowRight aria-hidden="true" className="size-4 text-brand-red" />
                            </span>
                          </div>
                          <p className="text-sm/5 font-medium text-zinc-200">{t(duration)} · {t(schedule)}</p>
                          <p className="text-sm/5 text-zinc-300">{t(`types.${programKey}.summary`)}</p>
                          {programKey === 'tattooExtended' && <p className="text-sm/5 text-zinc-300">{t('types.tattooExtended.extraPractice')}</p>}
                        </Link>
                      ))}
                    </div>
                    <ul className="grid list-disc gap-1 px-5 ps-9 text-sm/5 text-zinc-300 marker:text-brand-red sm:px-7 sm:ps-11">
                      {course.features.map(feature => <li key={feature}>{t(feature)}</li>)}
                    </ul>
                  </>
                ) : (
                  <Link href={path} aria-labelledby={titleId} className="group flex grow flex-col gap-3 rounded-sm no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red">
                    <div className="flex items-start justify-between gap-3">
                      <h2 id={titleId} className="min-w-0 text-xl/tight font-bold tracking-tight text-white group-hover:text-brand-red group-focus-visible:text-brand-red motion-safe:transition-colors sm:text-2xl/tight">
                        <FoldText text={title} subtle />
                      </h2>
                      <p className="flex shrink-0 items-center gap-2 text-2xl/none font-bold whitespace-nowrap text-white tabular-nums">
                        {t('fee', { price: program.price })}
                        <ArrowRight aria-hidden="true" className="size-4 text-brand-red" />
                      </p>
                    </div>
                    <p className="flex items-center gap-2 text-sm/5 font-medium text-zinc-200">
                      <Clock3 aria-hidden="true" className="size-4 shrink-0 text-brand-red" />
                      {t(program.duration)}
                    </p>
                    <div className="flex grow flex-col gap-2.5">
                      <p className="text-sm/5 text-zinc-100">{t(`types.${key}.summary`)}</p>
                      <ul className="flex list-disc flex-col gap-1 ps-4 text-sm/5 text-zinc-300 marker:text-brand-red">
                        <li>{t(program.schedule)}</li>
                        {course.features.map(feature => <li key={feature}>{t(feature)}</li>)}
                      </ul>
                    </div>
                  </Link>
                )}

                <div className={cn("flex flex-wrap items-center justify-between gap-x-5 gap-y-2", isTattoo ? "px-5 sm:px-7" : "border-t border-white/10 pt-3")}>
                  <CtaLink
                    href={CONTACT_TELEGRAM}
                    data-gtm="telegram"
                    data-gtm-course={tracking}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t('hero.cardCta')} · ${title}`}
                  >
                    {t('hero.cardCta')}
                  </CtaLink>
                  <Link href={service} className={linkStyle}>{t(`types.${key}.link`)}</Link>
                </div>
              </section>
            )
          })}
        </div>

        <Link href="/gallery" className={cn(linkStyle, 'self-start')}>
          {t('gallery')}
          <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand-red" />
        </Link>
      </FadeContent>
    </div>
  )
}
