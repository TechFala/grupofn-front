# Script para criar Roles e Usuários no Directus
# Execute este script no PowerShell

$DIRECTUS_URL = "http://135.181.144.117:8055"
$ADMIN_TOKEN = "lD0SkWX-oXHnoIIJ3sXTBH6Vs1OU3rP4"  # Token do .env

$headers = @{
    "Authorization" = "Bearer $ADMIN_TOKEN"
    "Content-Type" = "application/json"
}

Write-Host "Configurando Roles e Usuarios no Directus..." -ForegroundColor Cyan

# 1. Criar Roles necessarios
Write-Host "`nCriando Roles..." -ForegroundColor Yellow

$roles = @(
    @{ name = "Admin"; description = "Administrador com acesso total" },
    @{ name = "Gestão"; description = "Gestão de conteúdo e dashboards" },
    @{ name = "Comercial"; description = "Gestão de leads e clientes" },
    @{ name = "Supervisor"; description = "Supervisor de onboarding" },
    @{ name = "CS"; description = "Sucesso do Cliente" },
    @{ name = "Cliente"; description = "Cliente com acesso limitado" }
)

$createdRoles = @{}

foreach ($role in $roles) {
    try {
        Write-Host "  Criando role: $($role.name)..." -ForegroundColor Gray
        
        $body = @{
            name = $role.name
            description = $role.description
        } | ConvertTo-Json
        
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/roles" -Method POST -Headers $headers -Body $body -ErrorAction Stop
        
        $createdRoles[$role.name] = $response.data.id
        Write-Host "  [OK] Role '$($role.name)' criado (ID: $($response.data.id))" -ForegroundColor Green
    }
    catch {
        if ($_.Exception.Response.StatusCode -eq 400) {
            # Role ja existe, buscar o ID
            Write-Host "  [AVISO] Role '$($role.name)' ja existe, buscando ID..." -ForegroundColor Yellow
            
            $getResponse = Invoke-RestMethod -Uri "$DIRECTUS_URL/roles?filter[name][_eq]=$($role.name)" -Method GET -Headers $headers
            if ($getResponse.data.Count -gt 0) {
                $createdRoles[$role.name] = $getResponse.data[0].id
                Write-Host "  [OK] Role '$($role.name)' encontrado (ID: $($getResponse.data[0].id))" -ForegroundColor Green
            }
        }
        else {
            Write-Host "  [ERRO] Erro ao criar role '$($role.name)': $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

# 2. Criar Usuario Admin de exemplo
Write-Host "`nCriando usuario Admin de exemplo..." -ForegroundColor Yellow

if ($createdRoles.ContainsKey("Admin")) {
    $adminRoleId = $createdRoles["Admin"]
    
    $adminUser = @{
        email = "admin@grupofn.com"
        password = "Admin@123"
        first_name = "Administrador"
        last_name = "Sistema"
        role = $adminRoleId
        status = "active"
    }
    
    try {
        $body = $adminUser | ConvertTo-Json
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/users" -Method POST -Headers $headers -Body $body
        
        Write-Host "  [OK] Usuario Admin criado com sucesso!" -ForegroundColor Green
        Write-Host "     Email: admin@grupofn.com" -ForegroundColor Cyan
        Write-Host "     Senha: Admin@123" -ForegroundColor Cyan
        Write-Host "     [AVISO] ALTERE A SENHA APOS O PRIMEIRO LOGIN!" -ForegroundColor Yellow
    }
    catch {
        if ($_.Exception.Response.StatusCode -eq 400) {
            Write-Host "  [AVISO] Usuario admin@grupofn.com ja existe" -ForegroundColor Yellow
        }
        else {
            Write-Host "  [ERRO] Erro ao criar usuario Admin: $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}
else {
    Write-Host "  [ERRO] Nao foi possivel criar usuario Admin: Role nao encontrado" -ForegroundColor Red
}

# 3. Resumo
Write-Host "`nResumo:" -ForegroundColor Cyan
Write-Host "  Roles criados/encontrados: $($createdRoles.Count)" -ForegroundColor White
foreach ($roleName in $createdRoles.Keys) {
    Write-Host "    - $roleName : $($createdRoles[$roleName])" -ForegroundColor Gray
}

Write-Host "`n✅ Configuração concluída!" -ForegroundColor Green
Write-Host "`nPróximos passos:" -ForegroundColor Cyan
Write-Host "  1. Acesse o Directus: $DIRECTUS_URL/admin" -ForegroundColor White
Write-Host "  2. Faça login com as credenciais de admin do Directus" -ForegroundColor White
Write-Host "  3. Crie mais usuários em: User Directory > Users" -ForegroundColor White
Write-Host "  4. Ou use o usuário criado: admin@grupofn.com / Admin@123" -ForegroundColor White

