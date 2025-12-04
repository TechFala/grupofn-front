# Script para criar a collection sobre_nos no Directus
# Execute este script após configurar as variáveis abaixo

$DIRECTUS_URL = "http://localhost:8055"
$ADMIN_TOKEN = "SEU_TOKEN_ADMIN_AQUI"  # Substitua pelo token de admin do Directus

# Headers
$headers = @{
    "Authorization" = "Bearer $ADMIN_TOKEN"
    "Content-Type" = "application/json"
}

# 1. Criar collection sobre_nos (singleton)
$collectionBody = @{
    collection = "sobre_nos"
    meta = @{
        collection = "sobre_nos"
        icon = "info"
        note = "Conteúdo da seção Sobre Nós na landing page"
        singleton = $true
        hidden = $false
    }
    schema = @{}
} | ConvertTo-Json -Depth 10

try {
    Write-Host "Criando collection sobre_nos..."
    $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/collections" -Method POST -Headers $headers -Body $collectionBody
    Write-Host "Collection criada com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "Erro ao criar collection: $_" -ForegroundColor Red
    exit 1
}

# 2. Criar campos
$fields = @(
    @{
        field = "id"
        type = "integer"
        schema = @{
            is_primary_key = $true
            has_auto_increment = $true
        }
        meta = @{
            hidden = $true
            readonly = $true
            interface = "input"
        }
    },
    @{
        field = "titulo_secao"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "full"
            note = "Título principal da seção (ex: 'Sobre o Grupo FN')"
        }
    },
    @{
        field = "subtitulo_secao"
        type = "text"
        schema = @{
            data_type = "text"
            is_nullable = $true
        }
        meta = @{
            interface = "input-multiline"
            width = "full"
            note = "Subtítulo/introdução da seção"
        }
    },
    @{
        field = "etapa_1_titulo"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "full"
            note = "Título da etapa 1 (ex: 'O Início')"
        }
    },
    @{
        field = "etapa_1_texto"
        type = "text"
        schema = @{
            data_type = "text"
            is_nullable = $true
        }
        meta = @{
            interface = "input-rich-text-html"
            width = "full"
            note = "Texto completo da etapa 1"
        }
    },
    @{
        field = "etapa_2_titulo"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "full"
            note = "Título da etapa 2 (ex: 'Transformação')"
        }
    },
    @{
        field = "etapa_2_texto"
        type = "text"
        schema = @{
            data_type = "text"
            is_nullable = $true
        }
        meta = @{
            interface = "input-rich-text-html"
            width = "full"
            note = "Texto completo da etapa 2"
        }
    },
    @{
        field = "etapa_3_titulo"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "full"
            note = "Título da etapa 3 (ex: 'O Presente e o Futuro')"
        }
    },
    @{
        field = "etapa_3_texto"
        type = "text"
        schema = @{
            data_type = "text"
            is_nullable = $true
        }
        meta = @{
            interface = "input-rich-text-html"
            width = "full"
            note = "Texto completo da etapa 3"
        }
    },
    @{
        field = "ceo_nome"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "half"
            note = "Nome do CEO"
        }
    },
    @{
        field = "ceo_cargo"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "half"
            note = "Cargo do CEO"
        }
    },
    @{
        field = "ceo_instagram"
        type = "string"
        schema = @{
            data_type = "character varying"
            max_length = 255
            is_nullable = $true
        }
        meta = @{
            interface = "input"
            width = "half"
            note = "Instagram do CEO (ex: @fabinho.contador)"
        }
    },
    @{
        field = "ceo_foto"
        type = "uuid"
        schema = @{
            data_type = "uuid"
            is_nullable = $true
            foreign_key_schema = "public"
            foreign_key_table = "directus_files"
            foreign_key_column = "id"
        }
        meta = @{
            interface = "file-image"
            special = @("file")
            display = "image"
            width = "half"
            note = "Foto do CEO (recomendado: 400x500px)"
        }
    }
)

Write-Host "Criando campos..."
foreach ($field in $fields) {
    try {
        $fieldBody = $field | ConvertTo-Json -Depth 10
        $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/fields/sobre_nos" -Method POST -Headers $headers -Body $fieldBody
        Write-Host "Campo $($field.field) criado com sucesso!" -ForegroundColor Green
    } catch {
        Write-Host "Erro ao criar campo $($field.field): $_" -ForegroundColor Yellow
    }
}

# 3. Criar relação para ceo_foto
Write-Host "Criando relação para ceo_foto..."
$relationBody = @{
    collection = "sobre_nos"
    field = "ceo_foto"
    related_collection = "directus_files"
    schema = @{
        on_delete = "SET NULL"
    }
    meta = @{}
} | ConvertTo-Json -Depth 10

try {
    $response = Invoke-RestMethod -Uri "$DIRECTUS_URL/relations" -Method POST -Headers $headers -Body $relationBody
    Write-Host "Relação criada com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "Erro ao criar relação: $_" -ForegroundColor Yellow
}

Write-Host "`nConcluído! A collection sobre_nos foi criada." -ForegroundColor Green
Write-Host "Acesse o Directus Admin para verificar e ajustar se necessário." -ForegroundColor Cyan

