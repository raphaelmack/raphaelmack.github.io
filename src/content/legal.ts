import type { ComponentType } from 'react'
import { Impressum } from './Impressum'
import { PrivacyPolicy } from './PrivacyPolicy'

export interface LegalDocument {
  title: string
  href: string
  Content: ComponentType
}

export const impressum: LegalDocument = {
  title: 'Impressum',
  href: '/impressum.html',
  Content: Impressum,
}

export const privacyPolicy: LegalDocument = {
  title: 'Datenschutzerklärung',
  href: '/privacypolicy.html',
  Content: PrivacyPolicy,
}
