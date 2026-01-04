/**
 * ============================================
 * SHIV TRANSPORT
 * Main JavaScript File
 * ============================================
 *
 * This script handles:
 * - Loading content from content.json
 * - Dynamic content injection
 * - Gallery lightbox functionality
 * - Mobile navigation
 * - Scroll animations
 * - Form handling
 */

// ============================================
// CONFIGURATION
// ============================================

const CONFIG = {
    contentFile: 'content.json',
    photosFolder: 'Photos',
    // Supported image extensions
    imageExtensions: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    // Animation observer threshold
    animationThreshold: 0.1
};

// ============================================
// GLOBAL STATE
// ============================================

let siteContent = null;
let galleryImages = [];
let currentImageIndex = 0;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', init);

async function init() {
    try {
        // Load content from JSON
        await loadContent();

        // Initialize all components
        initNavigation();
        initScrollEffects();
        initLightbox();
        initContactForm();
        initBackToTop();

        // Load gallery images
        await loadGalleryImages();

        // Hide loader
        hideLoader();

        console.log('Website initialized successfully!');
    } catch (error) {
        console.error('Initialization error:', error);
        hideLoader();
        showErrorMessage('Failed to load website content. Please refresh the page.');
    }
}

// ============================================
// CONTENT LOADING
// ============================================

async function loadContent() {
    try {
        const response = await fetch(CONFIG.contentFile);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        siteContent = await response.json();
        injectContent();
    } catch (error) {
        console.error('Error loading content:', error);
        throw error;
    }
}

function injectContent() {
    if (!siteContent) return;

    // Company Info
    setText('nav-company-name', siteContent.company?.name || 'Shiv Transport');
    setText('footer-company-name', siteContent.company?.name || 'Shiv Transport');

    // Hero Section
    setText('hero-heading', siteContent.hero?.heading);
    setText('hero-subheading', siteContent.hero?.subheading);
    setText('hero-description', siteContent.hero?.description);
    setText('hero-cta', siteContent.hero?.ctaButton);
    setAttr('hero-cta', 'href', siteContent.hero?.ctaButtonLink || '#contact');
    renderHeroFeatures();

    // Stats Section
    renderStats();

    // About Section
    setText('about-label', siteContent.about?.sectionTitle);
    setText('about-heading', siteContent.about?.heading);
    setText('about-description', siteContent.about?.description);
    setText('about-paragraph2', siteContent.about?.paragraph2);
    renderAboutHighlights();

    // Services Section
    setText('services-label', siteContent.services?.sectionTitle);
    setText('services-heading', siteContent.services?.heading);
    renderServices();

    // Clients Section
    setText('clients-label', siteContent.clients?.sectionTitle);
    setText('clients-heading', siteContent.clients?.heading);
    setText('clients-description', siteContent.clients?.description);
    setText('clients-disclaimer', siteContent.clients?.disclaimer);
    renderClients();

    // Gallery Section
    setText('gallery-label', siteContent.gallery?.sectionTitle);
    setText('gallery-heading', siteContent.gallery?.heading);
    setText('gallery-description', siteContent.gallery?.description);

    // Contact Section
    setText('contact-label', siteContent.contact?.sectionTitle);
    setText('contact-heading', siteContent.contact?.heading);
    setText('contact-description', siteContent.contact?.description);
    setText('address-label', siteContent.contact?.addressLabel);
    setText('contact-address', siteContent.contact?.address);
    setText('phone-label', siteContent.contact?.phoneLabel);
    setText('email-label', siteContent.contact?.emailLabel);
    renderContactPersons();

    // Google Maps embed
    const address = siteContent.contact?.address;
    if (address) {
        const encodedAddress = encodeURIComponent(address);
        const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
        const mapIframe = document.getElementById('google-map');
        if (mapIframe) {
            mapIframe.src = mapEmbedUrl;
        }
    }

    // Contact email
    const email = siteContent.company?.email;
    setText('contact-email', email);
    setAttr('contact-email', 'href', `mailto:${email}`);
    setAttr('footer-email-link', 'href', `mailto:${email}`);

    // WhatsApp float button
    const whatsapp = siteContent.company?.whatsapp;
    const whatsappUrl = `https://wa.me/91${whatsapp}?text=Hello, I'm interested in your transport services.`;
    setAttr('whatsapp-float', 'href', whatsappUrl);
    setAttr('footer-whatsapp', 'href', whatsappUrl);

    // Phone link
    const primaryPhone = siteContent.contact?.contacts?.[0]?.phone;
    setAttr('footer-phone-link', 'href', `tel:+91${primaryPhone}`);

    // Form labels
    setText('label-name', siteContent.contact?.formLabels?.name);
    setText('label-email', siteContent.contact?.formLabels?.email);
    setText('label-phone', siteContent.contact?.formLabels?.phone);
    setText('label-message', siteContent.contact?.formLabels?.message);
    setText('form-submit', siteContent.contact?.formLabels?.submit);

    // Footer
    setText('footer-tagline', siteContent.footer?.tagline);
    setText('footer-copyright', siteContent.footer?.copyright);
    setText('current-year', new Date().getFullYear().toString());

    // Navigation links
    updateNavLinks();
}

