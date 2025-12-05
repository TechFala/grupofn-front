$headers = @{
    "Authorization" = "Bearer lD0SkWX-oXHnoIIJ3sXTBH6Vs1OU3rP4"
    "Content-Type" = "application/json"
}

$response = Invoke-RestMethod -Uri "http://135.181.144.117:8055/items/videos?limit=20" -Method GET -Headers $headers

Write-Host "Total de videos criados: $($response.data.Count)" -ForegroundColor Cyan
Write-Host ""

foreach ($video in $response.data) {
    Write-Host "- $($video.titulo)" -ForegroundColor Green
    Write-Host "  URL: $($video.url)" -ForegroundColor Gray
    Write-Host ""
}

