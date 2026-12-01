import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import type { AppLocale } from '@/i18n/routing'
import { courseByKey } from '@/lib/courses'
import type messages from '../../../../../../messages/ru.json'

type Guide = typeof messages.coursesPage.details.tattoo.guide
const heading = 'text-3xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight'
const copy = 'leading-relaxed text-zinc-300'

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="container">
      <div className="grid items-start gap-6 border-t border-zinc-800 py-10 sm:py-14 lg:grid-cols-3 lg:gap-12">
        <h2 className={heading}>{title}</h2>
        <div className="grid min-w-0 gap-5 lg:col-span-2">{children}</div>
      </div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return <ul className="grid list-disc gap-x-10 gap-y-2 ps-5 text-zinc-200 marker:text-brand-red sm:grid-cols-2">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export async function TattooCurriculum({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'coursesPage' })
  const guide: Guide = t.raw('details.tattoo.guide')
  const programs = courseByKey.tattoo.programs
  function prose(section: Guide['format']) {
    return <Chapter key={section.title} title={section.title}>{section.paragraphs.map(p => <p className={copy} key={p}>{p}</p>)}</Chapter>
  }

  function itemList(section: Guide['theory'], items: string[]) {
    return <Chapter title={section.title}><p className={copy}>{section.intro}</p><List items={items} /><p className={copy}>{section.outro}</p></Chapter>
  }

  return (
    <>
      <section className="container grid gap-6 py-12 sm:py-16">
        <h2 className={heading}>{guide.programs}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {programs.map(({ key, duration, price, schedule }) => (
            <article key={key} className="grid content-start gap-4 rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-7">
              <h3 className="text-2xl/tight font-bold">{t(`types.${key}.title`)}</h3>
              <div className="flex items-baseline justify-between gap-3 border-b border-zinc-700 pb-4">
                <span>{t(duration)}</span><strong className="text-3xl">{t('fee', { price })}</strong>
              </div>
              <p className={copy}>{t(`types.${key}.summary`)}</p>
              <ul className="grid list-disc gap-1.5 ps-5 text-zinc-200 marker:text-brand-red">
                {[t(schedule), t('types.tattoo.techniques'), ...(key === 'tattooExtended' ? [t('types.tattooExtended.extraPractice')] : []), t('types.tattoo.materials'), ...guide.benefits.slice(-2)].map(item => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className={copy}>{guide.language}</p>
      </section>
      {prose(guide.format)}
      {prose(guide.audience)}
      {itemList(guide.theory, guide.topics)}
      {programs.map(({ key, price, schedule }) => {
        const basic = key === 'tattoo'
        const section = basic ? guide.basic : guide.extended
        const days = basic ? guide.basicDays : guide.extendedDays
        return (
          <Chapter key={key} title={section.title}>
            <p className="font-semibold">{t('fee', { price })} · {t(schedule)}</p>
            <p className={copy}>{section.intro}</p>
            <ol className="divide-y divide-zinc-800 border-y border-zinc-800">
              {days.map((day, index) => (
                <li key={day.title} className="grid gap-2 py-4 sm:grid-cols-4">
                  <span className="font-semibold text-zinc-400">{t('details.tattoo.guide.day', { day: index + 1 })}</span>
                  <div className="grid gap-1 sm:col-span-3"><h3 className="text-lg font-bold">{day.title}</h3><p className={copy}>{day.text}</p></div>
                </li>
              ))}
            </ol>
            <p className={copy}>{section.outro}</p>
          </Chapter>
        )
      })}
      {prose(guide.practice)}
      {itemList(guide.included, guide.supplies)}
      {prose(guide.certificates)}
      {itemList(guide.support, guide.help)}
    </>
  )
}