// ============================================
// RENDER FUNCTIONS
// ============================================

function renderHeroFeatures() {
    const container = document.getElementById('hero-features');
    if (!container || !siteContent.hero?.features) return;

    const iconSVGs = {
        'truck': '<svg viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg"><path d="M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z"/></svg>',
        'map': '<svg viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg"><path d="M384 476.1L192 421.2V35.9L384 90.8V476.1zm32-1.2V88.4L543.1 37.5c15.8-6.3 32.9 5.3 32.9 22.3v334.8c0 9.8-6 18.6-15.1 22.3L416 474.8zM15.1 95.1L160 37.2V423.6L.9 481.5C-14.9 487.8-32 476.2-32 459.2V124.4c0-9.8 6-18.6 15.1-22.3z"/></svg>',
        'clock': '<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/></svg>',
        'shield': '<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0zm0 66.8V444.8C394 378 431.1 230.1 432 141.4L256 66.8l0 0z"/></svg>'
    };

    container.innerHTML = siteContent.hero.features.map(feature => `
        <div class="hero-feature">
            <div class="hero-feature-icon">
                ${iconSVGs[feature.icon] || iconSVGs['truck']}
            </div>
            <span class="hero-feature-text">${feature.text}</span>
        </div>
    `).join('');
}

