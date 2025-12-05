// Данные новостей с обновленными изображениями
const newsData = [
    {
        id: 1,
        title: "Ученые обнаружили новый вид дельфинов в Амазонке",
        excerpt: "Бразильские исследователи обнаружили ранее неизвестный вид речных дельфинов, обладающих уникальными способностями к эхолокации.",
        category: "science",
        tags: ["дельфины", "наука", "открытия", "Амазонка"],
        date: "2024-03-15",
        views: 1250,
        image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/1abc9c/ffffff?text=Дельфины",
        content: "Бразильские ученые объявили об открытии нового вида речных дельфинов в бассейне Амазонки..."
    },
    {
        id: 2,
        title: "Как правильно ухаживать за щенком в первый год",
        excerpt: "Полное руководство по уходу, воспитанию и здоровью щенка от профессиональных кинологов.",
        category: "dogs",
        tags: ["щенки", "уход", "воспитание", "советы"],
        date: "2024-03-14",
        views: 3200,
        image: "https://images.unsplash.com/photo-1568572933382-74d440642117?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/e74c3c/ffffff?text=Щенок",
        content: "Первый год жизни щенка - самый важный для его развития..."
    },
    {
        id: 3,
        title: "Кошки понимают человеческую речь лучше, чем мы думали",
        excerpt: "Новое исследование показало, что кошки способны различать до 50 человеческих слов и понимать интонацию.",
        category: "cats",
        tags: ["кошки", "исследование", "поведение", "интеллект"],
        date: "2024-03-13",
        views: 2800,
        image: "https://images.unsplash.com/photo-1514888286974-6d03bde4ba82?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/3498db/ffffff?text=Кошка",
        content: "Японские ученые провели исследование, которое доказало, что кошки не только реагируют на свою кличку..."
    },
    {
        id: 4,
        title: "Попугаи могут решать сложные логические задачи",
        excerpt: "Африканские серые попугаи продемонстрировали способности к решению задач уровня 5-летнего ребенка.",
        category: "birds",
        tags: ["попугаи", "интеллект", "исследование", "птицы"],
        date: "2024-03-12",
        views: 1950,
        image: "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/f39c12/ffffff?text=Попугай",
        content: "Исследование Гарвардского университета показало, что африканские серые попугаи способны решать сложные логические задачи..."
    },
    {
        id: 5,
        title: "Редкая рыба-дракон обнаружена в глубинах Тихого океана",
        excerpt: "Ученые-океанологи засняли на камеру редкий вид глубоководной рыбы, которую не видели более 50 лет.",
        category: "fish",
        tags: ["рыбы", "океан", "редкие виды", "открытия"],
        date: "2024-03-11",
        views: 1650,
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/1abc9c/ffffff?text=Рыба",
        content: "Международная экспедиция в Марианскую впадину обнаружила редкий вид рыбы-дракона..."
    },
    {
        id: 6,
        title: "Волки возвращаются в европейские леса",
        excerpt: "Благодаря программе восстановления популяции, волки снова заселяют леса Центральной Европы.",
        category: "wild",
        tags: ["волки", "природа", "восстановление", "Европа"],
        date: "2024-03-10",
        views: 2100,
        image: "https://images.unsplash.com/photo-1599236449652-f2a2d1c9b0c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/9b59b6/ffffff?text=Волк",
        content: "Программа по восстановлению популяции волков в Европе показала значительные успехи..."
    },
    {
        id: 7,
        title: "Как спасти вымирающие виды: успешные кейсы",
        excerpt: "Обзор самых успешных программ по сохранению исчезающих видов животных по всему миру.",
        category: "conservation",
        tags: ["сохранение", "вымирающие виды", "успешные кейсы", "экология"],
        date: "2024-03-09",
        views: 1800,
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/27ae60/ffffff?text=Сохранение",
        content: "В статье рассматриваются успешные кейсы сохранения животных..."
    },
    {
        id: 8,
        title: "Новая технология отслеживания миграции птиц",
        excerpt: "Ультралегкие GPS-трекеры позволяют ученым в реальном времени отслеживать миграционные пути птиц.",
        category: "science",
        tags: ["технологии", "птицы", "миграция", "GPS"],
        date: "2024-03-08",
        views: 1450,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/e67e22/ffffff?text=Птицы",
        content: "Британские ученые разработали ультралегкие GPS-трекеры весом менее 1 грамма..."
    },
    {
        id: 9,
        title: "Лучшие породы собак для квартиры",
        excerpt: "ТОП-10 пород собак, которые идеально подходят для жизни в городской квартире.",
        category: "dogs",
        tags: ["собаки", "породы", "квартира", "советы"],
        date: "2024-03-07",
        views: 3800,
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/e74c3c/ffffff?text=Собака",
        content: "Эксперты составили рейтинг из 10 пород собак, наиболее подходящих для жизни в городских квартирах..."
    },
    {
        id: 10,
        title: "Загадка кошачьего мурлыканья раскрыта",
        excerpt: "Ученые выяснили, как именно кошки производят свой знаменитый мурлыкающий звук и зачем он им нужен.",
        category: "cats",
        tags: ["кошки", "мурлыканье", "исследование", "здоровье"],
        date: "2024-03-06",
        views: 2950,
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/3498db/ffffff?text=Кошка",
        content: "Американские исследователи обнаружили, что мурлыканье кошек происходит благодаря быстрым сокращениям мышц гортани..."
    },
    {
        id: 11,
        title: "Аквариумные рыбки снижают стресс на 30%",
        excerpt: "Исследование подтвердило, что наблюдение за аквариумными рыбками значительно снижает уровень стресса.",
        category: "fish",
        tags: ["аквариум", "рыбки", "здоровье", "стресс"],
        date: "2024-03-05",
        views: 1750,
        image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/1abc9c/ffffff?text=Рыбки",
        content: "Ученые из Плимутского университета доказали, что наблюдение за аквариумными рыбками в течение 10 минут снижает кровяное давление..."
    },
    {
        id: 12,
        title: "Слоны используют уникальную систему общения",
        excerpt: "Новое исследование показало, что слоны общаются с помощью инфразвука на расстоянии до 10 км.",
        category: "wild",
        tags: ["слоны", "общение", "исследование", "Африка"],
        date: "2024-03-04",
        views: 2200,
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        fallbackImage: "https://via.placeholder.com/600x400/9b59b6/ffffff?text=Слон",
        content: "Исследователи из Кении обнаружили, что слоны используют инфразвук (ниже 20 Гц) для общения на больших расстояниях..."
    }
];

