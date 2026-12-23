import awsBadge from '@/assets/images/aws-solutions-architect-associate.webp'
import comptiaBadge from '@/assets/images/comptia-security-plus.webp'

// Newest first. Without 'verificationUrl' the card has no verification link.
export const certifications = [
    {
        id: 2,
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        status: 'obtained',
        badge: awsBadge,
        verificationCode: 'b6b82751-6d77-4b20-9621-8231f39b6b89',
        verificationUrl: 'https://www.credly.com/badges/b6b82751-6d77-4b20-9621-8231f39b6b89',
    },
    {
        id: 1,
        name: 'CompTIA Security+ ce',
        issuer: 'CompTIA',
        status: 'obtained',
        badge: comptiaBadge,
        verificationCode: 'a1679f79-d6b5-4acc-b91c-5844e299497b',
        verificationUrl: 'https://www.credly.com/badges/a1679f79-d6b5-4acc-b91c-5844e299497b',
    },
]
