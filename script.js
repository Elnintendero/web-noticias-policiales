// Noticias reales de Chile - Mayo 2026
const chileNewsData = [
    {
        id: 1,
        title: "Megaoperativo: Arrau despliega más de 5.500 funcionarios de Carabineros y PDI en todo Chile",
        description: "El ministro de Seguridad Martín Arrau encabezó un megaoperativo de fiscalización conjunto entre Carabineros y la PDI con 5.546 funcionarios en las 16 regiones, con controles de identidad, migratorios y fiscalización vehicular en zonas de alto índice delictual.",
        category: "violence",
        location: "Santiago",
        region: "metropolitana",
        time: "30 mayo 2026",
        icon: "fas fa-shield-alt",
        image: "https://images.unsplash.com/photo-1617141636403-f511e2d5dc17?w=400&h=250&fit=crop"
    },
    {
        id: 2,
        title: "Carabineros abate a conductor de taxi que evadió fiscalización en Recoleta",
        description: "Un conductor de taxi fue abatido por Carabineros tras evadir un control policial, embestir seis vehículos y luego intentar atropellar a un funcionario. La víctima tenía antecedentes policiales y una orden de detención vigente.",
        category: "violence",
        location: "Recoleta, Santiago",
        region: "metropolitana",
        time: "28 mayo 2026",
        icon: "fas fa-car-crash",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=250&fit=crop"
    },
    {
        id: 3,
        title: "Desarticulan red de tráfico de drogas entre Santiago y Punta Arenas",
        description: "OS7 de Carabineros y la Fiscalía de Magallanes desmantelaron una organización que trasladaba hachís y ketamina en vuelos comerciales usando mujeres jóvenes como transportistas. Se incautaron 399 cartuchos de resina de hachís y 59,9 g de ketamina.",
        category: "narcotics",
        location: "Punta Arenas",
        region: "concepcion",
        time: "25 mayo 2026",
        icon: "fas fa-plane",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        title: "Incautan $2 mil millones en droga de ruta Bolivia-Santiago: caen 4 extranjeros",
        description: "La Brigada Antinarcóticos de la PDI desbarató una organización que ingresaba droga desde Bolivia por pasos no habilitados hasta Calama, para luego trasladarla oculta en camiones de alto tonelaje al sector oriente de Santiago. 411 kilos de marihuana incautados.",
        category: "narcotics",
        location: "Los Vilos - Santiago",
        region: "metropolitana",
        time: "28 mayo 2026",
        icon: "fas fa-truck",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        title: "Operativo conjunto en 9 comunas: más de 450 personas detenidas",
        description: "Carabineros y la PDI realizaron un operativo masivo de fiscalización en nueve comunas de la Región Metropolitana. Se detuvo a más de 450 personas, se incautaron armas y drogas, y se verificaron órdenes de aprehensión pendientes.",
        category: "robbery",
        location: "Región Metropolitana",
        region: "metropolitana",
        time: "27 mayo 2026",
        icon: "fas fa-handcuffs",
        image: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        title: "45 toneladas de droga decomisadas en lo que va de 2026 en Chile",
        description: "Las autoridades chilenas han decomisado alrededor de 45 toneladas de droga en lo que va del año 2026, según un balance oficial. Las incautaciones incluyen cocaína, marihuana, pasta base y drogas sintéticas provenientes de rutas internacionales.",
        category: "narcotics",
        location: "Todo Chile",
        region: "valparaiso",
        time: "26 mayo 2026",
        icon: "fas fa-balance-scale",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=250&fit=crop"
    }
];

// Noticias reales del Mundo - Mayo 2026
const worldNewsData = [
    {
        id: 7,
        title: "Operación FRONTIER+ III: 3.018 arrestados en mega redada internacional contra estafas",
        description: "Operación de dos meses con 3.200 agentes de 10 países resultó en la detención de 3.018 personas vinculadas a estafas por US$752 millones. Se congelaron 102.000 cuentas bancarias y se incautaron US$161 millones en fondos ilícitos.",
        category: "fraud",
        location: "Singapur",
        region: "asia",
        time: "21 mayo 2026",
        icon: "fas fa-laptop-code",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
    },
    {
        id: 8,
        title: "España intercepta barco con 30 toneladas de cocaína vinculada a la Mocro Maffia",
        description: "La policía española interceptó un buque de carga frente a la costa del Sahara con 30 toneladas de cocaína, la mayor incautación marítima en Europa. La droga estaría vinculada a la organización criminal holandesa Mocro Maffia.",
        category: "narcotics",
        location: "Costa del Sahara, España",
        region: "europa",
        time: "11 mayo 2026",
        icon: "fas fa-ship",
        image: "https://images.unsplash.com/photo-1511578194003-00c80e42dc9b?w=400&h=250&fit=crop"
    },
    {
        id: 9,
        title: "Italia incauta millones en bienes del mafioso Matteo Messina Denaro",
        description: "La policía italiana decomisó villas de lujo, vehículos y dinero en efectivo vinculados al fallecido capo de la Cosa Nostra, Matteo Messina Denaro, quien fue capturado en 2023 tras décadas prófugo y murió posteriormente en prisión.",
        category: "fraud",
        location: "Sicilia, Italia",
        region: "europa",
        time: "28 mayo 2026",
        icon: "fas fa-landmark",
        image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&h=250&fit=crop"
    },
    {
        id: 10,
        title: "INTERPOL Operación Orca XI: 3.300 armas y 56 toneladas de droga incautadas en las Américas",
        description: "Operación coordinada por INTERPOL en 20 países de América Central, Sudamérica y el Caribe resultó en 8.701 arrestos, la incautación de 3.308 armas de fuego, 56 toneladas de drogas y 200.000 municiones.",
        category: "narcotics",
        location: "El Salvador",
        region: "america",
        time: "26 mayo 2026",
        icon: "fas fa-globe-americas",
        image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=250&fit=crop"
    },
    {
        id: 11,
        title: "INTERPOL Pangea XVIII: incautan US$15,5 millones en fármacos ilícitos en 90 países",
        description: "Operación coordinada por INTERPOL en 90 países incautó 6,42 millones de dosis de medicamentos falsificados, resultó en 269 arrestos, desmanteló 66 grupos criminales y cerró 5.700 sitios web ilegales de venta de fármacos.",
        category: "fraud",
        location: "Global (90 países)",
        region: "europa",
        time: "7 mayo 2026",
        icon: "fas fa-pills",
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=250&fit=crop"
    },
    {
        id: 12,
        title: "India: incautan 115 kg de cocaína valorados en US$137 millones en puerto de Mundra",
        description: "La Policía Antiterrorista de Gujarat y la Guardia Costera india interceptaron un buque procedente de Brasil con 115 kg de cocaína. Tres ciudadanos tanzanos fueron detenidos tras intentar arrojar la droga al mar al divisar a las autoridades.",
        category: "narcotics",
        location: "Gujarat, India",
        region: "asia",
        time: "27 mayo 2026",
        icon: "fas fa-anchor",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop"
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