output "distribution_id" {
  description = "Value for the CLOUDFRONT_DISTRIBUTION_ID secret in GitHub"
  value       = aws_cloudfront_distribution.site.id
}

output "github_deploy_role_arn" {
  description = "Value for the AWS_ROLE_ARN secret in GitHub"
  value       = aws_iam_role.github_deploy.arn
}

output "name_servers" {
  description = "Values of the NS record for portfolio in the zone of itaipicornell.com"
  value       = aws_route53_zone.site.name_servers
}

output "site_address" {
  description = "Address to test the site before the domain moves"
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}
