document.addEventListener('DOMContentLoaded', function() {

    function scrollToSection(id) {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    function filterBooks(genre) {
            const genreTabs = document.querySelectorAll('.genre-tab');
            genreTabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.dataset.filter === genre) {
                    tab.classList.add('active');
                }
            });

            const books = document.querySelectorAll('.catalog-book');
            books.forEach(book => {
                if (genre === 'all' || book.dataset.genre === genre) {
                    book.style.display = 'block';
                } else {
                    book.style.display = 'none';
                }
            });
        }

    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    
    const genreTabs = document.querySelectorAll('.genre-tab');
    if (genreTabs.length > 0) {
        genreTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                genreTabs.forEach(t => {
                    t.classList.remove('active');
                });
                this.classList.add('active');
                document.querySelectorAll('.catalog-book').forEach(book => {
                    if (filter === 'all') {
                        book.style.display = 'flex';
                    } else {
                        book.style.display = book.getAttribute('data-genre') === filter ? 'flex' : 'none';
                    }
                });
            });
        });

      
        const activeTab = document.querySelector('.genre-tab.active');
        if (activeTab) {
            activeTab.click();
        }
    }

    
    function setupMobileSearch() {
        const searchContainer = document.querySelector('.search-container');
        const searchProfile = document.querySelector('.search-profile');
        
        if (!searchContainer || !searchProfile) return;
        
     
        const existingIcon = document.querySelector('.mobile-search-icon');
        if (existingIcon) {
            existingIcon.remove();
        }
        
        if (window.innerWidth <= 480) {
            const searchIcon = document.createElement('div');
            searchIcon.className = 'icon mobile-search-icon';
            searchIcon.innerHTML = '<i class="fas fa-search"></i>';
            
            searchIcon.addEventListener('click', function() {
                searchContainer.style.display = searchContainer.style.display === 'block' ? 'none' : 'block';
                if (searchContainer.style.display === 'block') {
                    document.querySelector('.search-bar')?.focus();
                }
            });
            
            searchProfile.prepend(searchIcon);
            searchContainer.style.display = 'none';
        } else {
            searchContainer.style.display = 'block';
        }
    }


    function adjustHeader() {
        const header = document.querySelector('header');
        if (!header) return;
        
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('nav');
            const logo = document.querySelector('.logo');
            const searchProfile = document.querySelector('.search-profile');
            
            if (nav && logo && searchProfile) {
                header.style.minHeight = (logo.offsetHeight + nav.offsetHeight + searchProfile.offsetHeight + 20) + 'px';
            }
        } else {
            header.style.minHeight = '';
        }
    }

    
    function init() {
        setupMobileSearch();
        adjustHeader();
        
    
        document.querySelectorAll('button[onclick^="scrollToSection"]').forEach(button => {
            button.addEventListener('click', function() {
                const match = this.getAttribute('onclick').match(/'([^']+)'/);
                if (match && match[1]) {
                    scrollToSection(match[1]);
                }
            });
        });
    }

   
    function openBookDetailsPage(title, author, year, description, availability, cover) {
        const params = new URLSearchParams();
        params.append('title', title);
        params.append('author', author);
        params.append('year', year);
        params.append('description', description);
        params.append('availability', availability);
        params.append('cover', cover);
        window.location.href = 'detalhes.html?' + params.toString();
    }

    function goToReservationPage(title, author, cover, availability) {
        const params = new URLSearchParams();
        params.append('title', title);
        params.append('author', author);
        params.append('cover', cover);
        params.append('availability', availability);
        params.append('origin', 'disponiveis'); // Esta linha garante o comportamento correto
        window.location.href = 'reserva.html?' + params.toString();
    }
    document.addEventListener('DOMContentLoaded', () => {
            const genreTabs = document.querySelectorAll('.genre-tab');
            genreTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const filter = tab.dataset.filter;
                    filterBooks(filter);
                });
            });

            const searchBar = document.getElementById('search-bar');
            const catalogBooks = document.querySelectorAll('.catalog-book');

            searchBar.addEventListener('keyup', (e) => {
                const searchTerm = e.target.value.toLowerCase();

                catalogBooks.forEach(book => {
                    const title = book.querySelector('h3').textContent.toLowerCase();
                    const author = book.querySelector('.author').textContent.toLowerCase();

                    if (title.includes(searchTerm) || author.includes(searchTerm)) {
                        book.style.display = 'block';
                    } else {
                        book.style.display = 'none';
                    }
                });
            });
        });
    
    window.openBookDetailsPage = openBookDetailsPage;
    window.goToReservationPage = goToReservationPage;
    window.scrollToSection = scrollToSection;
    window.filterBooks = filterBooks;

    
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            setupMobileSearch();
            adjustHeader();
        }, 250);
    });

    
    init();
});
 'flex';
