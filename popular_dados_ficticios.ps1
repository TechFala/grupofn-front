# Script para popular dados fictícios no Directus
# FAQs, Artigos, Vídeos e Questionários

param(
    [string]$DIRECTUS_URL = "http://135.181.144.117:8055",
    [string]$DIRECTUS_TOKEN = ""
)

if (-not $DIRECTUS_TOKEN) {
    Write-Host "❌ Erro: DIRECTUS_TOKEN é obrigatório" -ForegroundColor Red
    Write-Host "   Use: .\popular_dados_ficticios.ps1 -DIRECTUS_TOKEN 'seu-token-aqui'" -ForegroundColor Yellow
    exit 1
}

$headers = @{
    "Authorization" = "Bearer $DIRECTUS_TOKEN"
    "Content-Type" = "application/json"
}

Write-Host "`n🚀 Populando dados fictícios no Directus..." -ForegroundColor Cyan
Write-Host "   URL: $DIRECTUS_URL`n" -ForegroundColor Gray

# ============================================
# 1. POPULAR VÍDEOS DO YOUTUBE
# ============================================
Write-Host "📹 Criando vídeos do YouTube..." -ForegroundColor Yellow

$videos = @(
    @{
        titulo = "Vídeo 1 - Treinamento Sistema"
        descricao = "Treinamento sobre o sistema contábil do Grupo FN."
        url = "https://www.youtube.com/embed/a7696S0pxtM"
        duracao_segundos = 600
        ordem_sequencia = 1
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Básico"
    },
    @{
        titulo = "Vídeo 2 - Gestão Financeira"
        descricao = "Aprenda sobre gestão financeira empresarial."
        url = "https://www.youtube.com/embed/LJvBe2D9mGM"
        duracao_segundos = 900
        ordem_sequencia = 2
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Básico"
    },
    @{
        titulo = "Vídeo 3 - Emissão de Notas Fiscais"
        descricao = "Tutorial completo sobre emissão de notas fiscais."
        url = "https://www.youtube.com/embed/dQ2aE3gJmbI"
        duracao_segundos = 1200
        ordem_sequencia = 3
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Intermediário"
    },
    @{
        titulo = "Vídeo 4 - Folha de Pagamento"
        descricao = "Como gerenciar folha de pagamento de forma eficiente."
        url = "https://www.youtube.com/embed/hmppJz7IHp0"
        duracao_segundos = 1500
        ordem_sequencia = 4
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Intermediário"
    },
    @{
        titulo = "Vídeo 5 - Relatórios Financeiros"
        descricao = "Como gerar e interpretar relatórios financeiros."
        url = "https://www.youtube.com/embed/L5MagRESH1s"
        duracao_segundos = 1800
        ordem_sequencia = 5
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Avançado"
    },
    @{
        titulo = "Vídeo 6 - Otimização Tributária"
        descricao = "Estratégias de otimização tributária para empresas."
        url = "https://www.youtube.com/embed/3P3OTeBlWX0"
        duracao_segundos = 2000
        ordem_sequencia = 6
        exclusivo_cliente = $true
        status = "ativo"
        modulo = "Avançado"
    },
    @{
        titulo = "Vídeo 7 - eSocial Completo"
        descricao = "Guia completo sobre o eSocial e suas obrigações."
        url = "https://www.youtube.com/embed/A_7G6lP6S6k"
        duracao_segundos = 2100
        ordem_sequencia = 7
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Fiscal"
    },
    @{
        titulo = "Vídeo 8 - Regime Tributário"
        descricao = "Como escolher o melhor regime tributário."
        url = "https://www.youtube.com/embed/Dxu6srkCZE8"
        duracao_segundos = 1800
        ordem_sequencia = 8
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Fiscal"
    },
    @{
        titulo = "Vídeo 9 - BPO Financeiro"
        descricao = "Entenda quando terceirizar processos financeiros faz sentido."
        url = "https://www.youtube.com/embed/gBdXIErGRuw"
        duracao_segundos = 1500
        ordem_sequencia = 9
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Institucional"
    },
    @{
        titulo = "Vídeo 10 - Onboarding"
        descricao = "Guia completo de onboarding para novos clientes."
        url = "https://www.youtube.com/embed/J_DDpm58uyI"
        duracao_segundos = 1200
        ordem_sequencia = 10
        exclusivo_cliente = $true
        status = "ativo"
        modulo = "Onboarding"
    },
    @{
        titulo = "Vídeo 11 - Contabilidade Digital"
        descricao = "A transformação digital na contabilidade."
        url = "https://www.youtube.com/embed/8f_9EacKt3Y"
        duracao_segundos = 1600
        ordem_sequencia = 11
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Institucional"
    },
    @{
        titulo = "Vídeo 12 - Gestão de Documentos"
        descricao = "Como organizar e gerenciar documentos empresariais."
        url = "https://www.youtube.com/embed/5YGYZwtDVn8"
        duracao_segundos = 1400
        ordem_sequencia = 12
        exclusivo_cliente = $false
        status = "ativo"
        modulo = "Básico"
    }
)

