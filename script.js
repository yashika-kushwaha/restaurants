document.addEventListener('DOMContentLoaded', function () {

    // ========== MOBILE NAVIGATION TOGGLE ==========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ========== STICKY NAVBAR ON SCROLL ==========
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(12, 12, 12, 0.95)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.background = 'rgba(12, 12, 12, 0.85)';
        }

        lastScrollTop = scrollTop;
    });

    // ========== MENU FILTERING ==========
    const menuData = [
        {
            id: 1,
            title: "Truffle Arancini",
            price: "$24",
            category: "appetizer",
            description: "Crispy saffron risotto balls filled with black truffle and mozzarella, served with wild mushroom sauce.",
            image: "images/Truffle_Arancini.jpg"
        },
        {
            id: 2,
            title: "Lobster Bisque",
            price: "$32",
            category: "appetizer",
            description: "Rich and creamy bisque made with Atlantic lobster, brandy, and a touch of saffron.",
            image: "images/Lobster.jpg"
        },
        {
            id: 3,
            title: "Wagyu Beef Tenderloin",
            price: "$89",
            category: "main",
            description: "Premium Japanese A5 Wagyu beef served with truffle mashed potatoes and seasonal vegetables.",
            image: "images/Tenderloin.jpg"
        },
        {
            id: 4,
            title: "Atlantic Halibut",
            price: "$58",
            category: "main",
            description: "Pan-seared halibut with lemon beurre blanc, asparagus, and herb quinoa.",
            image: "images/Atlantic.jpg"
        },
        {
            id: 5,
            title: "Chocolate Soufflé",
            price: "$22",
            category: "dessert",
            description: "Warm dark chocolate soufflé with a molten center, served with vanilla bean ice cream.",
            image: "images/Chocolate.jpg"
        },
        {
            id: 6,
            title: "Crème Brûlée",
            price: "$18",
            category: "dessert",
            description: "Classic vanilla bean crème brûlée with a perfectly caramelized sugar crust.",
            image: "images/CrèmeBrûlée.jpg"
        },
        {
            id: 7,
            title: "Golden Saffron Martini",
            price: "$19",
            category: "drink",
            description: "Premium vodka infused with saffron, honey, and a hint of lemon.",
            image: "images/Saffron.jpg"
        },
        {
            id: 8,
            title: "Vintage Wine Selection",
            price: "$28+",
            category: "drink",
            description: "Curated selection from our 1,200-bottle cellar, featuring rare vintages from around the world.",
            image: "images/Wine.jpg"
        }
    ];

    const menuGrid = document.querySelector('.menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderMenuItems(items) {
        menuGrid.innerHTML = '';

        items.forEach(item => {
            const menuCard = document.createElement('div');
            menuCard.className = 'menu-card fade-in';
            menuCard.dataset.category = item.category;

            menuCard.innerHTML = `
                <div class="menu-image" style="background-image: url('${item.image}')"></div>
                <div class="menu-content">
                    <div class="menu-header">
                        <div>
                            <h4 class="menu-title">${item.title}</h4>
                            <span class="menu-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
                        </div>
                        <div class="menu-price">${item.price}</div>
                    </div>
                    <p class="menu-desc">${item.description}</p>
                </div>
            `;

            menuGrid.appendChild(menuCard);
        });

        // Trigger fade-in animation
        setTimeout(() => {
            document.querySelectorAll('.menu-card').forEach(card => {
                card.classList.add('visible');
            });
        }, 100);
    }

    // Initial render
    renderMenuItems(menuData);

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            if (filter === 'all') {
                renderMenuItems(menuData);
            } else {
                const filteredItems = menuData.filter(item => item.category === filter);
                renderMenuItems(filteredItems);
            }
        });
    });

    // ========== CHEF'S SPECIAL SLIDER ==========
    const dishSlides = [
        {
            name: "Truffle-Encrusted Dover Sole",
            ingredients: "Dover sole, black truffle, butter, chives, lemon",
            description: "A delicate whole Dover sole encrusted with black truffle shavings and pan-seared to perfection. Served with a lemon butter sauce and seasonal vegetables.",
            image: "images/Encrusted.jpg"
        },
        {
            name: "Herb-Crusted Rack of Lamb",
            ingredients: "New Zealand lamb, rosemary, thyme, garlic, Dijon mustard",
            description: "A perfectly cooked rack of lamb with a herb crust, served with roasted garlic mashed potatoes and a red wine reduction.",
            image: "images/Crusted.jpg"
        },
        {
            name: "Wild Mushroom Risotto",
            ingredients: "Arborio rice, wild mushrooms, Parmesan, white wine, truffle oil",
            description: "Creamy risotto made with a variety of wild foraged mushrooms, finished with truffle oil and aged Parmesan.",
            image: "images/Mushroom.jpg"
        }
    ];

    const sliderTrack = document.querySelector('.slider-track');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentSlide = 0;

    function renderSlides() {
        sliderTrack.innerHTML = '';

        dishSlides.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.className = 'dish-slide';
            slideElement.innerHTML = `
                <div class="dish-image" style="background-image: url('${slide.image}')"></div>
                <div class="dish-info">
                    <h3 class="dish-name">${slide.name}</h3>
                    <p class="dish-ingredients"><strong>Ingredients:</strong> ${slide.ingredients}</p>
                    <p class="dish-desc">${slide.description}</p>
                    <div class="chef-note">
                        <p><em>"A harmonious balance of earthy flavors with a luxurious finish." - Chef Laurent</em></p>
                    </div>
                </div>
            `;

            sliderTrack.appendChild(slideElement);
        });

        updateSlider();
    }

    function updateSlider() {
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    prevBtn.addEventListener('click', function () {
        currentSlide = (currentSlide - 1 + dishSlides.length) % dishSlides.length;
        updateSlider();
    });

    nextBtn.addEventListener('click', function () {
        currentSlide = (currentSlide + 1) % dishSlides.length;
        updateSlider();
    });

    // Auto-slide for chef's special
    let slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % dishSlides.length;
        updateSlider();
    }, 5000);

    // Pause auto-slide on hover
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    sliderContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % dishSlides.length;
            updateSlider();
        }, 5000);
    });

    renderSlides();

    // ========== GALLERY LIGHTBOX ==========
    const galleryData = [
        {
            src: "images/bg.png",
            caption: "Our main dining room with evening ambiance"
        },
        {
            src: "images/g2.png",
            caption: "The chef's table experience"
        },
        {
            src: "images/g3.png",
            caption: "Seasonal tasting menu presentation"
        },
        {
            src: "images/g4.png",
            caption: "Plated dish from our signature menu"
        },
        {
            src: "images/g5.png",
            caption: "Wine cellar with rare vintages"
        },
        {
            src: "images/g6.png",
            caption: "Private dining room for special occasions"
        }
    ];

    const masonryGallery = document.querySelector('.masonry-gallery');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentImageIndex = 0;

    function renderGallery() {
        masonryGallery.innerHTML = '';

        galleryData.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item fade-in';
            galleryItem.innerHTML = `
                <img src="${item.src}" alt="Restaurant image ${index + 1}" class="gallery-img" data-index="${index}">
                <div class="gallery-overlay">
                    <p>${item.caption}</p>
                </div>
            `;

            masonryGallery.appendChild(galleryItem);
        });

        // Add click event to gallery images
        document.querySelectorAll('.gallery-img').forEach(img => {
            img.addEventListener('click', function () {
                currentImageIndex = parseInt(this.dataset.index);
                openLightbox(currentImageIndex);
            });
        });

        // Trigger fade-in animation
        setTimeout(() => {
            document.querySelectorAll('.gallery-item').forEach(item => {
                item.classList.add('visible');
            });
        }, 100);
    }

    function openLightbox(index) {
        currentImageIndex = index;
        lightboxImage.src = galleryData[currentImageIndex].src;
        lightboxCaption.textContent = galleryData[currentImageIndex].caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryData.length;
        lightboxImage.src = galleryData[currentImageIndex].src;
        lightboxCaption.textContent = galleryData[currentImageIndex].caption;
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
        lightboxImage.src = galleryData[currentImageIndex].src;
        lightboxCaption.textContent = galleryData[currentImageIndex].caption;
    }

    // Lightbox event listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });

    renderGallery();

    // ========== REVIEWS SLIDER ==========
    const reviewsData = [
        {
            name: "Michael Rodriguez",
            role: "Food Critic, Culinary Times",
            rating: 5,
            text: "Epicurean Elegance redefines fine dining. Each dish is not only visually stunning but tells a story through flavor. The wagyu beef tenderloin was the best I've had in my 20-year career.",
            avatar: "images/h1.png"
        },
        {
            name: "Sophia Chen",
            role: "Michelin Guide Reviewer",
            rating: 5,
            text: "From the moment you enter, you're transported to a world of culinary excellence. The attention to detail, from service to presentation, is unmatched. An extraordinary dining experience.",
            avatar: "images/h2.png"
        },
        {
            name: "James Wilson",
            role: "Regular Patron",
            rating: 5,
            text: "I've celebrated many special occasions here, and each time exceeds expectations. The truffle arancini is life-changing, and the wine pairing recommendations are always perfect.",
            avatar: "images/h3.png"
        }
    ];

    const reviewsTrack = document.querySelector('.reviews-track');
    const sliderDots = document.querySelector('.slider-dots');
    let currentReview = 0;

    function renderReviews() {
        reviewsTrack.innerHTML = '';
        sliderDots.innerHTML = '';

        reviewsData.forEach((review, index) => {
            // Create review card
            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-card';

            // Generate star rating
            let stars = '';
            for (let i = 0; i < 5; i++) {
                stars += i < review.rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
            }

            reviewCard.innerHTML = `
                <div class="review-rating">${stars}</div>
                <p class="review-text">"${review.text}"</p>
                <div class="review-author">
                    <div class="author-avatar" style="background-image: url('${review.avatar}')"></div>
                    <div class="author-info">
                        <h5>${review.name}</h5>
                        <p>${review.role}</p>
                    </div>
                </div>
            `;

            reviewsTrack.appendChild(reviewCard);

            // Create dot
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.dataset.index = index;
            sliderDots.appendChild(dot);

            // Add click event to dot
            dot.addEventListener('click', function () {
                currentReview = parseInt(this.dataset.index);
                updateReviewsSlider();
            });
        });

        updateReviewsSlider();
    }

    function updateReviewsSlider() {
        reviewsTrack.style.transform = `translateX(-${currentReview * 100}%)`;

        // Update active dot
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentReview);
        });
    }

    // Auto-slide for reviews
    let reviewInterval = setInterval(() => {
        currentReview = (currentReview + 1) % reviewsData.length;
        updateReviewsSlider();
    }, 6000);

    // Pause auto-slide on hover
    reviewsTrack.addEventListener('mouseenter', () => clearInterval(reviewInterval));
    reviewsTrack.addEventListener('mouseleave', () => {
        reviewInterval = setInterval(() => {
            currentReview = (currentReview + 1) % reviewsData.length;
            updateReviewsSlider();
        }, 6000);
    });

    renderReviews();

    // ========== RESERVATION FORM VALIDATION ==========
    const reservationForm = document.getElementById('reservationForm');
    const formSuccess = document.getElementById('formSuccess');

    reservationForm.addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;

        // Reset errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });

        // Validate name
        const nameInput = document.getElementById('name');
        if (!nameInput.value.trim()) {
            document.querySelector('#name + .form-error').textContent = 'Please enter your name';
            isValid = false;
        }

        // Validate email
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            document.querySelector('#email + .form-error').textContent = 'Please enter your email';
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            document.querySelector('#email + .form-error').textContent = 'Please enter a valid email address';
            isValid = false;
        }

        // Validate phone
        const phoneInput = document.getElementById('phone');
        if (!phoneInput.value.trim()) {
            document.querySelector('#phone + .form-error').textContent = 'Please enter your phone number';
            isValid = false;
        }

        // Validate guests
        const guestsInput = document.getElementById('guests');
        if (!guestsInput.value) {
            document.querySelector('#guests + .form-error').textContent = 'Please select number of guests';
            isValid = false;
        }

        // Validate date
        const dateInput = document.getElementById('date');
        if (!dateInput.value) {
            document.querySelector('#date + .form-error').textContent = 'Please select a date';
            isValid = false;
        } else {
            const selectedDate = new Date(dateInput.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                document.querySelector('#date + .form-error').textContent = 'Please select a future date';
                isValid = false;
            }
        }

        // Validate time
        const timeInput = document.getElementById('time');
        if (!timeInput.value) {
            document.querySelector('#time + .form-error').textContent = 'Please select a time';
            isValid = false;
        }

        if (isValid) {
            // Show success message
            formSuccess.classList.add('active');

            // Reset form after 5 seconds
            setTimeout(() => {
                reservationForm.reset();
                formSuccess.classList.remove('active');
            }, 5000);

            // In a real application, you would send the form data to a server here
            console.log('Form submitted successfully:', {
                name: nameInput.value,
                email: emailInput.value,
                phone: phoneInput.value,
                guests: guestsInput.value,
                date: dateInput.value,
                time: timeInput.value,
                specialRequests: document.getElementById('special-requests').value
            });
        }
    });

    // ========== SCROLL ANIMATIONS ==========
    function checkScroll() {
        const fadeElements = document.querySelectorAll('.fade-in');

        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }

    // Initial check
    checkScroll();

    // Check on scroll
    window.addEventListener('scroll', checkScroll);

    // ========== ACTIVE NAV LINK ON SCROLL ==========
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // ========== INITIALIZE ==========
    // Set minimum date for reservation form to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('date').value = tomorrow.toISOString().split('T')[0];
});