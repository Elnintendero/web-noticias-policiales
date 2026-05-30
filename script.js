// Noticias reales de Chile - Mayo 2026
const chileNewsData = [
    {
        id: 1,
        title: "Megaoperativo de fiscalización despliega más de 5.500 funcionarios de Carabineros y PDI en todo Chile",
        description: "El ministro de Seguridad, Martín Arrau, encabezó un operativo conjunto entre Carabineros y la PDI con 5.546 funcionarios en las 16 regiones del país, enfocado en controles preventivos de identidad, fiscalización migratoria y detección de personas con órdenes de aprehensión vigentes.",
        category: "robbery",
        location: "Santiago",
        region: "metropolitana",
        time: "30 mayo 2026",
        icon: "fas fa-shield-alt",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        title: "Carabineros abate a conductor de taxi que evadió fiscalización e intentó atropellar a policía en Recoleta",
        description: "Un conductor de taxi fue abatido tras evadir un control policial en Recoleta e intentar atropellar a un carabinero. El sujeto impactó al menos seis vehículos durante la persecución. La víctima tenía antecedentes policiales y una orden de detención vigente.",
        category: "violence",
        location: "Recoleta, Santiago",
        region: "metropolitana",
        time: "28 mayo 2026",
        icon: "fas fa-car-crash",
        image: "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "Así cayó el 'Chicorte', narcotraficante chileno de cocaína y fentanilo delatado por su pareja",
        description: "La PDI logró capturar al narcotraficante conocido como 'Chicorte', dedicado al tráfico de cocaína y fentanilo en la Región Metropolitana. Fue delatado por su propia pareja, quien entregó información clave a las autoridades para su detención.",
        category: "narcotics",
        location: "Región Metropolitana",
        region: "metropolitana",
        time: "28 mayo 2026",
        icon: "fas fa-pills",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "Desarticulan organización de tráfico de drogas aéreas entre Santiago y Punta Arenas",
        description: "Una operación conjunta entre la Fiscalía de Magallanes, OS7 de Carabineros y la Armada desmanteló una red que usaba mujeres jóvenes como transportistas en vuelos comerciales. Se incautaron 399 cartuchos de hachís y ketamina valorados en $15 millones.",
        category: "narcotics",
        location: "Punta Arenas",
        region: "concepcion",
        time: "25 mayo 2026",
        icon: "fas fa-plane",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "Detienen a barristas de la U. de Chile con armas y municiones en plaza de Maipú",
        description: "Carabineros detuvo a un grupo de barristas de la Universidad de Chile que portaban armas de fuego y municiones en una plaza de la comuna de Maipú. Los sujetos fueron sorprendidos durante un control preventivo de identidad.",
        category: "violence",
        location: "Maipú, Santiago",
        region: "metropolitana",
        time: "27 mayo 2026",
        icon: "fas fa-fist-raised",
        image: "https://images.unsplash.com/photo-1756024902257-56d6c4f55129?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "Caen 4 extranjeros con $2 mil millones en droga proveniente de Bolivia hacia el sector oriente de Santiago",
        description: "La PDI desbarató una ruta internacional de narcotráfico que operaba desde Bolivia hacia el barrio alto de Santiago. Cuatro ciudadanos extranjeros fueron detenidos y se incautó droga avaluada en más de $2.000 millones de pesos.",
        category: "narcotics",
        location: "Santiago Oriente",
        region: "metropolitana",
        time: "26 mayo 2026",
        icon: "fas fa-border-all",
        image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=600&h=400&fit=crop"
    }
];