// Категории
const categories = {
    dogs: "Собаки",
    cats: "Кошки", 
    birds: "Птицы",
    fish: "Рыбы",
    wild: "Дикие животные",
    science: "Наука",
    conservation: "Сохранение",
    all: "Все категории"
};

// Все теги
const allTags = [
    "собаки", "кошки", "птицы", "рыбы", "дельфины", "волки", "слоны",
    "наука", "исследование", "открытия", "технологии", "сохранение", "экология",
    "поведение", "здоровье", "терапия", "уход", "воспитание", "советы", "Амазонка", "Европа"
];

// Утилиты
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    };
    return date.toLocaleDateString('ru-RU', options);
}

function formatViews(views) {
    if (views >= 1000) {
        return (views / 1000).toFixed(1) + 'K';
    }
    return views.toString();
}

function getCategoryIcon(category) {
    const icons = {
        dogs: 'fas fa-dog',
        cats: 'fas fa-cat',
        birds: 'fas fa-dove',
        fish: 'fas fa-fish',
        wild: 'fas fa-hippo',
        science: 'fas fa-flask',
        conservation: 'fas fa-leaf',
        all: 'fas fa-paw'
    };
    return icons[category] || 'fas fa-paw';
}

function getCategoryColor(category) {
    const colors = {
        dogs: '#e74c3c',
        cats: '#3498db',
        birds: '#f39c12',
        fish: '#1abc9c',
        wild: '#9b59b6',
        science: '#e67e22',
        conservation: '#27ae60',
        all: '#2c3e50'
    };
    return colors[category] || '#2c3e50';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Функция для безопасной загрузки изображений
function getSafeImageUrl(article) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(article.image);
        img.onerror = () => resolve(article.fallbackImage || `https://via.placeholder.com/600x400/34495e/ffffff?text=${encodeURIComponent(article.title.substring(0, 20))}`);
        img.src = article.image;
    });
}

