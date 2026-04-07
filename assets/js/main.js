// main.js - Funcionalidades principais do site

// Variáveis globais
let allProducts = [];
let filteredProducts = [];
let currentCategory = 'all';
let currentSearch = '';
const WHATSAPP_NUMBER = '5511994317886';

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    // Carregar produtos
    loadProducts();

    // Event listeners
    setupEventListeners();
});

// Carregar produtos
function loadProducts() {
    allProducts = PRODUCTS_DATA.produtos;
    filteredProducts = [...allProducts];
    displayProducts(filteredProducts);
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros de categoria
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover active de todos
            filterButtons.forEach(b => b.classList.remove('active'));
            // Adicionar active no botão clicado
            this.classList.add('active');

            // Filtrar
            currentCategory = this.dataset.category;
            applyFilters();
        });
    });

    // Busca
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearch = e.target.value.toLowerCase();
            applyFilters();
        });
    }

    // Ordenação
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
}

// Aplicar filtros
function applyFilters() {
    filteredProducts = allProducts.filter(product => {
        // Filtro de categoria
        let categoryMatch = true;
        if (currentCategory !== 'all') {
            categoryMatch = product.categorias.includes(currentCategory);
        }

        // Filtro de busca
        let searchMatch = true;
        if (currentSearch) {
            const searchText = [
                product.nome,
                product.artista,
                product.descricao,
                ...product.categorias
            ].join(' ').toLowerCase();

            searchMatch = searchText.includes(currentSearch);
        }

        return categoryMatch && searchMatch;
    });

    displayProducts(filteredProducts);
}

// Ordenar produtos
function sortProducts(sortType) {
    switch(sortType) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.preco_numerico - b.preco_numerico);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.preco_numerico - a.preco_numerico);
            break;
        case 'name-asc':
            filteredProducts.sort((a, b) => a.nome.localeCompare(b.nome));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.nome.localeCompare(a.nome));
            break;
        default:
            // Ordem padrão (original)
            filteredProducts = allProducts.filter(p => filteredProducts.includes(p));
    }

    displayProducts(filteredProducts);
}

// Exibir produtos
function displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCount');

    if (!grid) return;

    // Atualizar contagem
    if (countEl) {
        countEl.textContent = `Exibindo ${products.length} de ${allProducts.length} obras`;
    }

    // Limpar grid
    grid.innerHTML = '';

    // Se não houver produtos
    if (products.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem; color: #777;">Nenhuma obra encontrada.</p>';
        return;
    }

    // Criar cards de produtos
    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Criar card de produto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    // Preço formatado ou "Sob consulta"
    const priceDisplay = product.preco || '<span style="color: #777;">Sob consulta</span>';

    // Artista
    const artistDisplay = product.artista ?
        `<div class="product-artist">Por ${product.artista}</div>` : '';

    // Descrição
    const descDisplay = product.descricao ?
        `<div class="product-description">${product.descricao}</div>` : '';

    // Categorias (primeiras 3)
    const categoriesToShow = product.categorias.slice(0, 3);
    const categoriesHTML = categoriesToShow.map(cat =>
        `<span class="category-tag">${cat}</span>`
    ).join('');
    const whatsappMessage = `Estava no site do Beco Arte e quero comprar a obra ${product.nome}.`;
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.imagem}"
                 alt="${product.nome}"
                 onerror="this.src='images/placeholder.jpg'"
                 loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.nome}</h3>
            ${artistDisplay}
            ${descDisplay}
            <div class="product-price">${priceDisplay}</div>
            <div class="product-categories">
                ${categoriesHTML}
            </div>
            <div class="product-actions">
                <a class="btn-primary product-buy-btn" href="${whatsappLink}" target="_blank" rel="noopener noreferrer">
                    Comprar pelo WhatsApp
                </a>
            </div>
        </div>
    `;

    return card;
}

// Smooth scroll para links de âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
