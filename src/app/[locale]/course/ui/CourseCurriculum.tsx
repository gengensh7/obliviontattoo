import { getTranslations } from 'next-intl/server'
import type { AppLocale } from '@/i18n/routing'
import { courseByKey } from '@/lib/courses'
import type messages from '../../../../../messages/ru.json'
import { Chapter, List } from './CurriculumChapter'

type CourseKey = 'permanent' | 'piercing'
type Guide = (typeof messages.coursesPage.details)[CourseKey]['guide']

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return paragraphs.map(text => <p key={text} className="leading-relaxed text-zinc-300">{text}</p>)
}

function ListChapter({ title, intro, listIntro, items, after }: Guide['support'] & { after?: string[] }) {
  return (
    <Chapter title={title}>
      <p className="leading-relaxed text-zinc-300">{intro}</p>
      <div className="grid gap-3">
        <p className="font-semibold">{listIntro}</p>
        <List items={items} />
      </div>
      {after && <Paragraphs paragraphs={after} />}
    </Chapter>
  )
}

export async function CourseCurriculum({ courseKey, locale }: { courseKey: CourseKey; locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'coursesPage' })
  const guide: Guide = t.raw(`details.${courseKey}.guide`)
  const program = courseByKey[courseKey].programs[0]
  const fee = t('fee', { price: program.price })
  const schedule = t(program.schedule)

  return (
    <>
      <section className="container py-10 sm:py-14">
        <div className="grid gap-6 rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid content-start gap-4">
            <h2 className="text-3xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight">{t(`types.${courseKey}.title`)}</h2>
            <p className="leading-relaxed text-zinc-300">{t(`types.${courseKey}.summary`)}</p>
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <strong className="text-3xl tabular-nums">{fee}</strong>
              <span className="text-zinc-300">{t(program.duration)}</span>
            </p>
          </div>
          <ul className="grid list-disc content-start gap-2 ps-5 text-zinc-200 marker:text-brand-red">
            {[schedule, ...guide.cardItems].map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <Chapter title={guide.format.title}><Paragraphs paragraphs={guide.format.paragraphs} /></Chapter>
      <ListChapter {...guide.audience} />
      <ListChapter {...guide.theory} />
      <Chapter title={guide.schedule.title}>
        <p className="font-semibold">{fee} · {schedule}</p>
        <ol className="divide-y divide-zinc-800 border-y border-zinc-800">
          {guide.schedule.days.map((day, index) => (
            <li key={index + 1} className="grid gap-2 py-5 sm:grid-cols-4 sm:gap-4">
              <span className="font-semibold text-zinc-400">{t('details.day', { day: index + 1 })}</span>
              <div className="grid gap-2 sm:col-span-3">
                <h3 className="text-xl/tight font-bold">{day.title}</h3>
                <Paragraphs paragraphs={day.paragraphs} />
              </div>
            </li>
          ))}
        </ol>
        <p className="leading-relaxed text-zinc-300">{guide.schedule.outro}</p>
      </Chapter>
      <section className="container">
        <div className="grid gap-6 border-t border-zinc-800 py-10 sm:py-14">
          <h2 className="text-3xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight">{guide.techniques.title}</h2>
          <div className={courseKey === 'piercing' ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10' : 'grid gap-6 lg:grid-cols-3 lg:gap-10'}>
            {guide.techniques.zones.map(zone => (
              <div key={zone.title} className="grid content-start gap-3 border-t border-zinc-700 pt-4">
                <h3 className="text-xl/tight font-bold">{zone.title}</h3>
                {'count' in zone && <p className="font-semibold text-zinc-300">{zone.count}</p>}
                <ul className="grid list-disc gap-2 ps-5 text-zinc-200 marker:text-brand-red">
                  {zone.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          {'after' in guide.techniques && <Paragraphs paragraphs={guide.techniques.after} />}
        </div>
      </section>
      <ListChapter {...guide.practice} />
      <ListChapter {...guide.included} />
      <Chapter title={guide.certificates.title}><Paragraphs paragraphs={guide.certificates.paragraphs} /></Chapter>
      <ListChapter {...guide.support} />
    </>
  )
}
