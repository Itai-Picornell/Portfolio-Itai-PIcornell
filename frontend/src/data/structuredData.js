import { certifications } from './certifications.js'
import { profile, SITE_URL } from './profile.js'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Describes the person and the page to search engines (schema.org).
 * It reads the same data as the page, so the two cannot say different things.
 */
export const buildStructuredData = ({ locale, url, title }) => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ProfilePage',
            url,
            name: title,
            inLanguage: locale,
            isPartOf: { '@id': WEBSITE_ID },
            mainEntity: { '@id': PERSON_ID },
        },
        {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            name: profile.name,
            url: `${SITE_URL}/`,
            inLanguage: ['en', 'es'],
            author: { '@id': PERSON_ID },
        },
        {
            '@type': 'Person',
            '@id': PERSON_ID,
            name: profile.name,
            url: `${SITE_URL}/`,
            image: profile.photo,
            description: 'Final-year BSc (Hons) Cyber Security student at York St John University, focused on cloud architecture and security.',
            affiliation: { '@type': 'CollegeOrUniversity', name: 'York St John University' },
            alumniOf: { '@type': 'EducationalOrganization', name: 'FP Sant Josep Obrer' },
            hasCredential: certifications.map(({ name, issuer, verificationUrl }) => ({
                '@type': 'EducationalOccupationalCredential',
                name,
                credentialCategory: 'certification',
                recognizedBy: { '@type': 'Organization', name: issuer },
                url: verificationUrl,
            })),
            knowsAbout: [
                'Cloud Architecture',
                'Cloud Security',
                'Cybersecurity',
                'Amazon Web Services',
                'Serverless',
                'Infrastructure as Code',
            ],
            sameAs: [profile.linkedin, profile.github],
        },
    ],
})
