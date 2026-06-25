// ELATAM HOME - Master SPA Interaction Engine (Video Hero, Typewriter & Private Office Edition)

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  const state = {
    currentFormStep: 1,
    preselectedItem: null,
    activeFilter: 'all',
    folio: [] // Stores curated product items
  };

  const mockData = window.mockData || { founder: {}, products: [], houseManagers: [], blogPosts: [], testimonials: [] };
  const WHATSAPP_NUMBER = "256788485446";

  // ==================== DOM ELEMENTS ====================
  const siteHeader = document.querySelector('.site-header');
  const shopGrid = document.getElementById('shopGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const rosterGrid = document.getElementById('rosterGrid');
  const blogContainer = document.getElementById('blogContainer');
  const testimonialSlides = document.getElementById('testimonialSlides');
  const carouselDots = document.getElementById('carouselDots');
  const founderContainer = document.getElementById('founderContainer');

  // Drawers, Menu & Modals
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const bioDrawer = document.getElementById('bioDrawer');
  const folioDrawer = document.getElementById('folioDrawer');
  const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const btnCloseMobileMenu = document.getElementById('btnCloseMobileMenu');
  const folioItemsContainer = document.getElementById('folioItemsContainer');
  const folioTotalPrice = document.getElementById('folioTotalPrice');
  const folioCountDesktop = document.getElementById('folioCountDesktop');
  const folioCountMobile = document.getElementById('folioCountMobile');
  const folioTriggerDesktop = document.getElementById('folioTriggerDesktop');
  const folioTriggerMobile = document.getElementById('folioTriggerMobile');
  const btnDispatchFolioWa = document.getElementById('btnDispatchFolioWa');
  const btnFolioProceedForm = document.getElementById('btnFolioProceedForm');
  const quickviewModal = document.getElementById('quickviewModal');

  // Form Elements
  const inquiryForm = document.getElementById('inquiryForm');
  const formSteps = document.querySelectorAll('.form-step');
  const progressSteps = document.querySelectorAll('.progress-step');
  const progressBarFill = document.getElementById('progressBarFill');
  const btnNextStep1 = document.getElementById('btnNextStep1');
  const btnNextStep2 = document.getElementById('btnNextStep2');
  const btnPrevStep2 = document.getElementById('btnPrevStep2');
  const btnPrevStep3 = document.getElementById('btnPrevStep3');
  const successScreen = document.getElementById('successScreen');
  const preselectIndicator = document.getElementById('preselectIndicator');
  const preselectLabel = document.getElementById('preselectLabel');
  const btnRemovePreselect = document.getElementById('btnRemovePreselect');
  const serviceCards = document.querySelectorAll('.service-card');

  // ==================== INTERSECTION OBSERVER TYPEWRITER ====================
  const typewriterElements = document.querySelectorAll('.typewriter-title');
  
  const typewriterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.getAttribute('data-typewriter') || '';
        if (!el.classList.contains('typed')) {
          el.classList.add('typed');
          el.textContent = '';
          let i = 0;
          const speed = 45; // ms per character
          function typeChar() {
            if (i < text.length) {
              el.textContent += text.charAt(i);
              i++;
              setTimeout(typeChar, speed);
            }
          }
          typeChar();
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  typewriterElements.forEach(el => {
    el.textContent = ''; // Ensure blank prior to intersection reveal
    typewriterObserver.observe(el);
  });

  // ==================== SCROLL & NAV LOGIC ====================
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });

  // Mobile Bottom Nav Highlights
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  mobileNavItems.forEach(item => {
    item.addEventListener('click', function() {
      mobileNavItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Hamburger Mobile Menu Logic
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      drawerBackdrop.classList.add('active');
      mobileMenuDrawer.classList.add('active');
    });
  }

  if (btnCloseMobileMenu) {
    btnCloseMobileMenu.addEventListener('click', closeDrawers);
  }

  document.querySelectorAll('.mobile-menu-link, .mobile-menu-btn').forEach(link => {
    link.addEventListener('click', closeDrawers);
  });

  // ==================== WHATSAPP HELPER ====================
  function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(url, '_blank');
  }

  // ==================== CURATION FOLIO LOGIC ====================
  function updateFolioUI() {
    const count = state.folio.length;
    if (folioCountDesktop) folioCountDesktop.textContent = count;
    if (folioCountMobile) folioCountMobile.textContent = count;

    if (count === 0) {
      folioItemsContainer.innerHTML = `
        <div style="text-align:center; padding: 4rem 1rem; color: var(--color-forest-deep); opacity: 0.7;">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1.5rem auto; display:block;"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          <h4 style="font-size: 1.5rem; font-family: 'Cormorant Garamond', serif; margin-bottom: 0.5rem;">Your Folio is Empty</h4>
          <p style="font-size: 0.95rem;">Explore our curated shop to add exquisite heirloom pieces to your personal reserve.</p>
        </div>
      `;
      if (folioTotalPrice) folioTotalPrice.textContent = 'UGX 0';
      if (btnDispatchFolioWa) btnDispatchFolioWa.disabled = true;
      if (btnFolioProceedForm) btnFolioProceedForm.disabled = true;
      return;
    }

    if (btnDispatchFolioWa) btnDispatchFolioWa.disabled = false;
    if (btnFolioProceedForm) btnFolioProceedForm.disabled = false;

    folioItemsContainer.innerHTML = '';
    let total = 0;

    state.folio.forEach((item, index) => {
      total += item.numericPrice;
      const el = document.createElement('div');
      el.className = 'folio-item';
      el.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="folio-item-img">
        <div class="folio-item-details">
          <h4 class="folio-item-title">${item.title}</h4>
          <div class="folio-item-price">${item.price}</div>
        </div>
        <button class="btn-remove-folio" data-index="${index}">Remove</button>
      `;
      folioItemsContainer.appendChild(el);
    });

    if (folioTotalPrice) {
      folioTotalPrice.textContent = `UGX ${total.toLocaleString()}`;
    }

    // Attach remove listeners
    folioItemsContainer.querySelectorAll('.btn-remove-folio').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.getAttribute('data-index'));
        state.folio.splice(idx, 1);
        updateFolioUI();
      });
    });
  }

  function openFolioDrawer() {
    updateFolioUI();
    drawerBackdrop.classList.add('active');
    folioDrawer.classList.add('active');
  }

  if (folioTriggerDesktop) folioTriggerDesktop.addEventListener('click', openFolioDrawer);
  if (folioTriggerMobile) folioTriggerMobile.addEventListener('click', openFolioDrawer);

  if (btnDispatchFolioWa) {
    btnDispatchFolioWa.addEventListener('click', () => {
      if (state.folio.length === 0) return;
      let message = `*ELATAM HOME - Private Curation Folio Inquiry*\n\n`;
      message += `Hello ELATAM HOME Concierge, I have curated the following heirloom pieces in my folio and would love to discuss acquisition and delivery:\n\n`;
      state.folio.forEach((item, idx) => {
        message += `${idx + 1}. *${item.title}* - ${item.price}\n`;
      });
      message += `\n*Estimated Acquisition Total:* ${folioTotalPrice.textContent}\n\n`;
      message += `Please advise on current inventory availability.`;
      openWhatsApp(message);
    });
  }

  if (btnFolioProceedForm) {
    btnFolioProceedForm.addEventListener('click', () => {
      if (state.folio.length === 0) return;
      closeDrawers();
      const itemsSummary = state.folio.map(i => i.title).join(', ');
      preselectForInquiry(`Curation Folio (${state.folio.length} Pieces): ${itemsSummary} [Total: ${folioTotalPrice.textContent}]`);
    });
  }

  // ==================== RENDER FUNCTIONS ====================
  
  // Render Founder
  function renderFounder() {
    if (!founderContainer || !mockData.founder) return;
    const f = mockData.founder;
    founderContainer.innerHTML = `
      <div class="founder-box">
        <div class="founder-img-wrapper">
          <img src="${f.image}" alt="${f.name}" class="founder-img">
        </div>
        <div class="founder-content">
          <h3 class="typewriter-title" data-typewriter="${f.name}"></h3>
          <span class="founder-title">${f.title}</span>
          <p class="founder-bio">${f.bio}</p>
          <button class="btn btn-whatsapp btn-founder-wa">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.882-.788-1.478-1.761-1.651-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.012c-.198 0-.52.074-.793.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.871.118.575-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            <span>Chat Directly with Concierge</span>
          </button>
        </div>
      </div>
    `;

    // Attach observer to newly created founder title
    const founderTitleEl = founderContainer.querySelector('.typewriter-title');
    if (founderTitleEl) {
      founderTitleEl.textContent = '';
      typewriterObserver.observe(founderTitleEl);
    }

    founderContainer.querySelector('.btn-founder-wa').addEventListener('click', () => {
      openWhatsApp(`Hello ELATAM HOME Concierge, I am visiting the website and would love to discuss Priscilla's master training and household curation services.`);
    });
  }

  // Render Curated Shop
  function renderShop(filter = 'all') {
    if (!shopGrid) return;
    shopGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
      ? mockData.products 
      : mockData.products.filter(p => p.category === filter);

    filteredProducts.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card fade-in';
      card.innerHTML = `
        <div class="product-img-wrapper" data-id="${prod.id}">
          <span class="product-badge">${prod.category}</span>
          <img src="${prod.image}" alt="${prod.title}" class="product-img">
          <button class="product-quickview-btn" data-id="${prod.id}">Quick View</button>
        </div>
        <div class="product-info">
          <div>
            <h3 class="product-title" data-id="${prod.id}">${prod.title}</h3>
            <div class="product-price">${prod.price}</div>
          </div>
          <div class="product-actions">
            <button class="btn btn-gold btn-add-folio" data-id="${prod.id}">+ Add to Folio</button>
            <button class="btn btn-whatsapp btn-inquire-wa" data-id="${prod.id}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right:0.4rem;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              Inquire on WhatsApp
            </button>
          </div>
        </div>
      `;
      shopGrid.appendChild(card);
    });

    // Attach Listeners to newly created card buttons
    shopGrid.querySelectorAll('.btn-add-folio').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const prod = mockData.products.find(p => p.id === id);
        state.folio.push(prod);
        openFolioDrawer();
      });
    });

    shopGrid.querySelectorAll('.btn-inquire-wa').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.closest('.btn-inquire-wa').getAttribute('data-id');
        const prod = mockData.products.find(p => p.id === id);
        openWhatsApp(`Hello ELATAM HOME Concierge, I am inquiring about the Curated Piece: ${prod.title} (${prod.price}). Please share availability and delivery details.`);
      });
    });

    shopGrid.querySelectorAll('.product-quickview-btn, .product-img-wrapper, .product-title').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.btn-inquire-wa') || e.target.closest('.btn-add-folio')) return;
        const id = el.getAttribute('data-id');
        openQuickviewModal(id);
      });
    });
  }

  // Render House Managers Roster
  function renderRoster() {
    if (!rosterGrid) return;
    rosterGrid.innerHTML = '';

    mockData.houseManagers.forEach(hm => {
      const card = document.createElement('div');
      card.className = 'hm-card';
      
      const specialtiesHtml = hm.specialties.map(s => `<span class="hm-specialty-tag">${s}</span>`).join('');
      
      card.innerHTML = `
        <div class="hm-img-wrapper">
          <div class="hm-rating">★ ${hm.rating}.0</div>
          <img src="${hm.image}" alt="${hm.name}" class="hm-img">
        </div>
        <div class="hm-info">
          <h3 class="hm-name">${hm.name}</h3>
          <span class="hm-title">${hm.title}</span>
          <div class="hm-specialties">${specialtiesHtml}</div>
          <div class="hm-actions">
            <button class="btn btn-secondary btn-view-bio" data-id="${hm.id}">View Full Bio</button>
            <button class="btn btn-gold btn-book-hm" data-id="${hm.id}">Book via Concierge Form</button>
            <button class="btn btn-whatsapp btn-hm-wa" data-id="${hm.id}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right:0.4rem;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              Inquire on WhatsApp
            </button>
          </div>
        </div>
      `;
      rosterGrid.appendChild(card);
    });

    rosterGrid.querySelectorAll('.btn-view-bio').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        openBioDrawer(id);
      });
    });

    rosterGrid.querySelectorAll('.btn-book-hm').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const hm = mockData.houseManagers.find(m => m.id === id);
        preselectForInquiry(`House Manager: ${hm.name} (${hm.title})`);
      });
    });

    rosterGrid.querySelectorAll('.btn-hm-wa').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.closest('.btn-hm-wa').getAttribute('data-id');
        const hm = mockData.houseManagers.find(m => m.id === id);
        openWhatsApp(`Hello ELATAM HOME Concierge, I am inquiring about booking House Manager: ${hm.name} (${hm.title}). Please share interview availability.`);
      });
    });
  }

  // Render Editorial Blog
  function renderBlog() {
    if (!blogContainer) return;
    blogContainer.innerHTML = '';

    if (mockData.blogPosts.length === 0) return;

    // First post is featured
    const featured = mockData.blogPosts[0];
    const secondaryPosts = mockData.blogPosts.slice(1);

    const featuredEl = document.createElement('div');
    featuredEl.className = 'blog-featured';
    featuredEl.setAttribute('data-id', featured.id);
    featuredEl.innerHTML = `
      <div class="blog-featured-img-wrapper">
        <img src="${featured.image}" alt="${featured.title}" class="blog-img">
      </div>
      <div class="blog-featured-content">
        <div class="blog-meta">
          <span>${featured.category}</span> • <span>${featured.readTime}</span>
        </div>
        <h3 class="blog-featured-title">${featured.title}</h3>
        <p class="blog-excerpt">${featured.excerpt}</p>
        <span class="btn-read-more">Read Editorial <span class="arrow-icon">→</span></span>
      </div>
    `;

    const secondaryGridEl = document.createElement('div');
    secondaryGridEl.className = 'blog-secondary-grid';

    secondaryPosts.forEach(post => {
      const card = document.createElement('div');
      card.className = 'blog-secondary-card';
      card.setAttribute('data-id', post.id);
      card.innerHTML = `
        <div class="blog-secondary-img-wrapper">
          <img src="${post.image}" alt="${post.title}" class="blog-img">
        </div>
        <div class="blog-secondary-content">
          <div>
            <div class="blog-meta">
              <span>${post.category}</span> • <span>${post.readTime}</span>
            </div>
            <h4 class="blog-secondary-title">${post.title}</h4>
          </div>
          <span class="btn-read-more">Read Editorial <span class="arrow-icon">→</span></span>
        </div>
      `;
      secondaryGridEl.appendChild(card);
    });

    blogContainer.appendChild(featuredEl);
    blogContainer.appendChild(secondaryGridEl);

    blogContainer.querySelectorAll('.blog-featured, .blog-secondary-card').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        openBlogModal(id);
      });
    });
  }

  // Render Testimonials Carousel
  function renderTestimonials() {
    if (!testimonialSlides || !carouselDots) return;
    testimonialSlides.innerHTML = '';
    carouselDots.innerHTML = '';

    mockData.testimonials.forEach((test, idx) => {
      const slide = document.createElement('div');
      slide.className = 'testimonial-slide';
      slide.innerHTML = `
        <span class="quote-icon">“</span>
        <div class="testimonial-quote">${test.quote}</div>
        <div class="testimonial-author">${test.author}</div>
        <div class="testimonial-role">${test.role}</div>
        <span class="testimonial-manager">${test.manager}</span>
      `;
      testimonialSlides.appendChild(slide);

      const dot = document.createElement('div');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('data-index', idx);
      carouselDots.appendChild(dot);
    });

    let currentSlide = 0;
    const dots = carouselDots.querySelectorAll('.carousel-dot');

    function goToSlide(index) {
      currentSlide = index;
      testimonialSlides.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
    }

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        goToSlide(index);
      });
    });

    // Auto rotate
    setInterval(() => {
      currentSlide = (currentSlide + 1) % mockData.testimonials.length;
      goToSlide(currentSlide);
    }, 6000);
  }

  // ==================== FILTER LOGIC ====================
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.getAttribute('data-filter');
      renderShop(filter);
    });
  });

  // ==================== DRAWERS & MODALS LOGIC ====================
  function closeDrawers() {
    drawerBackdrop.classList.remove('active');
    if (bioDrawer) bioDrawer.classList.remove('active');
    if (folioDrawer) folioDrawer.classList.remove('active');
    if (mobileMenuDrawer) mobileMenuDrawer.classList.remove('active');
  }

  function openBioDrawer(hmId) {
    const hm = mockData.houseManagers.find(m => m.id === hmId);
    if (!hm) return;

    const specialtiesHtml = hm.specialties.map(s => `<span class="hm-specialty-tag">${s}</span>`).join('');

    const bioContent = bioDrawer.querySelector('.drawer-body');
    bioContent.innerHTML = `
      <div class="hm-img-wrapper" style="margin-bottom: 2rem; border-radius: 16px; overflow: hidden;">
        <img src="${hm.image}" alt="${hm.name}" class="hm-img" style="position: relative; padding:0; width:100%; height:auto;">
      </div>
      <h2 class="hm-name" style="font-size: 2.2rem; margin-bottom: 0.5rem;">${hm.name}</h2>
      <span class="hm-title" style="font-size: 1.05rem; color: var(--color-gold-antique); margin-bottom: 1.5rem; display: block;">${hm.title} (${hm.experience})</span>
      <div class="hm-specialties" style="justify-content: flex-start; margin-bottom: 2.25rem;">${specialtiesHtml}</div>
      <h3 style="font-size: 1.4rem; margin-bottom: 1rem;">Professional Bio</h3>
      <p style="margin-bottom: 2.5rem; line-height: 1.7; font-size: 1rem;">${hm.bio}</p>
      <h3 style="font-size: 1.4rem; margin-bottom: 1rem; color: var(--color-gold-antique);">Success Highlight</h3>
      <div style="background: rgba(212, 175, 55, 0.15); border: 1px solid var(--color-gold-earth); padding: 1.5rem; border-radius: 8px; font-style: italic; font-size: 0.95rem;">
        “${hm.successHighlight}”
      </div>
    `;

    const bioFooter = bioDrawer.querySelector('.drawer-footer');
    bioFooter.innerHTML = `
      <button class="btn btn-whatsapp btn-drawer-wa" style="width: 100%; margin-bottom: 1rem;" data-id="${hm.id}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right:0.4rem;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
        Instant WhatsApp Booking
      </button>
      <button class="btn btn-gold btn-drawer-book-hm" style="width: 100%;" data-id="${hm.id}">Book via Concierge Form</button>
    `;

    bioFooter.querySelector('.btn-drawer-wa').addEventListener('click', () => {
      openWhatsApp(`Hello ELATAM HOME Concierge, I am reviewing the profile for House Manager: ${hm.name} (${hm.title}) and would love to book an interview.`);
    });

    bioFooter.querySelector('.btn-drawer-book-hm').addEventListener('click', () => {
      closeDrawers();
      preselectForInquiry(`House Manager: ${hm.name} (${hm.title})`);
    });

    drawerBackdrop.classList.add('active');
    bioDrawer.classList.add('active');
  }

  function openQuickviewModal(productId) {
    const prod = mockData.products.find(p => p.id === productId);
    if (!prod) return;

    quickviewModal.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img-wrapper">
          <img src="${prod.image}" alt="${prod.title}" class="modal-img">
        </div>
        <div class="modal-content">
          <div class="modal-close-wrapper">
            <button class="btn-close btn-modal-close">×</button>
          </div>
          <div>
            <div class="modal-meta">${prod.category}</div>
            <h2 class="modal-title">${prod.title}</h2>
            <div class="product-price" style="font-size: 1.4rem; margin-bottom: 1.5rem;">${prod.price}</div>
            <p class="modal-desc">${prod.description}</p>
            <div class="modal-specs">
              <div class="spec-item"><span class="spec-label">Dimensions / Details:</span> ${prod.dimensions}</div>
              <div class="spec-item"><span class="spec-label">Preservation & Care:</span> ${prod.care}</div>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <button class="btn btn-gold btn-modal-add-folio" style="width: 100%;">+ Add to Curation Folio</button>
            <button class="btn btn-whatsapp btn-modal-wa" style="width: 100%;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right:0.4rem;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              Inquire on WhatsApp
            </button>
          </div>
        </div>
      </div>
    `;

    quickviewModal.querySelector('.btn-modal-close').addEventListener('click', closeModal);
    
    quickviewModal.querySelector('.btn-modal-add-folio').addEventListener('click', () => {
      closeModal();
      state.folio.push(prod);
      openFolioDrawer();
    });

    quickviewModal.querySelector('.btn-modal-wa').addEventListener('click', () => {
      openWhatsApp(`Hello ELATAM HOME Concierge, I am inquiring about the Curated Piece: ${prod.title} (${prod.price}). Please share availability and delivery details.`);
    });

    modalBackdrop.classList.add('active');
    quickviewModal.classList.add('active');
  }

  function openBlogModal(blogId) {
    const post = mockData.blogPosts.find(b => b.id === blogId);
    if (!post) return;

    quickviewModal.innerHTML = `
      <div class="modal-grid" style="grid-template-columns: 1fr;">
        <div class="blog-modal-content">
          <div class="modal-close-wrapper">
            <button class="btn-close btn-modal-close">×</button>
          </div>
          <div class="blog-meta" style="justify-content: center; margin-bottom: 1.5rem;">
            <span>${post.category}</span> • <span>${post.date}</span> • <span>${post.readTime}</span>
          </div>
          <h1 class="blog-modal-title">${post.title}</h1>
          <div class="blog-modal-img-container">
            <img src="${post.image}" alt="${post.title}" style="position: absolute; top:0; left:0; width:100%; height:100%; object-fit:cover;">
          </div>
          <div class="blog-modal-body-text">
            ${post.content}
          </div>
          <div class="blog-modal-actions">
            <button class="btn btn-whatsapp btn-editorial-wa">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right:0.4rem;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              Discuss Curation on WhatsApp
            </button>
            <button class="btn btn-gold btn-editorial-consult">Book Concierge Consultation</button>
          </div>
        </div>
      </div>
    `;

    quickviewModal.querySelector('.btn-modal-close').addEventListener('click', closeModal);
    
    quickviewModal.querySelector('.btn-editorial-wa').addEventListener('click', () => {
      openWhatsApp(`Hello ELATAM HOME Concierge, I just read your editorial: "${post.title}" and would love to discuss your lifestyle curation services.`);
    });

    quickviewModal.querySelector('.btn-editorial-consult').addEventListener('click', () => {
      closeModal();
      preselectForInquiry(`Lifestyle Curation Consultation (From Editorial: ${post.title})`);
    });

    modalBackdrop.classList.add('active');
    quickviewModal.classList.add('active');
  }

  function closeModal() {
    modalBackdrop.classList.remove('active');
    if (quickviewModal) quickviewModal.classList.remove('active');
  }

  // Attach Close Listeners
  document.querySelectorAll('.btn-close-drawer').forEach(btn => btn.addEventListener('click', closeDrawers));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawers);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // ==================== INQUIRY & BOOKING FORM LOGIC ====================
  function preselectForInquiry(subjectText) {
    state.preselectedItem = subjectText;
    preselectLabel.textContent = subjectText;
    preselectIndicator.classList.add('active');

    // Smooth scroll to form
    const inquirySection = document.getElementById('inquirySection');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  if (btnRemovePreselect) {
    btnRemovePreselect.addEventListener('click', () => {
      state.preselectedItem = null;
      preselectIndicator.classList.remove('active');
    });
  }

  // Service Card Selection
  serviceCards.forEach(card => {
    card.addEventListener('click', function() {
      serviceCards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
    });
  });

  // Form Multi-Step Navigation
  function updateFormStep(step) {
    state.currentFormStep = step;

    formSteps.forEach((s, idx) => {
      if (idx + 1 === step) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });

    progressSteps.forEach((p, idx) => {
      if (idx + 1 === step) {
        p.className = 'progress-step active';
      } else if (idx + 1 < step) {
        p.className = 'progress-step completed';
      } else {
        p.className = 'progress-step';
      }
    });

    if (step === 1) progressBarFill.style.width = '0%';
    if (step === 2) progressBarFill.style.width = '50%';
    if (step === 3) progressBarFill.style.width = '100%';
  }

  if (btnNextStep1) btnNextStep1.addEventListener('click', () => updateFormStep(2));
  if (btnNextStep2) btnNextStep2.addEventListener('click', () => updateFormStep(3));
  if (btnPrevStep2) btnPrevStep2.addEventListener('click', () => updateFormStep(1));
  if (btnPrevStep3) btnPrevStep3.addEventListener('click', () => updateFormStep(2));

  // Form Submission Simulation & WhatsApp Deep Linking
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Gather Data
      const selectedService = document.querySelector('.service-card.selected .service-card-title')?.textContent || 'General Inquiry';
      const urgency = document.getElementById('selectUrgency')?.value || 'Not specified';
      const details = document.getElementById('textareaDetails')?.value || 'No additional details provided.';
      const fullName = document.getElementById('inputName')?.value || 'Client';
      const email = document.getElementById('inputEmail')?.value || 'No email';
      const phone = document.getElementById('inputPhone')?.value || 'No phone';

      let message = `*ELATAM HOME - Secure Concierge Inquiry*\n\n`;
      message += `*Client Name:* ${fullName}\n`;
      message += `*Email:* ${email}\n`;
      message += `*Phone:* ${phone}\n\n`;
      message += `*Area of Interest:* ${selectedService}\n`;
      if (state.preselectedItem) {
        message += `*Attached Subject:* ${state.preselectedItem}\n`;
      }
      message += `*Urgency:* ${urgency}\n`;
      message += `*Scope / Details:* ${details}`;

      // Open WhatsApp with complete summary
      openWhatsApp(message);

      // Hide form steps and progress, show success screen
      document.querySelector('.form-progress').style.display = 'none';
      formSteps.forEach(s => s.classList.remove('active'));
      if (preselectIndicator) preselectIndicator.classList.remove('active');
      
      successScreen.classList.add('active');
    });
  }

  // ==================== INITIALIZATION ====================
  renderFounder();
  renderShop();
  renderRoster();
  renderBlog();
  renderTestimonials();
});
