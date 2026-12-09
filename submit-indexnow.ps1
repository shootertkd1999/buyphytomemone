# Run this PowerShell script AFTER deploying to Vercel to notify Bing & IndexNow immediately.
param(
  [string]$HostDomain = "buyphytomemone.vercel.app",
  [string]$Key = "bb973b77c4464696ab4d109331ab34fa"
)

$urls = @(
  "https://$HostDomain/",
  "https://$HostDomain/what-is-phytomem-one.html",
  "https://$HostDomain/phytomem-ingredients.html",
  "https://$HostDomain/how-phytomem-works.html",
  "https://$HostDomain/phytomem-benefits.html",
  "https://$HostDomain/phytomem-reviews.html",
  "https://$HostDomain/phytomem-pricing.html",
  "https://$HostDomain/phytomem-faq.html",
  "https://$HostDomain/free-guides.html",
  "https://$HostDomain/60-day-money-back-guarantee.html",
  "https://$HostDomain/references.html",
  "https://$HostDomain/about-us.html",
  "https://$HostDomain/blog/",
  "https://$HostDomain/blog/talk-to-your-doctor-before-a-memory-supplement.html",
  "https://$HostDomain/blog/everyday-habits-for-a-sharper-memory.html",
  "https://$HostDomain/blog/berberine-cinnamon-and-your-medication.html"
)

$payload = @{
  host = $HostDomain
  key = $Key
  keyLocation = "https://$HostDomain/$Key.txt"
  urlList = $urls
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "https://api.indexnow.org/indexnow" -ContentType "application/json; charset=utf-8" -Body $payload
Write-Host "Submitted $($urls.Count) URLs to IndexNow for $HostDomain"
