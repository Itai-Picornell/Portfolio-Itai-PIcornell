/**
 * Datos de certificaciones profesionales (de la más reciente a la más antigua).
 * Usados en el componente CertificationsSection.vue.
 *
 * Si una certificación aún no tiene enlace público de verificación, deja
 * 'verificationUrl' vacío: la tarjeta se muestra sin el pie de verificación.
 */
export const certifications = [
    {
        id: 2,
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services',
        status: 'obtained',
        badge: '/aws-solutions-architect-associate.webp',
        verificationCode: '',
        verificationUrl: '',
    },
    {
        id: 1,
        name: 'CompTIA Security+ ce',
        issuer: 'CompTIA',
        status: 'obtained',
        badge: '/comptia-security-plus.webp',
        verificationCode: 'a1679f79-d6b5-4acc-b91c-5844e299497b',
        verificationUrl: 'https://www.credly.com/badges/a1679f79-d6b5-4acc-b91c-5844e299497b',
    },
]
