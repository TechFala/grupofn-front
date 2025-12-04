$headers = @{
    "Authorization" = "Bearer dfBcHS4JZ1Jib4wgwzhXlEuvH9PckTRC"
    "Content-Type"  = "application/json"
}

$collections = @(
    @{ collection = "onboarding_docs"; meta = @{ icon = "description"; note = "Documentos de Onboarding" } },
    @{ collection = "upload_tokens"; meta = @{ icon = "link"; note = "Links Públicos" } },
    @{ collection = "avisos_clientes"; meta = @{ icon = "notifications"; note = "Notificações" } }
)

foreach ($col in $collections) {
    $body = @{
        collection = $col.collection
        schema     = @{}
        meta       = $col.meta
    } | ConvertTo-Json -Depth 10

    try {
        $response = Invoke-RestMethod -Uri "http://135.181.144.117:8055/collections" -Method Post -Headers $headers -Body $body
        Write-Host "Collection $($col.collection) criada com sucesso."
    }
    catch {
        Write-Host "Erro ao criar $($col.collection): $($_.Exception.Message)"
        try {
            $stream = $_.Exception.Response.GetResponseStream()
            $reader = New-Object System.IO.StreamReader($stream)
            Write-Host $reader.ReadToEnd()
        }
        catch {
            Write-Host "Não foi possível ler o corpo do erro."
        }
    }
}
