#!/usr/bin/env python3
"""
Script para gerar o arquivo products.js a partir de produtos.json
"""

import json

# Ler o arquivo JSON
with open('data/produtos.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Ajustar os caminhos das imagens para usar as imagens locais
for produto in data['produtos']:
    if produto.get('imagem'):
        # Extrair o nome do arquivo da URL
        filename = produto['id'] + '.' + produto['imagem'].split('.')[-1].split('?')[0]
        produto['imagem'] = f'images/produtos/{filename}'
    else:
        produto['imagem'] = 'images/placeholder.jpg'  # Placeholder para produtos sem imagem

# Gerar o arquivo JavaScript
js_content = f'''// products.js - Dados dos produtos
// Gerado automaticamente a partir de data/produtos.json

const PRODUCTS_DATA = {json.dumps(data, indent=2, ensure_ascii=False)};
'''

# Salvar o arquivo
with open('assets/js/products.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print('[OK] Arquivo assets/js/products.js gerado com sucesso!')
print(f'Total de produtos: {len(data["produtos"])}')
