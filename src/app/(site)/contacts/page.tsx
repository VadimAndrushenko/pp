import { ContactsHero } from "@/components/sections/contacts/contacts-hero"
import { ContactsActions } from "@/components/sections/contacts/contacts-actions"
import { ContactsMethods } from "@/components/sections/contacts/contacts-methods"
import { ContactsVisit } from "@/components/sections/contacts/contacts-visit"
import { ContactsForm } from "@/components/sections/contacts/contacts-form"

export const revalidate = 5400

export default function ContactsPage() {
  return (
    <>
      <ContactsHero />
      <ContactsActions />
      <ContactsMethods />
      <ContactsVisit />
      <ContactsForm />
    </>
  )
}
