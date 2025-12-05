param(
    [string]$DIRECTUS_URL = "http://135.181.144.117:8055",
    [string]$DIRECTUS_TOKEN = "lD0SkWX-oXHnoIIJ3sXTBH6Vs1OU3rP4"
)

$headers = @{
    "Authorization" = "Bearer $DIRECTUS_TOKEN"
    "Content-Type" = "application/json"
}

Write-Host "Criando 12 videos do YouTube..." -ForegroundColor Cyan

$videos = @(
    @{ titulo = "Video 1 - Treinamento Sistema"; descricao = "Treinamento sobre o sistema contabil do Grupo FN."; url = "https://www.youtube.com/embed/a7696S0pxtM"; duracao_segundos = 600; ordem_sequencia = 1; exclusivo_cliente = $false; status = "ativo"; modulo = "Basico" },
    @{ titulo = "Video 2 - Gestao Financeira"; descricao = "Aprenda sobre gestao financeira empresarial."; url = "https://www.youtube.com/embed/LJvBe2D9mGM"; duracao_segundos = 900; ordem_sequencia = 2; exclusivo_cliente = $false; status = "ativo"; modulo = "Basico" },
    @{ titulo = "Video 3 - Emissao de Notas Fiscais"; descricao = "Tutorial completo sobre emissao de notas fiscais."; url = "https://www.youtube.com/embed/dQ2aE3gJmbI"; duracao_segundos = 1200; ordem_sequencia = 3; exclusivo_cliente = $false; status = "ativo"; modulo = "Intermediario" },
    @{ titulo = "Video 4 - Folha de Pagamento"; descricao = "Como gerenciar folha de pagamento de forma eficiente."; url = "https://www.youtube.com/embed/hmppJz7IHp0"; duracao_segundos = 1500; ordem_sequencia = 4; exclusivo_cliente = $false; status = "ativo"; modulo = "Intermediario" },
    @{ titulo = "Video 5 - Relatorios Financeiros"; descricao = "Como gerar e interpretar relatorios financeiros."; url = "https://www.youtube.com/embed/L5MagRESH1s"; duracao_segundos = 1800; ordem_sequencia = 5; exclusivo_cliente = $false; status = "ativo"; modulo = "Avancado" },
    @{ titulo = "Video 6 - Otimizacao Tributaria"; descricao = "Estrategias de otimizacao tributaria para empresas."; url = "https://www.youtube.com/embed/3P3OTeBlWX0"; duracao_segundos = 2000; ordem_sequencia = 6; exclusivo_cliente = $true; status = "ativo"; modulo = "Avancado" },
    @{ titulo = "Video 7 - eSocial Completo"; descricao = "Guia completo sobre o eSocial e suas obrigacoes."; url = "https://www.youtube.com/embed/A_7G6lP6S6k"; duracao_segundos = 2100; ordem_sequencia = 7; exclusivo_cliente = $false; status = "ativo"; modulo = "Fiscal" },
    @{ titulo = "Video 8 - Regime Tributario"; descricao = "Como escolher o melhor regime tributario."; url = "https://www.youtube.com/embed/Dxu6srkCZE8"; duracao_segundos = 1800; ordem_sequencia = 8; exclusivo_cliente = $false; status = "ativo"; modulo = "Fiscal" },
    @{ titulo = "Video 9 - BPO Financeiro"; descricao = "Entenda quando tercerizar processos financeiros faz sentido."; url = "https://www.youtube.com/embed/gBdXIErGRuw"; duracao_segundos = 1500; ordem_sequencia = 9; exclusivo_cliente = $false; status = "ativo"; modulo = "Institucional" },
    @{ titulo = "Video 10 - Onboarding"; descricao = "Guia completo de onboarding para novos clientes."; url = "https://www.youtube.com/embed/J_DDpm58uyI"; duracao_segundos = 1200; ordem_sequencia = 10; exclusivo_cliente = $true; status = "ativo"; modulo = "Onboarding" },
    @{ titulo = "Video 11 - Contabilidade Digital"; descricao = "A transformacao digital na contabilidade."; url = "https://www.youtube.com/embed/8f_9EacKt3Y"; duracao_segundos = 1600; ordem_sequencia = 11; exclusivo_cliente = $false; status = "ativo"; modulo = "Institucional" },
    @{ titulo = "Video 12 - Gestao de Documentos"; descricao = "Como organizar e gerenciar documentos empresariais."; url = "https://www.youtube.com/embed/5YGYZwtDVn8"; duracao_segundos = 1400; ordem_sequencia = 12; exclusivo_cliente = $false; status = "ativo"; modulo = "Basico" }
)

$criados = 0
$erros = 0

foreach ($video in $videos) {
    try {
        $body = $video | ConvertTo-Json
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/videos" -Method POST -Headers $headers -Body $body
        Write-Host "  OK: $($video.titulo)" -ForegroundColor Green
        $criados++
    }
    catch {
        Write-Host "  ERRO: $($video.titulo) - $($_.Exception.Message)" -ForegroundColor Red
        $erros++
    }
}

Write-Host "`nTotal: $criados criados, $erros erros" -ForegroundColor Cyan