// Noticias reales del Mundo - Mayo 2026
const worldNewsData = [
    {
        id: 7,
        title: "Guatemala desmantela el narcolaboratorio más grande de la década en frontera con México",
        description: "El Ejército guatemalteco y la PNC hallaron un complejo de varios inmuebles conectados para producción de drogas a 25 km de México. Se incautaron 15 fusiles de asalto, 22 vehículos, US$136.000 en efectivo y se detuvo a 8 personas, incluyendo 2 mexicanos.",
        category: "narcotics",
        location: "Zanjón San Lorenzo, Guatemala",
        region: "america",
        time: "28 mayo 2026",
        icon: "fas fa-warehouse",
        image: "https://images.unsplash.com/photo-1734574218834-fa4eba094ca4?w=600&h=400&fit=crop"
    },
    {
        id: 8,
        title: "Cerca de 50 muertos por enfrentamientos entre disidencias de las FARC en Guaviare, Colombia",
        description: "Combates entre las disidencias de Calarcá Córdoba e Iván Mordisco dejaron cerca de 50 muertos en Barranco Colorado, Guaviare. Las autoridades no han podido acceder a la zona por las dificultades del terreno amazónico.",
        category: "violence",
        location: "San José del Guaviare, Colombia",
        region: "america",
        time: "28 mayo 2026",
        icon: "fas fa-skull-crossbones",
        image: "https://images.unsplash.com/photo-1763933356178-456865593bff?w=600&h=400&fit=crop"
    },
    {
        id: 9,
        title: "El Tren de Aragua lucha por implantarse en España: 'Son un comando de asalto perfectamente establecido'",
        description: "La organización criminal venezolana Tren de Aragua, surgida en una cárcel, extiende sus operaciones a España. Las autoridades advierten sobre su estructura militar y capacidad de infiltración en el crimen organizado europeo.",
        category: "violence",
        location: "Madrid, España",
        region: "europa",
        time: "27 mayo 2026",
        icon: "fas fa-user-secret",
        image: "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=600&h=400&fit=crop"
    },
    {
        id: 10,
        title: "Macrooperación contra el yihadismo en España se salda con al menos 10 detenidos",
        description: "La Policía española detuvo a 10 personas en Alicante, Málaga, Barcelona, Murcia y Madrid, acusados de intentar enviar armas a zonas de conflicto. España se mantiene en nivel 4 de 5 de alerta antiterrorista.",
        category: "fraud",
        location: "Varias ciudades, España",
        region: "europa",
        time: "28 mayo 2026",
        icon: "fas fa-gavel",
        image: "https://images.unsplash.com/photo-1757340347158-6ab4f30b25e9?w=600&h=400&fit=crop"
    },
    {
        id: 11,
        title: "Cae red internacional que vendía software para cometer estafas bancarias",
        description: "Una operación policial internacional desmanteló una organización que desarrollaba y comercializaba programas informáticos diseñados para clonar datos bancarios y realizar fraudes financieros a gran escala en múltiples países.",
        category: "fraud",
        location: "Europa",
        region: "europa",
        time: "26 mayo 2026",
        icon: "fas fa-laptop-code",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop"
    },
    {
        id: 12,
        title: "Europa multa a Temu con 200 millones de euros por ofrecer productos ilegales",
        description: "La Unión Europea impuso una multa de 200 millones de euros a la plataforma de comercio electrónico Temu por permitir la venta de productos ilegales y no cumplir con las normativas de protección al consumidor del bloque.",
        category: "fraud",
        location: "Bruselas, Bélgica",
        region: "europa",
        time: "29 mayo 2026",
        icon: "fas fa-balance-scale",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderNews('chileNews', chileNewsData);
    renderNews('worldNews', worldNewsData);
    setupEventListeners();
    startTickerAnimation();
}

// Render news cards
function renderNews(containerId, newsData) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    newsData.forEach(news => {
        const newsCard = createNewsCard(news);
        container.appendChild(newsCard);
    });
}

// Create individual news card
function createNewsCard(news) {
    const card = document.createElement('article');
    card.className = 'news-card';
    card.innerHTML = `
        <div class="news-image">
            <img src="${news.image}" alt="${news.title}" loading="lazy">
        </div>
        <div class="news-content">
            <span class="news-category ${news.category}">${getCategoryName(news.category)}</span>
            <h3 class="news-title">${news.title}</h3>
            <p class="news-description">${news.description}</p>
            <div class="news-meta">
                <span class="news-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${news.location}
                </span>
                <span class="news-time">
                    <i class="fas fa-clock"></i>
                    ${news.time}
                </span>
            </div>
        </div>
    `;
    
    // Add click event to show more details
    card.addEventListener('click', () => showNewsDetails(news));
    
    return card;
}

