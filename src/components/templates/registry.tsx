import { createElement } from 'react'
import type React from 'react'

import type { Page } from '@/payload-types'

import { ContactTemplate } from './contact'
import { DashboardTemplate } from './dashboard'
import { DefaultTemplate, type TemplateProps } from './default'
import { DocsTemplate } from './docs'
import { FeaturesTemplate } from './features'
import { JobsListTemplate } from './jobs-list'
import { JourneyTemplate } from './journey'
import { LandingTemplate } from './landing'
import { PricingTemplate } from './pricing'
import { ShowcaseTemplate } from './showcase'
import { SlideTemplate } from './slide'
import { StyleguideTemplate } from './styleguide'

// Template name -> renderer. Names come from pages.template (webtext front
// matter); unknown/absent names fall back to the default article render.
// Vendored biti components — keep markup semantic + CSS-var driven so theme
// CSS stays the only site-specific styling.
const registry: Record<string, React.ComponentType<TemplateProps>> = {
  contact: ContactTemplate,
  dashboard: DashboardTemplate,
  docs: DocsTemplate,
  features: FeaturesTemplate,
  'jobs-list': JobsListTemplate,
  journey: JourneyTemplate,
  landing: LandingTemplate,
  pricing: PricingTemplate,
  showcase: ShowcaseTemplate,
  slide: SlideTemplate,
  styleguide: StyleguideTemplate,
}

export const resolveTemplate = (name?: null | string) =>
  (name && registry[name]) || DefaultTemplate

// Render-time resolution lives here so call sites never assign a component
// type inside render (react-hooks/static-components).
export const renderTemplate = (
  page: Page,
  renderBody: TemplateProps['renderBody'],
  searchParams?: TemplateProps['searchParams'],
) =>
  createElement(resolveTemplate(page.template), {
    page,
    renderBody,
    searchParams,
  })
