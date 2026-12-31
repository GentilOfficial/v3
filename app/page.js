import HeroSection from '@/components/sections/home/HeroSection'
import ContactsPageView from '@/components/pages/ContactsPageView'
import {
  contact,
  contactEmail,
  contactSocials,
  hero,
} from '@/content'
import { getCurrentLang } from '@/lib/content/get-current-lang'
import { getLocalizedValue } from '@/lib/i18n'

export default async function HomePage() {
  const lang = await getCurrentLang()

  return (
    <>
      <HeroSection
        content={getLocalizedValue(hero, lang)}
        emailAddress={contactEmail}
      />
      <ContactsPageView
        content={getLocalizedValue(contact, lang)}
        emailAddress={contactEmail}
        socials={contactSocials}
      />
    </>
  )
}
