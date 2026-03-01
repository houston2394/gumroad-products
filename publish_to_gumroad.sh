#!/bin/bash

# Usage: GUMROAD_ACCESS_TOKEN="your_token" ./publish_to_gumroad.sh

if [ -z "$GUMROAD_ACCESS_TOKEN" ]; then
  echo "❌ Error: GUMROAD_ACCESS_TOKEN environment variable is not set."
  echo "Please get it from https://app.gumroad.com/settings/advanced"
  echo "Run as: GUMROAD_ACCESS_TOKEN='your_token' ./publish_to_gumroad.sh"
  exit 1
fi

echo "🚀 Creating Gumroad Product: The AI Marketing Engineer Prompt Vault..."

# Create a temporary JSON payload (using jq to properly escape the markdown description)
DESCRIPTION=$(cat Vault_Assets/Gumroad_Sales_Copy.md)

# Call Gumroad API (v2)
curl -s -X POST https://api.gumroad.com/v2/products \
  -H "Authorization: Bearer $GUMROAD_ACCESS_TOKEN" \
  -F "name=The AI Marketing Engineer Prompt Vault" \
  -F "price=4900" \
  -F "description=$DESCRIPTION" \
  -F "file=@Vault_Assets/Prompt_Vault_Database.csv"

echo -e "\n✅ Product creation request sent!"
echo "Check your Gumroad dashboard to verify and publish."