$videoIds = @()
foreach ($video in $videos) {
    try {
        $body = $video | ConvertTo-Json
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/videos" -Method POST -Headers $headers -Body $body
        $videoIds += $response.data.id
        Write-Host "  ✅ Vídeo criado: $($video.titulo)" -ForegroundColor Green
    }
    catch {
        Write-Host "  ⚠️  Erro ao criar vídeo '$($video.titulo)': $($_.Exception.Message)" -ForegroundColor Yellow
    }
}

# ============================================
# 2. POPULAR FAQs FICTÍCIAS
# ============================================
Write-Host "`n❓ Criando FAQs fictícias..." -ForegroundColor Yellow

$faqs = @(
    @{
        pergunta = "Como faço para acessar minha conta?"
        resposta = "Para acessar sua conta, vá até a página de login e insira seu email e senha. Se você esqueceu sua senha, clique em 'Esqueci minha senha' para recuperá-la."
        video_id = $null
        minutagem = $null
        ordem = 1
        ativo = $true
    },
    @{
        pergunta = "Como emitir uma nota fiscal?"
        resposta = "Para emitir uma nota fiscal, acesse o menu 'Notas Fiscais' e clique em 'Nova Nota Fiscal'. Preencha os dados necessários e clique em 'Emitir'. O sistema gerará automaticamente a nota fiscal eletrônica."
        video_id = if ($videoIds.Count -gt 2) { $videoIds[2] } else { $null }
        minutagem = "02:30"
        ordem = 2
        ativo = $true
    },
    @{
        pergunta = "O que fazer se esqueci minha senha?"
        resposta = "Na tela de login, clique em 'Esqueci minha senha' e informe seu email cadastrado. Você receberá um link por email para redefinir sua senha. O link expira em 24 horas."
        video_id = $null
        minutagem = $null
        ordem = 3
        ativo = $true
    },
    @{
        pergunta = "Como visualizar meus relatórios financeiros?"
        resposta = "Acesse o menu 'Relatórios' e selecione o tipo de relatório desejado. Você pode filtrar por período, categoria e exportar em PDF ou Excel."
        video_id = if ($videoIds.Count -gt 4) { $videoIds[4] } else { $null }
        minutagem = "05:15"
        ordem = 4
        ativo = $true
    },
    @{
        pergunta = "Como atualizar meus dados cadastrais?"
        resposta = "Acesse 'Meu Perfil' no menu superior e clique em 'Editar'. Você pode atualizar seus dados pessoais, de contato e da empresa. Lembre-se de salvar as alterações."
        video_id = $null
        minutagem = $null
        ordem = 5
        ativo = $true
    },
    @{
        pergunta = "O sistema funciona em dispositivos móveis?"
        resposta = "Sim! Nossa plataforma é totalmente responsiva e funciona perfeitamente em smartphones e tablets. Você pode acessar todas as funcionalidades principais pelo navegador móvel."
        video_id = $null
        minutagem = $null
        ordem = 6
        ativo = $true
    },
    @{
        pergunta = "Como entrar em contato com o suporte?"
        resposta = "Você pode entrar em contato conosco através do WhatsApp, email ou pelo chat online disponível na plataforma. Nosso horário de atendimento é de segunda a sexta, das 8h às 18h."
        video_id = $null
        minutagem = $null
        ordem = 7
        ativo = $true
    },
    @{
        pergunta = "Como fazer upload de documentos?"
        resposta = "Acesse a seção 'Documentos' e clique em 'Enviar Documento'. Selecione o arquivo e preencha as informações solicitadas. O documento será analisado pela nossa equipe."
        video_id = if ($videoIds.Count -gt 11) { $videoIds[11] } else { $null }
        minutagem = "03:00"
        ordem = 8
        ativo = $true
    }
)

