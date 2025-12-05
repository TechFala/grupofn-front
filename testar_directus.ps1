$headers = @{
    "Authorization" = "Bearer lD0SkWX-oXHnoIIJ3sXTBH6Vs1OU3rP4"
    "Content-Type" = "application/json"
}

# Testar criar um vídeo simples
$video = @{
    titulo = "Teste Video"
    descricao = "Teste"
    url = "https://www.youtube.com/embed/test123"
    duracao_segundos = 100
    ordem_sequencia = 1
    exclusivo_cliente = $false
    status = "ativo"
}

try {
    $body = $video | ConvertTo-Json
    Write-Host "Tentando criar video..." -ForegroundColor Yellow
    Write-Host "Body: $body" -ForegroundColor Gray
    $response = Invoke-RestMethod -Uri "http://135.181.144.117:8055/items/videos" -Method POST -Headers $headers -Body $body
    Write-Host "SUCCESS! Video criado com ID: $($response.data.id)" -ForegroundColor Green
} catch {
    Write-Host "ERRO: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response: $responseBody" -ForegroundColor Red
    }
}

