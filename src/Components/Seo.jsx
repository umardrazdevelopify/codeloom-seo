import React from 'react';
import { Helmet } from 'react-helmet-async';

const Seo = ({
  title = 'CodeLoom Nexus – Shopify & eCommerce Development Experts',
  description = 'Expert Shopify development, full-stack web solutions, and eCommerce services. Transform your online presence with our certified Shopify experts, React developers, and UI/UX designers.',
  canonicalUrl = 'https://codeloom-nexus.com',
  ogImage = '/public/nav-logo.png',
  ogType = 'website',
  noindex = false,
  children
}) => {
  const fullTitle = title.includes('CodeLoom Nexus') ? title : `${title} | CodeLoom Nexus`;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="language" content="English" />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      )}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Tags */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="CodeLoom Nexus" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "CodeLoom Nexus",
          "url": "https://codeloom-nexus.com",
          "logo": "https://codeloom-nexus.com/nav-logo.png",
          "contactPoint": [{
            "@type": "ContactPoint",
            "telephone": "+923035955519",
            "contactType": "customer service",
            "email": "contact@codeloom-nexus.com",
            "areaServed": "Worldwide",
            "availableLanguage": ["English"]
          }],
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Muslim Town",
            "addressLocality": "Lahore",
            "addressCountry": "Pakistan"
          },
          "sameAs": [
            "https://www.facebook.com/profile.php?id=61559866791478",
            "https://www.instagram.com/codeloom_nexus/"
          ]
        })}
      </script>

      {/* Structured Data - WebSite */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "CodeLoom Nexus",
          "url": "https://codeloom-nexus.com",
          "description": "Expert Shopify development and full-stack web solutions",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://codeloom-nexus.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })}
      </script>

      {children}
    </Helmet>
  );
};

export default Seo;