foreach ($faq in $faqs) {
    try {
        # Remover video_id se for null
        $faqToSend = $faq.Clone()
        if ($null -eq $faqToSend.video_id) {
            $faqToSend.Remove('video_id')
        }
        $body = $faqToSend | ConvertTo-Json
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/perguntas_frequentes" -Method POST -Headers $headers -Body $body
        Write-Host "  ✅ FAQ criada: $($faq.pergunta)" -ForegroundColor Green
    }
    catch {
        Write-Host "  ⚠️  Erro ao criar FAQ '$($faq.pergunta)': $($_.Exception.Message)" -ForegroundColor Yellow
    }
}

# ============================================
# 3. POPULAR ARTIGOS FICTÍCIOS (com conteúdo simplificado)
# ============================================
Write-Host "`n📝 Criando artigos fictícios..." -ForegroundColor Yellow

$artigos = @(
    @{
        titulo = "5 Dicas Essenciais para Gestão Financeira Empresarial"
        conteudo = "<h1>5 Dicas Essenciais para Gestão Financeira Empresarial</h1><p>A gestão financeira é um dos pilares fundamentais para o sucesso de qualquer empresa. Neste artigo, apresentamos 5 dicas essenciais que vão ajudar você a manter as finanças da sua empresa em ordem.</p><h2>1. Mantenha um Controle Rigoroso de Entradas e Saídas</h2><p>O primeiro passo para uma boa gestão financeira é ter controle total sobre todas as movimentações financeiras da empresa. Utilize sistemas de gestão que permitam registrar todas as receitas e despesas de forma organizada.</p><h2>2. Planeje o Fluxo de Caixa</h2><p>O planejamento do fluxo de caixa é crucial para evitar surpresas desagradáveis. Projete suas receitas e despesas para os próximos meses e mantenha uma reserva de emergência.</p><h2>3. Automatize Processos</h2><p>A automação de processos financeiros reduz erros e economiza tempo. Utilize ferramentas que integrem contabilidade, folha de pagamento e emissão de notas fiscais.</p><h2>4. Monitore Indicadores Financeiros</h2><p>Acompanhe regularmente indicadores como margem de lucro, ponto de equilíbrio e rentabilidade. Esses dados são essenciais para tomada de decisões estratégicas.</p><h2>5. Conte com Profissionais Especializados</h2><p>Uma contabilidade de qualidade faz toda a diferença. Conte com profissionais especializados que possam orientar sua empresa nas melhores práticas fiscais e contábeis.</p><p><em>Este conteúdo é editável através do sistema de gestão de conteúdo.</em></p>"
        categoria = "treinamento"
        exclusivo_cliente = $false
        status = "ativo"
        visualizacoes = 0
    },
    @{
        titulo = "Entenda o Novo eSocial: Guia Completo 2025"
        conteudo = "<h1>Entenda o Novo eSocial: Guia Completo 2025</h1><p>O eSocial é uma obrigação fiscal que unifica o envio de informações trabalhistas, previdenciárias e fiscais. Neste guia completo, explicamos tudo que você precisa saber sobre o eSocial em 2025.</p><h2>O que é o eSocial?</h2><p>O eSocial é um sistema do governo federal que centraliza o envio de informações sobre trabalhadores e empresas. Ele substitui diversos documentos que antes eram enviados separadamente.</p><h2>Principais Mudanças em 2025</h2><p>Este ano, o eSocial passou por algumas atualizações importantes:</p><ul><li>Nova interface: Sistema mais intuitivo e fácil de usar</li><li>Prazos ajustados: Alguns eventos têm novos prazos de envio</li><li>Validações aprimoradas: Sistema mais rigoroso na validação de dados</li></ul><h2>Como o Grupo FN Pode Ajudar</h2><p>Nossa equipe está sempre atualizada sobre as mudanças no eSocial e pode ajudar sua empresa a:</p><ul><li>Enviar os eventos corretamente</li><li>Cumprir todos os prazos</li><li>Evitar multas e penalidades</li><li>Otimizar o processo de envio</li></ul><p><em>Este conteúdo é editável através do sistema de gestão de conteúdo.</em></p>"
        categoria = "institucional"
        exclusivo_cliente = $false
        status = "ativo"
        visualizacoes = 0
    },
    @{
        titulo = "Como Escolher o Melhor Regime Tributário para sua Empresa"
        conteudo = "<h1>Como Escolher o Melhor Regime Tributário para sua Empresa</h1><p>A escolha do regime tributário é uma das decisões mais importantes para uma empresa. Ela impacta diretamente na carga tributária e na forma como a empresa será tributada.</p><h2>Principais Regimes Tributários</h2><h3>Simples Nacional</h3><p>Ideal para micro e pequenas empresas, o Simples Nacional unifica diversos impostos em uma única guia de pagamento.</p><p><strong>Vantagens:</strong></p><ul><li>Facilidade de pagamento</li><li>Menor carga tributária para pequenas empresas</li><li>Menos burocracia</li></ul><p><strong>Desvantagens:</strong></p><ul><li>Limite de faturamento</li><li>Algumas atividades não podem optar</li></ul><h3>Lucro Presumido</h3><p>No Lucro Presumido, a Receita Federal presume um percentual de lucro sobre o faturamento.</p><p><strong>Vantagens:</strong></p><ul><li>Previsibilidade nos cálculos</li><li>Menor complexidade que o Lucro Real</li></ul><p><strong>Desvantagens:</strong></p><ul><li>Pode não ser o mais vantajoso para empresas com baixa margem</li></ul><h3>Lucro Real</h3><p>No Lucro Real, a tributação é calculada sobre o lucro efetivo da empresa.</p><p><strong>Vantagens:</strong></p><ul><li>Mais justo para empresas com margens variáveis</li><li>Permite compensação de prejuízos</li></ul><p><strong>Desvantagens:</strong></p><ul><li>Maior complexidade</li><li>Necessita de contabilidade mais detalhada</li></ul><h2>Como Decidir?</h2><p>A escolha do regime tributário deve ser feita com base em:</p><ol><li>Faturamento da empresa</li><li>Margem de lucro</li><li>Tipo de atividade</li><li>Projeções futuras</li></ol><p>Consulte sempre um contador especializado para fazer a melhor escolha.</p><p><em>Este conteúdo é editável através do sistema de gestão de conteúdo.</em></p>"
        categoria = "treinamento"
        exclusivo_cliente = $false
        status = "ativo"
        visualizacoes = 0
    },
    @{
        titulo = "BPO Financeiro: Quando Terceirizar Faz Sentido"
        conteudo = "<h1>BPO Financeiro: Quando Terceirizar Faz Sentido</h1><p>O BPO Financeiro e a tercerizacao de processos financeiros e contabeis. Mas quando faz sentido tercerizar essas atividades?</p><h2>O que é BPO Financeiro?</h2><p>BPO Financeiro é quando uma empresa contrata outra empresa especializada para cuidar de processos financeiros e contábeis, como:</p><ul><li>Contabilidade geral</li><li>Folha de pagamento</li><li>Apuração de impostos</li><li>Relatórios gerenciais</li><li>Conciliação bancária</li></ul><h2>Quando Terceirizar Faz Sentido?</h2><h3>1. Foco no Negócio Principal</h3><p>Quando a gestão financeira está consumindo muito tempo da equipe, terceirizar permite que você foque no que realmente importa: fazer sua empresa crescer.</p><h3>2. Falta de Expertise</h3><p>Processos financeiros e contábeis são complexos e exigem conhecimento especializado. Terceirizar garante que profissionais qualificados estejam cuidando dessas áreas.</p><h3>3. Redução de Custos</h3><p>Manter uma equipe interna de contabilidade pode ser mais caro do que terceirizar, especialmente para pequenas e médias empresas.</p><h3>4. Compliance e Segurança</h3><p>Empresas especializadas em BPO Financeiro estão sempre atualizadas com as mudanças na legislação, reduzindo riscos de multas e penalidades.</p><h2>Benefícios do BPO Financeiro do Grupo FN</h2><ul><li>Equipe especializada e atualizada</li><li>Tecnologia de ponta</li><li>Redução de custos</li><li>Maior segurança e compliance</li><li>Relatórios gerenciais detalhados</li></ul><p><em>Este conteúdo é editável através do sistema de gestão de conteúdo.</em></p>"
        categoria = "institucional"
        exclusivo_cliente = $false
        status = "ativo"
        visualizacoes = 0
    },
    @{
        titulo = "Guia Completo de Onboarding para Novos Clientes"
        conteudo = "<h1>Guia Completo de Onboarding para Novos Clientes</h1><p>Bem-vindo ao Grupo FN! Este guia vai te ajudar a entender todo o processo de onboarding e o que esperar nos primeiros dias como nosso cliente.</p><h2>O que é o Onboarding?</h2><p>O onboarding é o processo de integração de novos clientes ao Grupo FN. Durante esse período, nossa equipe trabalha para:</p><ul><li>Coletar todas as informações necessárias</li><li>Configurar sua conta no sistema</li><li>Realizar treinamentos iniciais</li><li>Estabelecer os processos de trabalho</li></ul><h2>Etapas do Onboarding</h2><h3>1. Reunião de Implementação</h3><p>Na primeira reunião, vamos conhecer sua empresa, entender suas necessidades e alinhar expectativas.</p><h3>2. Coleta de Documentos</h3><p>Você precisará enviar alguns documentos importantes. Nossa equipe vai te orientar sobre quais documentos são necessários.</p><h3>3. Configuração do Sistema</h3><p>Nossa equipe técnica vai configurar seu acesso ao sistema e personalizar as funcionalidades de acordo com suas necessidades.</p><h3>4. Treinamento</h3><p>Você e sua equipe receberão treinamento completo sobre como usar a plataforma e aproveitar todos os recursos disponíveis.</p><h3>5. Acompanhamento</h3><p>Durante os primeiros meses, nossa equipe de Sucesso do Cliente vai acompanhar de perto para garantir que tudo esteja funcionando perfeitamente.</p><h2>Dúvidas?</h2><p>Nossa equipe está sempre disponível para ajudar. Entre em contato através do chat, WhatsApp ou email.</p><p><em>Este conteúdo é editável através do sistema de gestão de conteúdo.</em></p>"
        categoria = "onboarding"
        exclusivo_cliente = $true
        status = "ativo"
        visualizacoes = 0
    }
)

