const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Função para fazer download de imagem
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    // Se a URL não começar com http, adicionar o domínio
    if (!url.startsWith('http')) {
      url = 'https://becostreet.com.br' + url;
    }

    const protocol = url.startsWith('https') ? https : http;

    const file = fs.createWriteStream(filepath);

    protocol.get(url, (response) => {
      // Seguir redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log(`✓ Downloaded: ${path.basename(filepath)}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {}); // Delete the file on error
      reject(err);
    });
  });
}

// Função para garantir que o diretório existe
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Função principal
async function main() {
  console.log('=== Beco Street - Image Downloader ===\n');

  // Ler o arquivo de produtos
  const produtosData = JSON.parse(fs.readFileSync('./data/produtos.json', 'utf8'));
  const produtos = produtosData.produtos;

  // Criar diretório de imagens
  ensureDir('./images/produtos');
  ensureDir('./images/logos');

  // Baixar logo
  console.log('\n1. Downloading logo...');
  try {
    await downloadImage(
      'https://becostreet.com.br/wp-content/uploads/2024/04/logo-beco.fw_-1.png',
      './images/logos/logo-beco.png'
    );
  } catch (err) {
    console.error(`✗ Failed to download logo: ${err.message}`);
  }

  // Baixar imagens dos produtos
  console.log('\n2. Downloading product images...');
  console.log(`Total products: ${produtos.length}\n`);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];

    if (!produto.imagem) {
      console.log(`⊘ Skipping ${produto.nome} (no image)`);
      continue;
    }

    // Extrair extensão da URL
    const urlParts = produto.imagem.split('.');
    const ext = urlParts[urlParts.length - 1].split('?')[0]; // Remove query params

    // Criar nome de arquivo baseado no ID do produto
    const filename = `${produto.id}.${ext}`;
    const filepath = path.join('./images/produtos', filename);

    try {
      await downloadImage(produto.imagem, filepath);
      successCount++;

      // Pequeno delay para não sobrecarregar o servidor
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (err) {
      console.error(`✗ Failed ${produto.nome}: ${err.message}`);
      failCount++;
    }
  }

  console.log('\n=== Download Summary ===');
  console.log(`✓ Success: ${successCount}`);
  console.log(`✗ Failed: ${failCount}`);
  console.log(`Total: ${produtos.length}`);
  console.log('\nAll downloads completed!');
}

// Executar
main().catch(console.error);
