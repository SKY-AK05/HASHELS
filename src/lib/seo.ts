import { company, services } from '../content/site';

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${company.url}/#organization`,
      name: company.name,
      url: company.url,
      logo: `${company.url}/favicon.svg`,
      parentOrganization: { '@type': 'Organization', name: company.parent },
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${company.url}/#business`,
      name: company.name,
      url: company.url,
      image: `${company.url}/og-image.png`,
      telephone: company.proprietor.phone,
      email: company.enquiryEmail,
      foundingDate: company.commencementDate,
      areaServed: ['Navi Mumbai', 'Mumbai', 'India'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: company.address.street,
        addressLocality: company.address.locality,
        addressRegion: company.address.region,
        postalCode: company.address.postalCode,
        addressCountry: company.address.country,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.description },
        })),
      },
    },
  ],
};
