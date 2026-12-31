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
            en: 'AWS organization with several accounts, built with Control Tower and managed with Terraform. Separate accounts keep a problem in one project away from the others. Access is through IAM Identity Center with MFA, with no IAM users or access keys. Common rules limit the Regions that projects can use and block public S3 buckets, and the activity of every account is logged in a separate one. Every change goes through security checks in a pull request, and every week a pipeline checks that the code matches what is running in AWS.',
            es: 'Organización de AWS con varias cuentas, montada con Control Tower y gestionada con Terraform. Separar los proyectos por cuentas hace que un fallo en uno no afecte a los demás. El acceso es con IAM Identity Center y MFA, sin usuarios IAM ni claves de acceso. Unas reglas comunes limitan las regiones que pueden usar los proyectos e impiden los buckets públicos, y la actividad de todas las cuentas queda registrada en una cuenta aparte. Cada cambio pasa controles de seguridad en una pull request, y cada semana un pipeline comprueba que el código coincide con lo que hay en AWS.',
        },
        image: landingZoneDiagram,
        imageWidth: 2022,
        imageHeight: 1616,
        technologies: ['Control Tower', 'Organizations', 'IAM Identity Center', 'CloudTrail', 'AWS Config', 'IAM Access Analyzer', 'AWS Budgets', 'Terraform', 'GitHub Actions'],
        githubUrl: 'https://github.com/Itai-Picornell/aws-landing-zone',
    },
    {
        id: 3,
        title: {
            en: 'Family Hub',
            es: 'Family Hub',
        },
        description: {
            en: 'AI family assistant, serverless on AWS. You talk to it on Slack in natural language, and it also understands photos of receipts and voice notes. Amazon Bedrock (Claude) reads the message and decides which action to run to save expenses, events, shopping items or notes in DynamoDB. With EventBridge Scheduler, it sends a reminder of the day\'s events every morning and a weekly summary on Sundays. It also has a web app that can be installed on the phone, with charts, a spending forecast and Amazon Cognito sign-in. Every Slack message is verified with a signature (HMAC), secrets are encrypted, and each function has its own role with limited permissions.',
            es: 'Asistente familiar con IA, serverless en AWS. Se le habla por Slack con lenguaje natural, y también entiende fotos de tickets y notas de voz. Amazon Bedrock (Claude) interpreta el mensaje y decide qué acción ejecutar para guardar gastos, eventos, compras o notas en DynamoDB. Con EventBridge Scheduler, cada mañana recuerda los eventos del día y los domingos envía un resumen de la semana. También tiene una web que se instala en el móvil, con gráficos, previsión de gasto e inicio de sesión con Amazon Cognito. Cada mensaje de Slack se verifica con una firma (HMAC), los secretos van cifrados y cada función tiene su propio rol con permisos limitados.',
        },
        image: familyHubDiagram,
        imageWidth: 1955,
        imageHeight: 1656,
        technologies: ['Lambda', 'API Gateway', 'DynamoDB', 'Bedrock', 'Transcribe', 'Cognito', 'S3', 'CloudFront', 'Route 53', 'ACM', 'EventBridge', 'Parameter Store', 'KMS', 'CloudWatch', 'GitHub Actions'],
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
            en: 'Official website of my band, Gienco, with a shop and a custom CMS, serverless on AWS. From the CMS, the band manages orders, products, photos and texts without touching code. It has a security panel that reads the CloudWatch logs and shows what happened and who did it, with filters and charts. Six alarms send an email about unauthorized access attempts, errors or unusual price changes. The website and the CMS use separate APIs, each of the 11 Lambda functions has its own role, and AWS WAF protects both sites. The infrastructure is written with Terraform, and GitHub Actions publishes the code after security checks, with no stored access keys.',
            es: 'Web oficial de mi grupo de música, Gienco, con tienda y un CMS propio, serverless en AWS. Desde el CMS, el grupo gestiona pedidos, productos, fotos y textos sin tocar código. Incluye un panel de seguridad que lee los registros de CloudWatch y muestra qué ha pasado y quién lo ha hecho, con filtros y gráficos. Seis alarmas avisan por correo de intentos de acceso sin permiso, errores o cambios de precio sospechosos. La web y el CMS usan APIs separadas, cada una de las 11 Lambdas tiene su propio rol y AWS WAF protege las dos webs. La infraestructura está escrita con Terraform, y el código se publica con GitHub Actions después de pasar controles de seguridad, sin claves de acceso guardadas.',
        },
        image: giencoDiagram,
        imageWidth: 2535,
        imageHeight: 1557,
        technologies: ['CloudFront', 'AWS WAF', 'S3', 'API Gateway', 'Lambda', 'DynamoDB', 'Cognito', 'Amazon SES', 'CloudWatch', 'Amazon SNS', 'ACM', 'Route 53', 'Cloudflare', 'Terraform', 'GitHub Actions'],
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
            en: 'This website: bilingual, with static pages built with Vue 3 and Vite. It is served from a private S3 bucket through CloudFront and AWS WAF, in its own AWS account, and a content security policy (CSP) blocks scripts from other sites. The infrastructure is written with Terraform. GitHub Actions checks every change and publishes it with temporary credentials (OIDC) and a role that can only publish the site.',
            es: 'Esta misma web: bilingüe, con páginas estáticas hechas con Vue 3 y Vite. Se sirve desde un bucket privado de S3 con CloudFront y AWS WAF, en su propia cuenta de AWS, y una política de seguridad de contenido (CSP) bloquea los scripts de otras webs. La infraestructura está escrita con Terraform. GitHub Actions comprueba cada cambio y lo publica con credenciales temporales (OIDC) y un rol que solo puede publicar la web.',
        },
        image: portfolioDiagram,
        imageWidth: 1747,
        imageHeight: 892,
        technologies: ['Route 53', 'CloudFront', 'AWS WAF', 'ACM', 'S3', 'Terraform', 'GitHub Actions'],
        githubUrl: 'https://github.com/Itai-Picornell/Portfolio-Itai-PIcornell',
        liveUrl: 'https://portfolio.itaipicornell.com',
    },
]
