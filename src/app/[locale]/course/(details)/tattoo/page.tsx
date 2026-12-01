import { getTranslations } from 'next-intl/server'
import type { AppLocale } from '@/i18n/routing'
import { courseByKey } from '@/lib/courses'
import { withSeo } from '@/lib/metadata'
import { ContactsSection } from '@/shared/ContactsSection'
import { FaqSection } from '@/shared/FaqSection'
import { CourseHero, CourseStructuredData } from '../../ui/CourseSections'

import { TattooCurriculum } from './TattooCurriculum'

const course = courseByKey.tattoo

export const generateMetadata = withSeo('metadata.tattooCourse', course.path)

export default async function TattooCoursePage({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'coursesPage' })

  return (
    <main className="bg-zinc-950 text-white selection:bg-rose-800 selection:text-white">
      <CourseHero course={course} locale={locale} />
      <TattooCurriculum locale={locale} />
      <div className="border-t border-zinc-800 bg-zinc-900 pt-12 sm:pt-16">
        <FaqSection
          titleId="course-faq-title"
          title={t('details.tattoo.faqTitle')}
          items={t.raw('details.tattoo.faq')}
          className="pb-14 lg:pb-20"
        />
        <ContactsSection title={t('details.tattoo.guide.closing.title')} text={(t.raw('details.tattoo.guide.closing.paragraphs') as string[]).join(' ')} bookingLabel={t('details.tattoo.guide.book')} showNightSessions={false} />
      </div>
      <CourseStructuredData course={course} locale={locale} />
    </main>
  )
}
