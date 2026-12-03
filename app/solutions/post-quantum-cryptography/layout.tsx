import type { Metadata } from 'next'
import React from 'react'
import { pqcSeoKeywords } from '@/lib/post-quantum-cryptography-data'

export const metadata: Metadata = {
  title: 'Post-Quantum Cryptography & Quantum-Safe Security Engineering',
  description:
    'Protect critical data, digital identities, certificates, AI systems, and enterprise infrastructure against emerging quantum computing threats through comprehensive cryptographic modernization, Enterprise CBOM, crypto agility, and quantum-safe security engineering.',
  keywords: pqcSeoKeywords,
  alternates: {
    canonical: 'https://trustgrid.ai/solutions/post-quantum-cryptography',
  },
  openGraph: {
    title: 'Post-Quantum Cryptography & Quantum-Safe Security Engineering | TRUSTGRID.AI',
    description:
      'Future-proof enterprise security for the quantum era. Comprehensive Quantum Readiness Assessments, Cryptographic Discovery & CBOM, Post-Quantum Migration Strategy, Quantum-Safe AI Security, and Quantum-Safe Networking.',
    url: 'https://trustgrid.ai/solutions/post-quantum-cryptography',
    siteName: 'TRUSTGRID.AI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Post-Quantum Cryptography & Quantum-Safe Security Engineering | TRUSTGRID.AI',
    description:
      'Protect critical data, digital identities, certificates, AI systems, and enterprise infrastructure against quantum computing threats.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const pqcJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Post-Quantum Cryptography & Quantum-Safe Security Engineering',
  serviceType: 'Enterprise Post-Quantum Cryptography & Quantum-Safe Security Engineering',
  provider: {
    '@type': 'Organization',
    name: 'TRUSTGRID.AI',
    url: 'https://trustgrid.ai',
  },
  url: 'https://trustgrid.ai/solutions/post-quantum-cryptography',
  description:
    'Protect critical data, digital identities, certificates, AI systems, and enterprise infrastructure against emerging quantum computing threats through comprehensive cryptographic modernization and quantum-safe security engineering.',
  areaServed: 'Global',
  keywords: pqcSeoKeywords.join(', '),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'TRUSTGRID.AI Post-Quantum Cryptography Capabilities',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Quantum Readiness Assessment' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cryptographic Discovery & Inventory' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cryptographic Bill of Materials (CBOM)' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Post-Quantum Migration Strategy' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Quantum-Safe AI Security' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Quantum-Safe Network Security' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Managed Quantum Readiness Program' } },
    ],
  },
}

export default function PostQuantumCryptographyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pqcJsonLd) }}
      />
      {children}
    </>
  )
}
