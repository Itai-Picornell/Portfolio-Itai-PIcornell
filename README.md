# Portfolio | Itai Picornell

## About

Personal portfolio built with Vue 3 and Vite, **pre-rendered to static HTML** with vite-ssg (one page per language: English at `/en`, Spanish at `/es`) and hosted on AWS. The pages are stored in a private S3 bucket and served through CloudFront. Deployments are automated with GitHub Actions.

The site has its own AWS account, inside an organization managed with AWS Control Tower. A problem in another project stays in that project, and the organization sets rules that the account cannot change, like blocking public buckets.

## Infrastructure

The application runs on the following AWS services:

| Service | Role |
|---|---|
| **Amazon Route 53** | DNS of `portfolio.itaipicornell.com`, with an `A` alias record to CloudFront. The main domain is in another account and only delegates this subdomain. |
| **Amazon CloudFront** | CDN. Caches and serves the static files from edge locations, enforcing HTTPS-only traffic. A CloudFront Function ([`infra/cloudfront/viewer-request.js`](infra/cloudfront/viewer-request.js)) serves each language from its HTML file (`/en` and `/es`), sends the root to `/en`, and redirects any other form of those addresses with one 301. A second one ([`infra/cloudfront/viewer-response.js`](infra/cloudfront/viewer-response.js)) adds security headers. |
| **AWS WAF** | Firewall in front of CloudFront. Blocks addresses with a bad reputation, common web attacks and too many requests from one IP address. |
| **AWS Certificate Manager (ACM)** | Provides the SSL/TLS certificate attached to CloudFront for HTTPS. Renewal is automatic. |
| **Amazon S3** | Origin storage. Holds the compiled static assets in a private bucket. Public access is blocked — CloudFront reaches S3 through an Origin Access Control (OAC) policy. |

### Infrastructure as code

The [`infra/`](infra) folder describes the AWS account of the site with Terraform: the private bucket, the CloudFront distribution with its firewall and security headers, the DNS zone of its subdomain, the certificate and the role that GitHub uses to publish.

### Architecture Diagram

```mermaid
flowchart LR
    Users[Visitors] -->|DNS query| R53[Route 53]
    Users -->|HTTPS| WAF[AWS WAF]
    R53 -.->|alias| CF
    subgraph Account[AWS account of the portfolio]
        R53
        WAF --> CF[CloudFront<br/>redirects and security headers]
        ACM[ACM certificate] -.-> CF
        CF -->|Origin Access Control| S3[(Private S3 bucket)]
    end
    GH[GitHub Actions] -->|temporary credentials with OIDC| S3
```

## CI/CD Pipeline

### Pull request checks

Every pull request runs [`checks.yml`](.github/workflows/checks.yml), which has no access to AWS:

- **Site** — installs the packages without running their scripts, looks for known vulnerabilities (`npm audit`), builds the site and runs the tests.
- **Infrastructure** — checks the format of the Terraform code and validates it.
- **Security scan** — Checkov looks for insecure settings and gitleaks looks for secrets in the whole history.

### Deployment

Every push to `main` that changes `frontend/` runs [`deploy.yml`](.github/workflows/deploy.yml). It has two separate jobs:

1. **Build** — installs the packages, builds one HTML page per language and runs the tests: language, title, canonical address and redirects of each page. This job runs code from other people, so it has no access to AWS.
2. **Deploy** — gets temporary AWS credentials through **OIDC**, without stored keys. Its role can only change the files of this site and clear its cache, and only from the `main` branch.

The deploy uploads the new files first and deletes the old ones last, so a visitor never gets a page that needs a missing file:

| Files | Browser cache | Reason |
|---|---|---|
| `assets/` (code, styles, fonts and images) | 1 year | Their name changes with their content |
| Photo, icons, `robots.txt`, `sitemap.xml` | 1 hour | Their name never changes |
| HTML pages | None | A new version appears at once. CloudFront keeps a copy until the next deploy |

### Infrastructure changes

[`plan.yml`](.github/workflows/plan.yml) compares the Terraform code with the real account, with a role that can only read. It runs when `infra/` changes, and every Monday to find changes made by hand. The `apply` is always a manual step.

## Run it locally

It needs Node.js 24.15 or newer.

```bash
cd frontend
npm ci
npm run dev
```

`npm run seo:serve` builds the site and serves it with the same redirects as CloudFront, so a local check sees the same as a search engine.

## License

This project is licensed under the [MIT License](LICENSE).
