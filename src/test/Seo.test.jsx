import { describe, it, expect, beforeEach } from 'vitest'
import { render } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import Seo from '../Components/Seo'

// Mock helmet context
const helmetContext = {}

describe('Seo Component', () => {
  const defaultProps = {
    title: 'Test Title',
    description: 'Test Description',
    canonicalUrl: 'https://codeloom-nexus.com/test',
    ogImage: 'https://codeloom-nexus.com/image.jpg',
  }

  beforeEach(() => {
    // Reset helmet context before each test
    Object.keys(helmetContext).forEach(key => delete helmetContext[key])
  })

  it('renders meta tags correctly', () => {
    const testProps = {
      ...defaultProps,
      title: 'Test Title',
      description: 'Test Description',
      canonicalUrl: 'https://codeloom-nexus.com/test',
      ogImage: 'https://codeloom-nexus.com/image.jpg',
    }

    render(
      <HelmetProvider context={helmetContext}>
        <Seo {...testProps} />
      </HelmetProvider>
    )

    const { helmet } = helmetContext

    // Test title
    expect(helmet.title.toString()).toContain(testProps.title)

    // Test meta description
    const metaTags = helmet.meta.toString()
    expect(metaTags).toContain(testProps.description)

    // Test canonical URL
    const linkTags = helmet.link.toString()
    expect(linkTags).toContain(testProps.canonicalUrl)

    // Test og:image
    expect(metaTags).toContain(testProps.ogImage)
  })

  it('includes JSON-LD structured data', () => {
    const helmetContext = {}
    render(
      <HelmetProvider context={helmetContext}>
        <Seo />
      </HelmetProvider>
    )

    const { helmet } = helmetContext
    const scriptTags = helmet.script.toString()

    // Check for Organization schema
    expect(scriptTags).toContain('"@type":"Organization"')
    expect(scriptTags).toContain('"@type":"WebSite"')
  })
})