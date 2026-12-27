# Only the subdomain of this site. The zone of itaipicornell.com stays in the management account and points here.
resource "aws_route53_zone" "site" {
  #checkov:skip=CKV2_AWS_38:DNSSEC needs a KMS key that costs 1 USD a month
  #checkov:skip=CKV2_AWS_39:Query logs cost money and nobody would read them
  name    = "portfolio.itaipicornell.com"
  comment = "Portfolio"

  # A new zone gets other name servers, and the site would stop working until the main zone has them
  lifecycle {
    prevent_destroy = true
  }
}

# The site that is still in the management account. The next step of the migration changes it to the new distribution.
resource "aws_route53_record" "site" {
  zone_id = aws_route53_zone.site.zone_id
  name    = aws_route53_zone.site.name
  type    = "A"

  alias {
    name                   = "d2ws04g554gmm2.cloudfront.net"
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id # The same for every distribution
    evaluate_target_health = false
  }
}

# Proves to Google that the site has the same owner.
resource "aws_route53_record" "google_verification" {
  zone_id = aws_route53_zone.site.zone_id
  name    = aws_route53_zone.site.name
  type    = "TXT"
  ttl     = 300
  records = ["google-site-verification=7YRnugj3c8on0X-oxuAe0pwBcsBfcw8VxcJVyP9wWOk"]
}

# CloudFront only accepts certificates from us-east-1. ACM renews this one without any work.
resource "aws_acm_certificate" "site" {
  region = "us-east-1"

  domain_name       = aws_route53_zone.site.name
  validation_method = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "certificate" {
  for_each = {
    for option in aws_acm_certificate.site.domain_validation_options : option.domain_name => option
  }

  zone_id = aws_route53_zone.site.zone_id
  name    = each.value.resource_record_name
  type    = each.value.resource_record_type
  ttl     = 300
  records = [each.value.resource_record_value]
}

# Waits until ACM has checked the domain. CloudFront does not accept a pending certificate.
resource "aws_acm_certificate_validation" "site" {
  region = "us-east-1"

  certificate_arn         = aws_acm_certificate.site.arn
  validation_record_fqdns = [for record in aws_route53_record.certificate : record.fqdn]
}
