terraform {
  required_version = "~> 1.17"

  # The landing zone repository creates this bucket.
  backend "s3" {
    bucket       = "itaipicornell-portfolio-tfstate"
    key          = "site/terraform.tfstate"
    region       = "eu-south-2"
    use_lockfile = true
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}
