// Sample news data for Chile
const chileNewsData = [
    {
        id: 1,
        title: "Robo con violencia en centro de Santiago deja 3 heridos",
        description: "Un grupo de asaltantes armados perpetró un robo en una joyería del centro de Santiago, hiriendo a tres personas. Carabineros ya tiene identificados a varios sospechosos.",
        category: "robbery",
        location: "Santiago",
        region: "metropolitana",
        time: "2 horas atrás",
        icon: "fas fa-handcuffs",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop"
    },
    {
        id: 2,
        title: "Capturan banda de narcotraficantes en Valparaíso",
        description: "Operación conjunta entre PDI y Carabineros desmantella organización que traficaba drogas desde el puerto hacia el interior del país. Se incautaron más de 500 kg de estupefacientes.",
        category: "narcotics",
        location: "Valparaíso",
        region: "valparaiso",
        time: "4 horas atrás",
        icon: "fas fa-pills",
        image: "https://images.unsplash.com/photo-1583302901545-9838371ce11b?w=400&h=250&fit=crop"
    },
    {
        id: 3,
        title: "Operación policial en Concepción desmantella red de falsificación",
        description: "La PDI de Concepción detectó una fábrica clandestina que falsificaba documentos y dinero falso. Se detuvo a 8 personas y se recuperaron más de 10 millones en billetes falsos.",
        category: "fraud",
        location: "Concepción",
        region: "concepcion",
        time: "6 horas atrás",
        icon: "fas fa-fake-id",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        title: "Violento enfrentamiento en La Florida termina con 2 arrestos",
        description: "Carabineros intervino en una reyerta callejera que involucró a más de 20 personas. Dos individuos fueron arrestados por portar armas blancas y resistencia a la autoridad.",
        category: "violence",
        location: "La Florida",
        region: "metropolitana",
        time: "8 horas atrás",
        icon: "fas fa-fist-raised",
        image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        title: "Accidente múltiple en Ruta 5 causa congestión masiva",
        description: "Un choque en cadena involucrando a 6 vehículos bloqueó la carretera Panamericana durante varias horas. No hubo víctimas fatales pero varios heridos fueron trasladados a hospitales.",
        category: "traffic",
        location: "Ruta 5",
        region: "metropolitana",
        time: "10 horas atrás",
        icon: "fas fa-car-crash",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        title: "Banda de 'lanzas' es capturada en Viña del Mar",
        description: "PDI detuvo a una organización dedicada a robos en viviendas y vehículos en la zona costera. Se recuperaron objetos valuables por más de 50 millones de pesos.",
        category: "robbery",
        location: "Viña del Mar",
        region: "valparaiso",
        time: "12 horas atrás",
        icon: "fas fa-house-user",
        image: "https://images.unsplash.com/photo-1583512605856-55a44a59e39f?w=400&h=250&fit=crop"
    }
];

// Sample news data for World
const worldNewsData = [
    {
        id: 7,
        title: "FBI desmantela red de ciberdelitos en Nueva York",
        description: "Operación internacional contra hackers que robaban información bancaria de miles de clientes. Se realizaron arrestos en 5 países diferentes.",
        category: "fraud",
        location: "Nueva York, EE.UU.",
        region: "america",
        time: "3 horas atrás",
        icon: "fas fa-laptop-code",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop"
    },
    {
        id: 8,
        title: "Operación antidrogas en Colombia incauta 2 toneladas de cocaína",
        description: "Las autoridades colombianas realizaron el mayor decomiso de drogas del año en un operativo en el puerto de Buenaventura. La droga estaba destinada a Europa.",
        category: "narcotics",
        location: "Buenaventura, Colombia",
        region: "america",
        time: "5 horas atrás",
        icon: "fas fa-cannabis",
        image: "https://images.unsplash.com/photo-1583302901545-9838371ce11b?w=400&h=250&fit=crop"
    },
    {
        id: 9,
        title: "Policía europea arresta a 15 miembros de mafia italiana",
        description: "Operación coordinada entre Italia, Alemania y España contra la 'Ndrangheta. Los arrestados están acusados de extorsión, lavado de dinero y asesinato.",
        category: "violence",
        location: "Roma, Italia",
        region: "europa",
        time: "7 horas atrás",
        icon: "fas fa-user-secret",
        image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=400&h=250&fit=crop"
    },
    {
        id: 10,
        title: "Red de tráfico humano desmantelada en Tailandia",
        description: "Las autoridades tailandesas rescataron a más de 100 víctimas de trata de personas procedentes de varios países asiáticos. Se detuvo a 12 traficantes.",
        category: "violence",
        location: "Bangkok, Tailandia",
        region: "asia",
        time: "9 horas atrás",
        icon: "fas fa-users-slash",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop"
    },
    {
        id: 11,
        title: "Robo a museo en París: obras de arte valuadas en millones",
        description: "Ladrones profesionales se llevaron tres pinturas impresionistas del Museo d'Orsay. La policía francesa ha lanzado una alerta internacional.",
        category: "robbery",
        location: "París, Francia",
        region: "europa",
        time: "11 horas atrás",
        icon: "fas fa-palette",
        image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=250&fit=crop"
    },
    {
        id: 12,
        title: "Operación contra corrupción en México detiene a gobernador",
        description: "El gobernador de un estado mexicano fue arrestado por recibir sobornos de cárteles de la droga a cambio de protección policial.",
        category: "fraud",
        location: "Ciudad de México, México",
        region: "america",
        time: "13 horas atrás",
        icon: "fas fa-hand-holding-usd",
        image: "https://images.unsplash.com/photo-1583512605856-55a44a59e39f?w=400&h=250&fit=crop"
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