// Get category display name
function getCategoryName(category) {
    const categories = {
        'robbery': 'Robo',
        'narcotics': 'Narcóticos',
        'fraud': 'Fraude',
        'violence': 'Violencia',
        'traffic': 'Tráfico'
    };
    return categories[category] || 'General';
}

// Show news details (modal or expanded view)
function showNewsDetails(news) {
    alert(`Detalles de la noticia:\n\n${news.title}\n\n${news.description}\n\nUbicación: ${news.location}\nHora: ${news.time}\nCategoría: ${getCategoryName(news.category)}`);
}

// Setup event listeners
function setupEventListeners() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Filter buttons for Chile news
    const chileFilterButtons = document.querySelectorAll('#chile .filter-btn');
    chileFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterNews('chile', this.dataset.region);
            updateFilterButtons(chileFilterButtons, this);
        });
    });

    // Filter buttons for World news
    const worldFilterButtons = document.querySelectorAll('#mundo .filter-btn');
    worldFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterNews('world', this.dataset.region);
            updateFilterButtons(worldFilterButtons, this);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Scroll spy for navigation
    window.addEventListener('scroll', updateActiveNav);
}

// Filter news by region
function filterNews(type, region) {
    let newsData = type === 'chile' ? chileNewsData : worldNewsData;
    let containerId = type === 'chile' ? 'chileNews' : 'worldNews';
    
    let filteredNews = region === 'todas' 
        ? newsData 
        : newsData.filter(news => news.region === region);
    
    renderNews(containerId, filteredNews);
}

// Update filter button states
function updateFilterButtons(buttons, activeButton) {
    buttons.forEach(button => button.classList.remove('active'));
    activeButton.classList.add('active');
}

// Search functionality
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        renderNews('chileNews', chileNewsData);
        renderNews('worldNews', worldNewsData);
        return;
    }
    
    const filteredChileNews = chileNewsData.filter(news => 
        news.title.toLowerCase().includes(searchTerm) ||
        news.description.toLowerCase().includes(searchTerm) ||
        news.location.toLowerCase().includes(searchTerm)
    );
    
    const filteredWorldNews = worldNewsData.filter(news => 
        news.title.toLowerCase().includes(searchTerm) ||
        news.description.toLowerCase().includes(searchTerm) ||
        news.location.toLowerCase().includes(searchTerm)
    );
    
    renderNews('chileNews', filteredChileNews);
    renderNews('worldNews', filteredWorldNews);
    
    // Show message if no results
    if (filteredChileNews.length === 0 && filteredWorldNews.length === 0) {
        showMessage('No se encontraron resultados para tu búsqueda.');
    }
}

// Show message to user
function showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'search-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        background: #f39c12;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        margin: 1rem 0;
        text-align: center;
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Update active navigation based on scroll position
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Start ticker animation
function startTickerAnimation() {
    const ticker = document.getElementById('tickerContent');
    if (ticker) {
        // Clone content for seamless loop
        const content = ticker.innerHTML;
        ticker.innerHTML = content + content;
    }
}

// Add smooth reveal animation for news cards
function addRevealAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.news-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize reveal animation after news is rendered
setTimeout(addRevealAnimation, 100);

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press '/' to focus search
    if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
    
    // Press 'Escape' to clear search
    if (e.key === 'Escape') {
        const searchInput = document.getElementById('searchInput');
        if (searchInput.value) {
            searchInput.value = '';
            performSearch();
        }
    }
});

// Add print functionality
window.addEventListener('beforeprint', function() {
    document.querySelectorAll('.news-card').forEach(card => {
        card.style.pageBreakInside = 'avoid';
    });
});

// Add dynamic time updates
function updateTimes() {
    const timeElements = document.querySelectorAll('.news-time');
    // This would normally update relative times
    // For demo purposes, keeping static times
}

// Update times every minute
setInterval(updateTimes, 60000);

// Add accessibility features
function addAccessibilityFeatures() {
    // Add ARIA labels
    document.querySelectorAll('.news-card').forEach(card => {
        card.setAttribute('role', 'article');
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #1e3c72;
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 10000;
        border-radius: 0 0 4px 0;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// Initialize accessibility features
addAccessibilityFeatures();