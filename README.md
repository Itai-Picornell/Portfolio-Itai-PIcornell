# Portfolio | Itai Picornell

## About

Personal portfolio built with Vue 3 and Vite, **pre-rendered to static HTML** with vite-ssg (one page per language: English at `/`, Spanish at `/es`) and hosted on AWS. The pages are stored in a private S3 bucket and served through CloudFront. Deployments are automated with GitHub Actions.

## Infrastructure

The application runs on the following AWS services:

| Service | Role |
|---|---|
| **Amazon Route 53** | DNS management. Points the custom domain to the CloudFront distribution via an `A` alias record. |
| **Amazon CloudFront** | CDN. Caches and serves the static files from edge locations, enforcing HTTPS-only traffic. A CloudFront Function ([`infra/cloudfront/viewer-request.js`](infra/cloudfront/viewer-request.js)) serves each language from its HTML file (`/en` and `/es`), sends the root to `/en`, and redirects any other form of those addresses with one 301. It is published manually, not by the pipeline. |
| **AWS Certificate Manager (ACM)** | Provides the SSL/TLS certificate attached to CloudFront for HTTPS. Renewal is automatic. |
| **Amazon S3** | Origin storage. Holds the compiled static assets in a private bucket. Public access is blocked — CloudFront reaches S3 through an Origin Access Control (OAC) policy. |

### Infrastructure as code

The [`infra/`](infra) folder describes the AWS account of the site with Terraform: the private bucket, the CloudFront distribution with its firewall and security headers, the DNS zone of its subdomain, the certificate and the role that GitHub uses to publish. The site is moving to that account step by step, with no downtime.

### Architecture Diagram

```mermaid
flowchart LR
    Users["End Users"]
    R53["Route 53\n(DNS)"]
    CF["CloudFront\n(CDN + HTTPS)"]
    ACM["ACM\n(TLS Certificate)"]
    S3["S3\n(Private Origin)"]

    Users -->|"HTTPS Request"| R53
    R53 -->|"A Alias"| CF
    ACM -.->|"Certificate"| CF
    CF -->|"Origin Fetch (OAC)"| S3
```

## CI/CD Pipeline

### Pull request checks

Every pull request runs [`checks.yml`](.github/workflows/checks.yml), which has no access to AWS:

- **Site** — installs the packages without running their scripts, looks for known vulnerabilities (`npm audit`), builds the site and runs the tests.
- **Infrastructure** — checks the format of the Terraform code and validates it.
- **Security scan** — Checkov looks for insecure settings and gitleaks looks for secrets in the whole history.

### Deployment

A GitHub Actions workflow runs on every push to `main` that changes files in `frontend/` or `.github/`. It does the following:

1. **Checkout** — Clones the repository.
2. **Setup Node.js 24** — Configures the runtime with npm cache from `package-lock.json`.
3. **Install dependencies** — Runs `npm ci` for a clean, reproducible install.
4. **Build** — Pre-renders each language to static HTML and compiles fingerprinted assets (`npm run build`).
5. **Test** — `npm test` checks the CloudFront Function's rewrites and redirects, and that each built page has the right language, title, canonical URL and robots tag. Nothing is uploaded if it fails.
6. **AWS authentication** — Assumes an IAM role through **OIDC**: GitHub exchanges a signed token for temporary credentials, so no long-lived AWS keys are stored.
7. **Upload to S3** — Fingerprinted files in `assets/` (JS, CSS, fonts, images) get a 1-year `immutable` cache header. Files without a hash in their name (the photo, favicons, `robots.txt`, `sitemap.xml`) get a 1-hour cache, so a change shows up quickly.
8. **Upload the HTML** — Deployed separately with `no-cache` headers so browsers always fetch the latest version. Only then are obsolete assets deleted, so a visitor never gets an HTML page that points to deleted files.
9. **Invalidate CloudFront cache** — Issues a full invalidation (`/*`) so updated content is served from all edge locations.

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
