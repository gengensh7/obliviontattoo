import { getTranslations } from 'next-intl/server'
import type { AppLocale } from '@/i18n/routing'
import { courseByKey } from '@/lib/courses'
import { withSeo } from '@/lib/metadata'
import { ContactsSection } from '@/shared/ContactsSection'
import { FaqSection } from '@/shared/FaqSection'
import { CourseCurriculum } from '../../ui/CourseCurriculum'
import { CourseHero, CourseStructuredData } from '../../ui/CourseSections'

const course = courseByKey.piercing

export const generateMetadata = withSeo('metadata.piercingCourse', course.path)

export default async function PiercingCoursePage({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'coursesPage' })
  const contactParagraphs: string[] = t.raw('details.piercing.contactParagraphs')
  const fee = t('fee', { price: course.programs[0].price })

  return (
    <main className="bg-zinc-950 text-white selection:bg-rose-800 selection:text-white">
      <CourseHero course={course} locale={locale} />
      <CourseCurriculum courseKey="piercing" locale={locale} />
      <div className="border-t border-zinc-800 bg-zinc-900 pt-12 sm:pt-16">
        <FaqSection
          titleId="course-faq-title"
          title={t('details.piercing.faqTitle')}
          items={t.raw('details.piercing.faq')}
          className="pb-14 lg:pb-20"
        />
        <ContactsSection
          title={t('details.piercing.contactTitle')}
          text={
            <span className="grid gap-3">
              {contactParagraphs.map(text => <span key={text}>{text}</span>)}
              <strong className="text-white">{t('details.piercing.guide.price', { price: fee })}</strong>
            </span>
          }
          bookingLabel={t('details.book')}
          showNightSessions={false}
        />
      </div>
      <CourseStructuredData course={course} locale={locale} />
    </main>
  )
}