function renderStats() {
    const container = document.getElementById('stats-container');
    if (!container || !siteContent.stats?.items) return;

    container.innerHTML = siteContent.stats.items.map(stat => `
        <div class="stat-item scroll-animate">
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
}

function renderAboutHighlights() {
    const container = document.getElementById('about-highlights');
    if (!container || !siteContent.about?.highlights) return;

    container.innerHTML = siteContent.about.highlights.map(highlight => `
        <li class="about-highlight-item">${highlight}</li>
    `).join('');
}

function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container || !siteContent.services?.items) return;

    const iconMap = {
        'truck': '🚛',
        'package': '📦',
        'warehouse': '🏭',
        'clock': '⏰',
        'industry': '🏗️',
        'shield': '🛡️'
    };

    container.innerHTML = siteContent.services.items.map(service => `
        <div class="service-card scroll-animate">
            <div class="service-icon">${iconMap[service.icon] || '📦'}</div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-description">${service.description}</p>
        </div>
    `).join('');
}

function renderClients() {
    const container = document.getElementById('clients-grid');
    if (!container || !siteContent.clients?.list) return;

    // Client logos configuration
    // You can replace these with actual logo URLs if you have permission
    const clientLogos = {
        'Ballarpur Industries Ltd': {
            logo: null, // Add logo URL here if available
            initials: 'BILT',
            color: '#1a5f7a'
        },
        'ISGEC': {
            logo: null,
            initials: 'ISGEC',
            color: '#c41e3a'
        },
        'SRF': {
            logo: null,
            initials: 'SRF',
            color: '#0066b3'
        },
        'Garware Technical Fibres Ltd': {
            logo: null,
            initials: 'GTF',
            color: '#2e7d32'
        }
    };

    container.innerHTML = siteContent.clients.list.map(client => {
        const config = clientLogos[client] || {
            initials: client.split(' ').map(w => w[0]).slice(0, 3).join(''),
            color: '#1a365d'
        };

        // If a logo URL is provided, use it; otherwise use styled initials
        if (config.logo) {
            return `
                <div class="client-card scroll-animate">
                    <img src="${config.logo}" alt="${client} logo" class="client-logo">
                    <p class="client-name">${client}</p>
                </div>
            `;
        } else {
            return `
                <div class="client-card scroll-animate">
                    <div class="client-logo-placeholder" style="background: linear-gradient(135deg, ${config.color} 0%, ${adjustColor(config.color, 30)} 100%);">
                        ${config.initials}
                    </div>
                    <p class="client-name">${client}</p>
                </div>
            `;
        }
    }).join('');
}

// Helper function to lighten/darken colors
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

function renderContactPersons() {
    const container = document.getElementById('contact-phones');
    if (!container || !siteContent.contact?.contacts) return;

    container.innerHTML = siteContent.contact.contacts.map(person => `
        <div class="contact-person">
            <p class="contact-person-name">${person.name}</p>
            <p class="contact-person-role">${person.role}</p>
            <a href="tel:+91${person.phone}" class="contact-link">${person.phone}</a>
        </div>
    `).join('');
}

function updateNavLinks() {
    if (!siteContent.navigation) return;

    const navLinks = document.querySelectorAll('[data-nav]');
    navLinks.forEach(link => {
        const key = link.getAttribute('data-nav');
        if (siteContent.navigation[key]) {
            link.textContent = siteContent.navigation[key];
        }
    });
}

// ============================================
// GALLERY
// ============================================

async function loadGalleryImages() {
    const container = document.getElementById('gallery-grid');
    const emptyMessage = document.getElementById('gallery-empty');
    if (!container) return;

    // Try to load images from the Photos folder
    // Since we can't directly read directory contents in the browser,
    // we'll try common image names or use a gallery.json file

    try {
        // First, try to load from gallery.json if it exists
        const galleryResponse = await fetch('gallery.json');
        if (galleryResponse.ok) {
            const galleryData = await galleryResponse.json();
            galleryImages = galleryData.images || [];
        }
    } catch (error) {
        // gallery.json doesn't exist, try predefined image names
        console.log('No gallery.json found, checking for images directly...');

        // Try common image patterns
        galleryImages = await probeForImages();
    }

    if (galleryImages.length === 0) {
        // Show placeholder images for demo
        galleryImages = createPlaceholderGallery();
    }

    renderGallery(container);

    if (galleryImages.length === 0 && emptyMessage) {
        emptyMessage.style.display = 'block';
    }
}

async function probeForImages() {
    const foundImages = [];
    const folder = CONFIG.photosFolder;

    // Try common naming patterns
    const patterns = [
        // Numbered patterns
        ...Array.from({ length: 20 }, (_, i) => `${i + 1}`),
        ...Array.from({ length: 20 }, (_, i) => `image${i + 1}`),
        ...Array.from({ length: 20 }, (_, i) => `photo${i + 1}`),
        ...Array.from({ length: 20 }, (_, i) => `img${i + 1}`),
        // Common names
        'truck', 'fleet', 'warehouse', 'delivery', 'team', 'office',
        'transport', 'cargo', 'loading', 'vehicle'
    ];

    for (const pattern of patterns) {
        for (const ext of CONFIG.imageExtensions) {
            const path = `${folder}/${pattern}.${ext}`;
            const exists = await imageExists(path);
            if (exists) {
                foundImages.push({
                    src: path,
                    alt: pattern.replace(/[0-9]/g, '').trim() || 'Gallery image',
                    caption: ''
                });
            }
        }

        // Stop if we found enough images
        if (foundImages.length >= 12) break;
    }

    return foundImages;
}

function imageExists(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

function createPlaceholderGallery() {
    // Create placeholder gallery items with gradient backgrounds
    const placeholders = [
        { title: 'Modern Fleet', icon: '🚛' },
        { title: 'Warehouse Ops', icon: '🏭' },
        { title: 'Safe Delivery', icon: '📦' },
        { title: 'Team Excellence', icon: '👥' },
        { title: 'Route Network', icon: '🗺️' },
        { title: 'Cargo Handling', icon: '📋' }
    ];

    return placeholders.map((item, index) => ({
        placeholder: true,
        title: item.title,
        icon: item.icon,
        index: index
    }));
}

function renderGallery(container) {
    container.innerHTML = galleryImages.map((image, index) => {
        if (image.placeholder) {
            return `
                <div class="gallery-item scroll-animate" data-index="${index}">
                    <div style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
                        <span style="font-size: 3rem; margin-bottom: 0.5rem;">${image.icon}</span>
                        <span style="font-size: 0.875rem; opacity: 0.8;">${image.title}</span>
                    </div>
                    <div class="gallery-item-overlay">
                        <span>🔍</span>
                    </div>
                </div>
            `;
        }

        return `
            <div class="gallery-item scroll-animate" data-index="${index}">
                <img src="${image.src}" alt="${image.alt || 'Gallery image'}" loading="lazy">
                <div class="gallery-item-overlay">
                    <span>🔍</span>
                </div>
            </div>
        `;
    }).join('');

    // Add click handlers
    container.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-index'));
            openLightbox(index);
        });
    });

    // Re-initialize scroll animations for new elements
    initScrollAnimations();
}

// ============================================
// LIGHTBOX
// ============================================

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateLightboxImage();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const image = galleryImages[currentImageIndex];
    const imgElement = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');

    if (image.placeholder) {
        // For placeholder images, show a styled div
        imgElement.style.display = 'none';
        caption.innerHTML = `
            <div style="font-size: 5rem; margin-bottom: 1rem;">${image.icon}</div>
            <div style="font-size: 1.5rem;">${image.title}</div>
            <div style="font-size: 0.875rem; opacity: 0.7; margin-top: 0.5rem;">Add your images to the Photos folder</div>
        `;
    } else {
        imgElement.style.display = 'block';
        imgElement.src = image.src;
        imgElement.alt = image.alt || 'Gallery image';
        caption.textContent = image.caption || '';
    }
}

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navbar.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navbar.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active nav link
        updateActiveNavLink();
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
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

// ============================================
// SCROLL EFFECTS
// ============================================

function initScrollEffects() {
    initScrollAnimations();
}

function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: CONFIG.animationThreshold }
    );

    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// BACK TO TOP
// ============================================

function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Send message via WhatsApp
        const whatsapp = siteContent?.company?.whatsapp || '9370144964';

        // Create WhatsApp message with form data
        const message =
            `*New Inquiry from Website*\n\n` +
            `*Name:* ${data.name}\n` +
            `*Email:* ${data.email}\n` +
            `*Phone:* ${data.phone}\n\n` +
            `*Message:*\n${data.message}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/91${whatsapp}?text=${encodedMessage}`;

        // Open WhatsApp in new tab
        window.open(whatsappUrl, '_blank');

        // Show success message
        showFormMessage('Opening WhatsApp to send your message...', 'success');

        // Reset form after short delay
        setTimeout(() => {
            form.reset();
        }, 1000);
    });
}

function showFormMessage(message, type) {
    const form = document.getElementById('contact-form');
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 1rem;
        margin-top: 1rem;
        border-radius: 0.5rem;
        text-align: center;
        background: ${type === 'success' ? '#38a169' : '#e53e3e'};
        color: white;
    `;
    form.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function setText(id, text) {
    const element = document.getElementById(id);
    if (element && text !== undefined) {
        element.textContent = text;
    }
}

function setAttr(id, attr, value) {
    const element = document.getElementById(id);
    if (element && value !== undefined) {
        element.setAttribute(attr, value);
    }
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }
}

function showErrorMessage(message) {
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        text-align: center;
        z-index: 1000;
    `;
    container.innerHTML = `
        <h2 style="color: #e53e3e; margin-bottom: 1rem;">Error</h2>
        <p style="color: #4a5568;">${message}</p>
        <button onclick="location.reload()" style="
            margin-top: 1rem;
            padding: 0.75rem 1.5rem;
            background: #1a365d;
            color: white;
            border: none;
            border-radius: 0.25rem;
            cursor: pointer;
        ">Refresh Page</button>
    `;
    document.body.appendChild(container);
}

// ============================================
// DEBUG HELPER
// ============================================

// Expose content for debugging in console
window.getSiteContent = () => siteContent;
window.getGalleryImages = () => galleryImages;
