import { getLocale } from "./config"

export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>>

export function plural(forms: PluralForms): PluralForms {
  return forms
}

export function pluralize(locale: string | undefined, count: number, forms: PluralForms): string {
  const rule = new Intl.PluralRules(getLocale(locale)).select(count) as Intl.LDMLPluralRule
  return forms[rule] ?? forms.other ?? forms.many ?? forms.one ?? ""
}
