const phone = '573159030994';
const baseMessage = 'Hola, vi esta fragancia en el catálogo de Casa de Fragancias y quiero más información.';

const womenProducts = Array.from({ length: 10 }, (_, index) => ({
  title: `Fragancia Mujer ${index + 1}`,
  category: 'Colección femenina',
  description: 'Consulta disponibilidad y recibe atención personalizada por WhatsApp.',
  image: `assets/mujer/mujer-${index + 1}.jpeg`
}));

const menProducts = [
  ...Array.from({ length: 21 }, (_, index) => ({
    title: `Fragancia Hombre ${index + 1}`,
    category: 'Colección masculina',
    description: 'Consulta disponibilidad y recibe atención personalizada por WhatsApp.',
    image: `assets/hombre/hombre-${index + 1}.jpeg`
  })),
  {
    title: 'Valentino Uomo Born in Roma Intense',
    category: 'Colección masculina',
    description: 'Consulta disponibilidad y recibe atención personalizada por WhatsApp.',
    image: 'assets/hombre/hombre-22.jpeg'
  },
  {
    title: 'Acqua di Giò Profumo',
    category: 'Colección masculina',
    description: 'Consulta disponibilidad y recibe atención personalizada por WhatsApp.',
    image: 'assets/hombre/hombre-23.jpeg'
  }
];

function whatsappLink(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function createProductCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';

  article.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.title}" loading="lazy" />
    </div>
    <div class="product-body">
      <p class="product-category">${product.category}</p>
      <h3 class="product-title">${product.title}</h3>
      <p class="product-description">${product.description}</p>
      <a class="product-link" href="${whatsappLink(baseMessage)}" target="_blank" rel="noopener noreferrer">
        Preguntar por WhatsApp
      </a>
    </div>
  `;

  return article;
}

function renderProducts(containerId, products) {
  const container = document.getElementById(containerId);
  products.forEach(product => container.appendChild(createProductCard(product)));
}

renderProducts('womenGrid', womenProducts);
renderProducts('menGrid', menProducts);

const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('show');
});

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('show'));
});