foreach ($artigo in $artigos) {
    try {
        $body = $artigo | ConvertTo-Json -Depth 10
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/artigos" -Method POST -Headers $headers -Body $body
        Write-Host "  ✅ Artigo criado: $($artigo.titulo)" -ForegroundColor Green
    }
    catch {
        Write-Host "  ⚠️  Erro ao criar artigo '$($artigo.titulo)': $($_.Exception.Message)" -ForegroundColor Yellow
    }
}

# ============================================
# 4. POPULAR QUESTIONÁRIO FICTÍCIO
# ============================================
Write-Host "`n📋 Criando questionário fictício..." -ForegroundColor Yellow

try {
    # Criar questionário
    $questionario = @{
        nome = "Questionário de Simulação - Padrão"
        tipo = "simulacao_prospect"
        status = "ativo"
        descricao = "Questionário padrão para simulação de planos"
    }
    
    $body = $questionario | ConvertTo-Json
    $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/questionarios" -Method POST -Headers $headers -Body $body
    $questionarioId = $response.data.id
    Write-Host "  ✅ Questionário criado (ID: $questionarioId)" -ForegroundColor Green
    
    # Criar perguntas
    $perguntas = @(
        @{
            questionario_id = $questionarioId
            campo = "temCnpj"
            pergunta = "Você já possui CNPJ?"
            tipo = "escolha-unica"
            obrigatorio = $true
            ordem = 1
            placeholder = ""
        },
        @{
            questionario_id = $questionarioId
            campo = "vaiAbrirEmpresa"
            pergunta = "Você vai abrir uma empresa?"
            tipo = "escolha-unica"
            obrigatorio = $true
            ordem = 2
            placeholder = ""
        },
        @{
            questionario_id = $questionarioId
            campo = "trocarContador"
            pergunta = "Você está pensando em trocar de contador?"
            tipo = "escolha-unica"
            obrigatorio = $true
            ordem = 3
            placeholder = ""
        },
        @{
            questionario_id = $questionarioId
            campo = "cnae"
            pergunta = "Qual é o CNAE principal da sua empresa?"
            tipo = "texto"
            obrigatorio = $true
            ordem = 4
            placeholder = "Ex: 6201-5/00"
        },
        @{
            questionario_id = $questionarioId
            campo = "faturamento"
            pergunta = "Qual é o faturamento mensal aproximado?"
            tipo = "numero"
            obrigatorio = $true
            ordem = 5
            placeholder = "Ex: 50000"
        },
        @{
            questionario_id = $questionarioId
            campo = "regimeTributario"
            pergunta = "Qual é o regime tributário atual ou desejado?"
            tipo = "escolha-unica"
            obrigatorio = $true
            ordem = 6
            placeholder = ""
        },
        @{
            questionario_id = $questionarioId
            campo = "quantidadeFuncionarios"
            pergunta = "Quantos funcionários sua empresa possui ou terá?"
            tipo = "numero"
            obrigatorio = $true
            ordem = 7
            placeholder = "Ex: 5"
        }
    )
    
    foreach ($pergunta in $perguntas) {
        try {
            $body = $pergunta | ConvertTo-Json
            $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/items/perguntas" -Method POST -Headers $headers -Body $body
            Write-Host "  ✅ Pergunta criada: $($pergunta.pergunta)" -ForegroundColor Green
            
            # Criar opções de resposta para perguntas de escolha única
            if ($pergunta.tipo -eq "escolha-unica") {
                $opcoes = @()
                
                if ($pergunta.campo -eq "temCnpj") {
                    $opcoes = @("Sim", "Não")
                }
                elseif ($pergunta.campo -eq "vaiAbrirEmpresa") {
                    $opcoes = @("Sim", "Não", "Já tenho empresa")
                }
                elseif ($pergunta.campo -eq "trocarContador") {
                    $opcoes = @("Sim", "Não", "Não tenho contador")
                }
                elseif ($pergunta.campo -eq "regimeTributario") {
                    $opcoes = @("Simples Nacional", "Lucro Presumido", "Lucro Real", "Não sei")
                }
                
                foreach ($opcao in $opcoes) {
                    try {
                        $opcaoData = @{
                            pergunta_id = $response.data.id
                            texto = $opcao
                            valor = $opcao.ToLower().Replace(" ", "_")
                            ordem = $opcoes.IndexOf($opcao) + 1
                        }
                        $body = $opcaoData | ConvertTo-Json
                        Invoke-RestMethod -Uri "$DIRECTUS_URL/items/opcoes_resposta" -Method POST -Headers $headers -Body $body | Out-Null
                    }
                    catch {
                        Write-Host "    ⚠️  Erro ao criar opção '$opcao': $($_.Exception.Message)" -ForegroundColor Yellow
                    }
                }
            }
        }
        catch {
            Write-Host "  ⚠️  Erro ao criar pergunta '$($pergunta.pergunta)': $($_.Exception.Message)" -ForegroundColor Yellow
        }
    }
    
    Write-Host "`n✅ Questionário completo criado com sucesso!" -ForegroundColor Green
}
catch {
    Write-Host "  ❌ Erro ao criar questionário: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n✨ Populacao de dados ficticios concluida!`n" -ForegroundColor Cyan
Write-Host "NOTA: Todos os conteudos criados sao editaveis atraves do sistema de gestao do Directus." -ForegroundColor Yellow
