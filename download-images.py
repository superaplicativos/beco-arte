#!/usr/bin/env python3
"""
Beco Street - Image Downloader
Script para baixar todas as imagens do catálogo de produtos
"""

import json
import os
import urllib.request
import urllib.error
import time
from pathlib import Path

def ensure_dir(directory):
    """Garante que o diretório existe"""
    Path(directory).mkdir(parents=True, exist_ok=True)

def download_image(url, filepath):
    """Baixa uma imagem da URL para o filepath"""
    try:
        # Se a URL não começar com http, adicionar o domínio
        if not url.startswith('http'):
            url = 'https://becostreet.com.br' + url

        # Fazer o download
        urllib.request.urlretrieve(url, filepath)
        print(f"[OK] Downloaded: {os.path.basename(filepath)}")
        return True
    except Exception as e:
        print(f"[FAIL] Failed to download {url}: {str(e)}")
        return False

def main():
    print("=== Beco Street - Image Downloader ===\n")

    # Ler o arquivo de produtos
    with open('./data/produtos.json', 'r', encoding='utf-8') as f:
        produtos_data = json.load(f)

    produtos = produtos_data['produtos']

    # Criar diretórios
    ensure_dir('./images/produtos')
    ensure_dir('./images/logos')

    # Baixar logo
    print("\n1. Downloading logo...")
    download_image(
        'https://becostreet.com.br/wp-content/uploads/2024/04/logo-beco.fw_-1.png',
        './images/logos/logo-beco.png'
    )

    # Baixar imagens dos produtos
    print(f"\n2. Downloading product images...")
    print(f"Total products: {len(produtos)}\n")

    success_count = 0
    fail_count = 0

    for i, produto in enumerate(produtos, 1):
        if not produto.get('imagem'):
            print(f"[SKIP] Skipping {produto['nome']} (no image)")
            continue

        # Extrair extensão da URL
        url_parts = produto['imagem'].split('.')
        ext = url_parts[-1].split('?')[0]  # Remove query params

        # Criar nome de arquivo baseado no ID do produto
        filename = f"{produto['id']}.{ext}"
        filepath = os.path.join('./images/produtos', filename)

        # Baixar imagem
        if download_image(produto['imagem'], filepath):
            success_count += 1
        else:
            fail_count += 1

        # Pequeno delay para não sobrecarregar o servidor
        time.sleep(0.1)

    print("\n=== Download Summary ===")
    print(f"Success: {success_count}")
    print(f"Failed: {fail_count}")
    print(f"Total: {len(produtos)}")
    print("\nAll downloads completed!")

if __name__ == "__main__":
    main()