// Основное приложение
class NewsPortal {
    constructor() {
        this.articles = newsData;
        this.filteredArticles = [...newsData];
        this.currentPage = 1;
        this.pageSize = 6;
        
        this.init();
    }
    
    init() {
        this.bindElements();
        this.setupEventListeners();
        this.renderAll();
    }
    
    bindElements() {
        this.articlesContainer = document.getElementById('articlesContainer');
        this.popularArticles = document.getElementById('popularArticles');
        this.tagsCloud = document.getElementById('tagsCloud');
        this.articleCount = document.getElementById('articleCount');
        this.totalArticles = document.getElementById('totalArticles');
        this.totalViews = document.getElementById('totalViews');
        
        // Фильтры
        this.searchInput = document.getElementById('searchInput');
        this.categoryFilter = document.getElementById('categoryFilter');
        this.dateFilter = document.getElementById('dateFilter');
        this.sortFilter = document.getElementById('sortFilter');
        this.resetButton = document.getElementById('resetFilters');
        
        // Навигация
        this.navLinks = document.querySelectorAll('.nav-link');
        this.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        this.mainNav = document.querySelector('.main-nav');
        
        // Вид отображения
        this.viewButtons = document.querySelectorAll('.view-btn');
        
        // Подписка
        this.subscribeEmail = document.getElementById('subscribeEmail');
        this.subscribeBtn = document.getElementById('subscribeBtn');
        
        // Категории в футере
        this.footerCategories = document.querySelectorAll('.footer-category');
    }
    
