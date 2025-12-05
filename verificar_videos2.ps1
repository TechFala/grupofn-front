$headers = @{
    "Authorization" = "Bearer lD0SkWX-oXHnoIIJ3sXTBH6Vs1OU3rP4"
    "Content-Type" = "application/json"
}

try {
    $response = Invoke-RestMethod -Uri "http://135.181.144.117:8055/items/videos" -Method GET -Headers $headers
    Write-Host "Status: $($response | ConvertTo-Json -Depth 1)" -ForegroundColor Cyan
    if ($response.data) {
        Write-Host "Total de videos: $($response.data.Count)" -ForegroundColor Green
        foreach ($video in $response.data) {
            Write-Host "- $($video.titulo)" -ForegroundColor Yellow
        }
    } else {
        Write-Host "Estrutura da resposta: $($response | ConvertTo-Json -Depth 3)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "Erro: $($_.Exception.Message)" -ForegroundColor Red
}

