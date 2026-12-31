import familyHubDiagram from '@/assets/images/FamilyHub.svg'
import giencoDiagram from '@/assets/images/Gienco_Web.svg'
import landingZoneDiagram from '@/assets/images/Landing_Zone.svg'
import portfolioDiagram from '@/assets/images/Diagrama_Portfolio.svg'

// Newest first: the grid shows them in this order. 'title' and 'description' have one text per language.
export const projects = [
    {
        id: 4,
        title: {
            en: 'AWS Landing Zone',
            es: 'AWS Landing Zone',
        },
        description: {
            en: 'AWS organization with several accounts, built with Control Tower and Terraform. This portfolio and Gienco already run in their own accounts, and the only way in is IAM Identity Center with MFA. Common rules set the allowed Regions, keep S3 buckets private and store the activity logs in one place. Every week, a pipeline compares the code with what is running in AWS.',
            es: 'Organización de AWS con varias cuentas, montada con Control Tower y Terraform. Este portafolio y Gienco ya tienen su propia cuenta, y se entra solo con IAM Identity Center y MFA. Unas reglas comunes fijan las regiones permitidas, mantienen privados los buckets de S3 y guardan el registro de actividad en un solo sitio. Cada semana, un pipeline compara el código con lo que hay en AWS.',
        },
        image: landingZoneDiagram,
        imageWidth: 2022,
        imageHeight: 1616,
        technologies: ['Control Tower', 'Organizations', 'IAM Identity Center', 'CloudTrail', 'AWS Config', 'IAM Access Analyzer', 'AWS Budgets', 'Terraform', 'GitHub Actions'],
    },
    {
        id: 3,
        title: {
            en: 'Family Hub',
            es: 'Family Hub',
        },
        description: {
            en: 'Serverless conversational household assistant on AWS. A Slack bot built on Amazon Bedrock (Claude Haiku) with tool use — plus receipt vision and voice transcription (Amazon Transcribe) — and an installable Vue 3 PWA secured with Amazon Cognito. Event-driven, least-privilege architecture with automated CI/CD via GitHub Actions (OIDC).',
            es: 'Asistente familiar conversacional serverless en AWS. Un bot de Slack sobre Amazon Bedrock (Claude Haiku) con tool use —además de visión de tickets y transcripción de voz (Amazon Transcribe)— y una PWA Vue 3 instalable protegida con Amazon Cognito. Arquitectura event-driven y least-privilege, con CI/CD automatizado mediante GitHub Actions (OIDC).',
        },
        image: familyHubDiagram,
        imageWidth: 1955,
        imageHeight: 1656,
        technologies: ['Lambda', 'API Gateway', 'DynamoDB', 'Bedrock', 'Transcribe', 'Cognito', 'S3', 'CloudFront', 'Route 53', 'ACM', 'EventBridge', 'Parameter Store', 'GitHub Actions'],
        githubUrl: 'https://github.com/Itai-Picornell/FamilyHub',
        liveUrl: 'https://casa.itaipicornell.com',
    },
    {
        id: 2,
        title: {
            en: 'Gienco Web',
            es: 'Gienco Web',
        },
        description: {
            en: 'Official website of the band, serverless on AWS, with a shop and a custom CMS for content and orders. It lives in its own AWS account and its infrastructure is written with Terraform: 11 Lambda functions with one role each, two separate APIs, and AWS WAF in front of the websites. Every change passes security checks in GitHub Actions before it is published, with no stored access keys.',
            es: 'Web oficial del grupo, serverless en AWS, con tienda y un CMS propio para gestionar contenidos y pedidos. Vive en su propia cuenta de AWS y su infraestructura está escrita con Terraform: 11 Lambdas con un rol cada una, dos APIs separadas y AWS WAF delante de las webs. Cada cambio pasa controles de seguridad en GitHub Actions antes de publicarse, sin claves de acceso guardadas.',
        },
        image: giencoDiagram,
        imageWidth: 2535,
        imageHeight: 1557,
        technologies: ['CloudFront', 'AWS WAF', 'S3', 'API Gateway', 'Lambda', 'DynamoDB', 'Cognito', 'Amazon SES', 'CloudWatch', 'ACM', 'Route 53', 'Cloudflare', 'Terraform', 'GitHub Actions'],
        githubUrl: 'https://github.com/Itai-Picornell/Gienco-Web',
        liveUrl: 'https://giencoband.com',
    },
    {
        id: 1,
        title: {
            en: 'Portfolio Itai Picornell',
            es: 'Portafolio Itai Picornell',
        },
        description: {
            en: 'Bilingual portfolio with static pages, built with Vue 3 and Vite. Served from S3 and CloudFront, with AWS WAF in front, in its own AWS account. Infrastructure written with Terraform, and deployment with GitHub Actions using temporary credentials (OIDC).',
            es: 'Portafolio bilingüe con páginas estáticas, hecho con Vue 3 y Vite. Se sirve desde S3 y CloudFront, con AWS WAF delante, en su propia cuenta de AWS. Infraestructura escrita con Terraform y despliegue con GitHub Actions mediante credenciales temporales (OIDC).',
        },
        image: portfolioDiagram,
        imageWidth: 1747,
        imageHeight: 892,
        technologies: ['Route 53', 'CloudFront', 'AWS WAF', 'ACM', 'S3', 'Terraform', 'GitHub Actions'],
        githubUrl: 'https://github.com/Itai-Picornell/Portfolio-Itai-PIcornell',
        liveUrl: 'https://portfolio.itaipicornell.com',
    },
]
