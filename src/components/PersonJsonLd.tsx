import { personal } from '@/data/portfolio';
import { SITE_URL } from '@/lib/config';

export default function PersonJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    jobTitle: personal.title,
    description: personal.bio,
    email: personal.email,
    url: SITE_URL,
    sameAs: [personal.github, personal.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
