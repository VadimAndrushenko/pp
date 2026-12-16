import { ContactsHero } from "@/components/sections/contacts/contacts-hero"
import { ContactsActions } from "@/components/sections/contacts/contacts-actions"
import { ContactsMethods } from "@/components/sections/contacts/contacts-methods"
import { ContactsVisit } from "@/components/sections/contacts/contacts-visit"
import { ContactsForm } from "@/components/sections/contacts/contacts-form"
import { getLocale } from "@/i18n/config"

export default async function ContactsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  return (
    <>
      <ContactsHero locale={locale} />
      <ContactsActions locale={locale} />
      <ContactsMethods locale={locale} />
      <ContactsVisit locale={locale} />
      <ContactsForm />
    </>
  )
}