    setupEventListeners() {
        // Дебаунс поиска (300ms)
        const debouncedSearch = debounce(() => {
            this.applyFilters();
        }, 300);
        
        this.searchInput.addEventListener('input', debouncedSearch);
        
        // Фильтры
        this.categoryFilter.addEventListener('change', () => {
            this.applyFilters();
        });
        
        this.dateFilter.addEventListener('change', () => {
            this.applyFilters();
        });
        
        this.sortFilter.addEventListener('change', () => {
            this.applyFilters();
        });
        
        this.resetButton.addEventListener('click', () => {
            this.resetFilters();
        });
        
        // Навигация по вкладкам (верхнее меню)
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.dataset.category;
                
                // Обновляем активную вкладку
                this.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Устанавливаем фильтр категории
                this.categoryFilter.value = category;
                this.applyFilters();
                
                // Закрываем мобильное меню если открыто
                if (window.innerWidth <= 768) {
                    this.mainNav.classList.remove('active');
                }
            });
        });
        
        // Категории в футере
        this.footerCategories.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.dataset.category;
                this.categoryFilter.value = category;
                this.applyFilters();
                
                // Обновляем активную вкладку в верхнем меню
                this.navLinks.forEach(l => {
                    l.classList.remove('active');
                    if (l.dataset.category === category) {
                        l.classList.add('active');
                    }
                });
                
                // Прокрутка к фильтрам
                document.querySelector('.search-section').scrollIntoView({ behavior: 'smooth' });
            });
        });
        
        // Мобильное меню
        this.mobileMenuBtn.addEventListener('click', () => {
            this.mainNav.classList.toggle('active');
        });
        
        // Вид отображения (сетка/список)
        this.viewButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.viewButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                this.renderArticles();
            });
        });
        
        // Подписка
        this.subscribeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleSubscription();
        });
        
        // Enter в поиске
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.applyFilters();
            }
        });
    }
    
    applyFilters() {
        let result = [...this.articles];
        
        // Поиск
        const searchTerm = this.searchInput.value.toLowerCase();
        if (searchTerm) {
            result = result.filter(article => 
                article.title.toLowerCase().includes(searchTerm) ||
                article.excerpt.toLowerCase().includes(searchTerm) ||
                article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
            );
        }
        
        // Категория
        const category = this.categoryFilter.value;
        if (category !== 'all') {
            result = result.filter(article => article.category === category);
        }
        
        // Дата
        const dateFilter = this.dateFilter.value;
        if (dateFilter !== 'all') {
            const now = new Date();
            result = result.filter(article => {
                const articleDate = new Date(article.date);
                const diffTime = now - articleDate;
                const diffDays = diffTime / (1000 * 60 * 60 * 24);
                
                switch(dateFilter) {
                    case 'today': return diffDays < 1;
                    case 'week': return diffDays < 7;
                    case 'month': return diffDays < 30;
                    case 'year': return diffDays < 365;
                    default: return true;
                }
            });
        }
        
        // Сортировка
        const sortBy = this.sortFilter.value;
        
        result.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            
            switch(sortBy) {
                case 'newest':
                    return dateB - dateA; // Сначала новые
                case 'oldest':
                    return dateA - dateB; // Сначала старые
                case 'popular':
                    return b.views - a.views; // По популярности
                default:
                    return dateB - dateA; // По умолчанию новые
            }
        });
        
        this.filteredArticles = result;
        this.currentPage = 1;
        this.renderArticles();
        this.updateUI();
    }
    
    resetFilters() {
        this.searchInput.value = '';
        this.categoryFilter.value = 'all';
        this.dateFilter.value = 'all';
        this.sortFilter.value = 'newest';
        
        // Сбрасываем активную вкладку навигации на "Главная"
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.category === 'all') {
                link.classList.add('active');
            }
        });
        
        this.applyFilters();
        this.searchInput.focus();
    }
    
    renderAll() {
        this.renderPopularArticles();
        this.renderTagsCloud();
        this.renderArticles();
        this.updateUI();
    }
    
    async renderArticles() {
        // Пагинация
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const articlesToShow = this.filteredArticles.slice(startIndex, endIndex);
        
        // Вид отображения
        const viewType = document.querySelector('.view-btn.active').dataset.view;
        
        // Если нет статей
        if (articlesToShow.length === 0) {
            this.articlesContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>Статьи не найдены</h3>
                    <p>Попробуйте изменить параметры поиска</p>
                    <button class="btn btn-primary" onclick="newsPortal.resetFilters()">
                        <i class="fas fa-redo"></i> Сбросить фильтры
                    </button>
                </div>
            `;
            document.getElementById('pagination').innerHTML = '';
            return;
        }
        
        // Рендерим статьи с безопасными изображениями
        let articlesHTML = '';
        for (const article of articlesToShow) {
            const safeImageUrl = await getSafeImageUrl(article);
            articlesHTML += await this.createArticleHTML(article, viewType, safeImageUrl);
        }
        
        this.articlesContainer.innerHTML = articlesHTML;
        this.articlesContainer.className = `articles-container ${viewType}`;
        
        // Пагинация
        this.renderPagination();
        
        // Добавляем анимацию
        setTimeout(() => {
            const cards = this.articlesContainer.querySelectorAll('.article-card');
            cards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.add('fade-in');
            });
        }, 100);
    }
    
    async createArticleHTML(article, viewType, imageUrl) {
        const categoryName = categories[article.category] || article.category;
        const categoryIcon = getCategoryIcon(article.category);
        const categoryColor = getCategoryColor(article.category);
        const formattedDate = formatDate(article.date);
        const formattedViews = formatViews(article.views);
        
        // Используем безопасный URL изображения
        const safeImageUrl = imageUrl || await getSafeImageUrl(article);
        
        return `
            <article class="article-card">
                <div class="article-image">
                    <img src="${safeImageUrl}" alt="${article.title}" loading="lazy" onerror="this.src='${article.fallbackImage || `https://via.placeholder.com/600x400/34495e/ffffff?text=${encodeURIComponent(article.title.substring(0, 20))}`}'">
                    <div class="article-category" style="background: ${categoryColor}">
                        <i class="${categoryIcon}"></i> ${categoryName}
                    </div>
                </div>
                <div class="article-content">
                    <h3 class="article-title">
                        <a href="#" onclick="newsPortal.showArticle(${article.id}); return false;">
                            ${article.title}
                        </a>
                    </h3>
                    <p class="article-excerpt">${article.excerpt}</p>
                    <div class="tags">
                        ${article.tags.map(tag => `
                            <span class="tag" onclick="newsPortal.searchByTag('${tag}')">${tag}</span>
                        `).join('')}
                    </div>
                    <div class="article-footer">
                        <div class="article-date">
                            <i class="far fa-calendar"></i>
                            ${formattedDate}
                        </div>
                        <div class="article-views">
                            <i class="far fa-eye"></i>
                            ${formattedViews}
                        </div>
                    </div>
                </div>
            </article>
        `;
    }
    
    renderPagination() {
        const totalPages = Math.ceil(this.filteredArticles.length / this.pageSize);
        const pagination = document.getElementById('pagination');
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let paginationHTML = '';
        
        // Кнопка "Назад"
        if (this.currentPage > 1) {
            paginationHTML += `
                <button class="page-btn prev" onclick="newsPortal.changePage(${this.currentPage - 1})">
                    <i class="fas fa-chevron-left"></i>
                </button>
            `;
        } else {
            paginationHTML += `<button class="page-btn prev disabled" disabled><i class="fas fa-chevron-left"></i></button>`;
        }
        
        // Страницы
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, startPage + 4);
        
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="page-btn ${i === this.currentPage ? 'active' : ''}" onclick="newsPortal.changePage(${i})">
                    ${i}
                </button>
            `;
        }
        
        // Кнопка "Вперед"
        if (this.currentPage < totalPages) {
            paginationHTML += `
                <button class="page-btn next" onclick="newsPortal.changePage(${this.currentPage + 1})">
                    <i class="fas fa-chevron-right"></i>
                </button>
            `;
        } else {
            paginationHTML += `<button class="page-btn next disabled" disabled><i class="fas fa-chevron-right"></i></button>`;
        }
        
        pagination.innerHTML = paginationHTML;
    }
    
    changePage(page) {
        if (page < 1 || page > Math.ceil(this.filteredArticles.length / this.pageSize)) {
            return;
        }
        
        this.currentPage = page;
        this.renderArticles();
        
        // Прокрутка к началу статей
        this.articlesContainer.scrollIntoView({ behavior: 'smooth' });
    }
    
    async renderPopularArticles() {
        const popularArticles = [...this.articles]
            .sort((a, b) => b.views - a.views)
            .slice(0, 5);
        
        let popularHTML = '';
        for (const article of popularArticles) {
            const safeImageUrl = await getSafeImageUrl(article);
            popularHTML += `
                <div class="popular-article" onclick="newsPortal.showArticle(${article.id})">
                    <h4>${article.title}</h4>
                    <div class="article-meta">
                        <span><i class="${getCategoryIcon(article.category)}"></i> ${categories[article.category]}</span>
                        <span><i class="far fa-eye"></i> ${formatViews(article.views)}</span>
                    </div>
                </div>
            `;
        }
        
        this.popularArticles.innerHTML = popularHTML;
    }
    
    renderTagsCloud() {
        // Подсчет частоты тегов
        const tagCounts = {};
        this.articles.forEach(article => {
            article.tags.forEach(tag => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            });
        });
        
        // Создание облака тегов
        const tagCloud = Object.entries(tagCounts).map(([tag, count]) => {
            let size = 14;
            if (count > 5) size = 22;
            else if (count > 3) size = 18;
            else if (count > 1) size = 16;
            
            return { tag, size };
        }).sort((a, b) => b.size - a.size);
        
        const tagsHTML = tagCloud.map(tag => `
            <span class="tag" 
                  style="font-size: ${tag.size}px;" 
                  onclick="newsPortal.searchByTag('${tag.tag}')">
                ${tag.tag}
            </span>
        `).join('');
        
        this.tagsCloud.innerHTML = tagsHTML;
    }
    
    updateUI() {
        // Обновляем счетчики
        this.articleCount.textContent = this.filteredArticles.length;
        this.totalArticles.textContent = this.articles.length;
        
        const totalViews = this.articles.reduce((sum, article) => sum + article.views, 0);
        this.totalViews.textContent = formatViews(totalViews) + '+';
    }
    
    searchByTag(tag) {
        this.searchInput.value = tag;
        this.applyFilters();
    }
    
    async showArticle(id) {
        const article = this.articles.find(a => a.id === id);
        if (article) {
            const safeImageUrl = await getSafeImageUrl(article);
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                padding: 20px;
            `;
            
            modal.innerHTML = `
                <div style="background: white; border-radius: 12px; max-width: 800px; width: 100%; max-height: 90vh; overflow-y: auto; position: relative;">
                    <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #666; z-index: 10;">×</button>
                    <div style="padding: 2rem;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 1rem;">
                            <span class="article-category" style="background: ${getCategoryColor(article.category)};">
                                <i class="${getCategoryIcon(article.category)}"></i> ${categories[article.category]}
                            </span>
                            <span style="color: #666;"><i class="far fa-calendar"></i> ${formatDate(article.date)}</span>
                            <span style="color: #666;"><i class="far fa-eye"></i> ${formatViews(article.views)} просмотров</span>
                        </div>
                        <h2 style="margin-bottom: 1rem; color: #333;">${article.title}</h2>
                        <img src="${safeImageUrl}" alt="${article.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1.5rem;" onerror="this.src='${article.fallbackImage || `https://via.placeholder.com/800x300/34495e/ffffff?text=${encodeURIComponent(article.title.substring(0, 30))}`}'">
                        <div style="line-height: 1.6; color: #444;">
                            ${article.content}
                        </div>
                        <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eee; display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${article.tags.map(tag => `<span style="background: #f0f0f0; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.9rem;">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Закрытие по клику на фон
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });
            
            // Закрытие по Escape
            document.addEventListener('keydown', function closeModal(e) {
                if (e.key === 'Escape') {
                    modal.remove();
                    document.removeEventListener('keydown', closeModal);
                }
            });
        }
    }
    
    handleSubscription() {
        const email = this.subscribeEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            this.showNotification('Пожалуйста, введите email', 'error');
            return;
        }
        
        if (!emailRegex.test(email)) {
            this.showNotification('Пожалуйста, введите корректный email', 'error');
            return;
        }
        
        // Сохраняем в localStorage
        try {
            let subscriptions = JSON.parse(localStorage.getItem('newsSubscriptions') || '[]');
            if (!subscriptions.includes(email)) {
                subscriptions.push(email);
                localStorage.setItem('newsSubscriptions', JSON.stringify(subscriptions));
            }
            
            this.showNotification('Вы успешно подписались на рассылку!', 'success');
            this.subscribeEmail.value = '';
        } catch (e) {
            this.showNotification('Ошибка при сохранении подписки', 'error');
        }
    }
    
    showNotification(message, type = 'info') {
        // Удаляем старые уведомления
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// Запускаем приложение
let newsPortal;

document.addEventListener('DOMContentLoaded', () => {
    newsPortal = new NewsPortal();
    window.newsPortal = newsPortal;
    
    // Добавляем обработчик для закрытия модального окна
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.querySelector('div[style*="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8)"]');
            if (modal) {
                modal.remove();
            }
        }
    });
});