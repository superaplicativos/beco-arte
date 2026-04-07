# Beco Street - Clone Estático

Projeto de clonagem do site www.becostreet.com.br para versão estática hospedada no GitHub Pages.

## 📋 Sobre

Este projeto contém todos os dados, imagens e conteúdos extraídos do site original Beco Street (e-commerce de arte) para criar uma versão estática em HTML5 que será hospedada gratuitamente no GitHub Pages.

## 📁 Estrutura do Projeto

```
beco-novo/
├── data/                    # Dados estruturados em JSON
│   ├── produtos.json        # Catálogo completo (67 produtos)
│   ├── sobre.json          # Informações sobre a empresa
│   ├── categorias.json     # 16 categorias de produtos
│   ├── menu.json           # Estrutura de navegação
│   └── site-info.json      # Metadados do projeto
├── images/                 # Todas as imagens do site
│   ├── produtos/          # Imagens dos produtos (67 imagens)
│   └── logos/             # Logo da marca
├── assets/                # Assets estáticos
│   ├── css/              # Estilos CSS
│   └── js/               # Scripts JavaScript
├── download-images.py    # Script Python para download de imagens
├── download-images.js    # Script Node.js para download de imagens
└── README.md            # Este arquivo

```

## 📊 Dados Extraídos

- **67 produtos** catalogados com:
  - Nome completo
  - Preço (formato exibição e numérico)
  - URL original
  - URL da imagem
  - Descrição
  - Artista
  - Categorias

- **16 categorias** incluindo:
  - Pintura (67 produtos)
  - Cartoon (18 produtos)
  - Colecionáveis (17 produtos)
  - Obras (21 produtos)
  - Escultura (5 produtos)
  - E mais...

- **Informações institucionais**:
  - Missão e valores
  - 8 serviços principais
  - Artistas em destaque
  - Menu de navegação

## 🚀 Como Usar

### 1. Baixar as Imagens

Você pode usar Python ou Node.js:

**Opção A - Python:**
```bash
python download-images.py
```

**Opção B - Node.js:**
```bash
node download-images.js
```

### 2. Próximos Passos

1. ✅ Dados extraídos e organizados
2. ✅ Scripts de download criados
3. ⏳ Executar download das imagens
4. ⏳ Escolher/criar template HTML5 responsivo
5. ⏳ Integrar dados JSON ao template
6. ⏳ Otimizar imagens para web
7. ⏳ Configurar GitHub Pages
8. ⏳ Deploy

## 📝 Informações do Site Original

- **Nome:** Beco Street
- **URL:** https://www.becostreet.com.br
- **Tipo:** E-commerce de Arte / Marketplace
- **Tecnologia original:** WordPress + WooCommerce
- **Data de clonagem:** 07/04/2026

## 🎯 Objetivo

Criar uma versão estática (somente leitura) do catálogo de produtos para reduzir custos de hospedagem, mantendo todo o conteúdo acessível e bem apresentado.

## ⚠️ Notas Importantes

- Alguns produtos não possuem preço definido (provavelmente sob consulta)
- Preços variam de R$ 220,00 a R$ 480.000,00
- Imagens estão em formato JPG, JPEG, PNG e WebP
- Total estimado de imagens: 68 (67 produtos + 1 logo)

## 📄 Licença

Este projeto é uma clonagem para fins de preservação de conteúdo. Todos os direitos das obras de arte e conteúdo original pertencem aos seus respectivos criadores e ao Beco Street.
