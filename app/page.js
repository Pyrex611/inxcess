const BODY_HTML = `
<!-- 1. ANNOUNCEMENT BAR (Single-line horizontal scroll on narrow screens) -->
  <div class="bg-obsidian text-canvas text-[11px] font-mono tracking-widest uppercase py-2 px-4 overflow-x-auto no-scrollbar">
    <div class="min-w-max mx-auto flex items-center justify-start md:justify-center gap-6 whitespace-nowrap">
      <span class="shrink-0">Complimentary Delivery Within Makurdi & Nationwide Orders Over ₦100,000</span>
      <span class="text-stone/40 shrink-0">|</span>
      <span class="text-accent shrink-0">Collection 04: "Monolith" Now Live</span>
    </div>
  </div>

  <!-- 2. FLOATING GLASS NAVIGATION (Responsive Brand Wordmark + Logo + Apparels Dropdown) -->
  <header class="sticky top-0 z-40 glass-nav border-b border-stone transition-all">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">

      <!-- Left Group: Logo + Scaled Brand Wordmark + Uncrowded Desktop Nav -->
      <div class="flex items-center gap-3 sm:gap-6 md:gap-8 min-w-0">
        <a href="#" class="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <img src="JAYELLE.JPEG" alt="JAYELLE COLLECTIONS Logo" class="w-7 h-7 sm:w-8 sm:h-8 object-contain squircle-xs shrink-0" />
          <span class="font-serif text-[15px] sm:text-xl md:text-xl lg:text-2xl xl:text-3xl tracking-[0.05em] sm:tracking-[0.12em] lg:tracking-[0.04em] xl:tracking-[0.12em] font-semibold uppercase truncate">
            JAYELLE COLLECTIONS
          </span>
        </a>

        <nav class="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.16em] font-medium" id="apparels-dropdown-wrapper">
          <!-- Apparels Dropdown Trigger -->
          <div class="relative">
            <button
              id="apparels-trigger"
              type="button"
              aria-expanded="false"
              aria-haspopup="true"
              class="flex items-center gap-1.5 px-3 py-1.5 squircle-sm hover:bg-stone/50 hover:text-accentHover transition-all uppercase tracking-[0.16em]"
            >
              <span>Apparels</span>
              <i data-lucide="chevron-down" id="apparels-chevron" class="w-3.5 h-3.5 transition-transform duration-200"></i>
            </button>

            <!-- Dropdown Panel Containing All 10 Segregations (Viewport-Safe Width) -->
            <div
              id="apparels-menu"
              class="hidden absolute left-0 top-full mt-3 w-[min(92vw,540px)] p-3.5 sm:p-4 squircle-md bg-obsidian text-canvas border border-stone/20 shadow-2xl z-50"
            >
              <div class="flex items-center justify-between px-2.5 pb-2.5 mb-2.5 border-b border-canvas/10 font-mono text-[10px] uppercase tracking-widest">
                <span class="text-accent">All Segregations</span>
                <span class="text-canvas/60">10 Departments</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[65dvh] overflow-y-auto pr-0.5" id="apparels-dropdown-grid">
                <!-- Populated dynamically from DEPARTMENTS -->
              </div>
            </div>
          </div>

          <a href="#sec-silhouettes" class="px-2 py-1.5 squircle-sm text-muted hover:text-obsidian transition-colors">New In</a>
          <a href="#lookbook" class="px-2 py-1.5 squircle-sm text-muted hover:text-obsidian transition-colors">Editorial</a>
        </nav>
      </div>

      <!-- Right Utility Actions -->
      <div class="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <button onclick="toggleSearch()" class="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 squircle-sm text-xs uppercase tracking-widest hover:bg-stone/50 hover:text-accentHover transition-all" aria-label="Search">
          <i data-lucide="search" class="w-4 h-4 stroke-[1.5]"></i>
          <span class="hidden sm:inline">Search</span>
        </button>

        <button onclick="toggleCart()" class="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 squircle-sm text-xs uppercase tracking-widest hover:bg-stone/50 hover:text-accentHover transition-all" aria-label="Shopping Bag">
          <i data-lucide="shopping-bag" class="w-4 h-4 stroke-[1.5]"></i>
          <span class="hidden sm:inline">Bag</span>
          <span id="cart-count" class="font-mono text-[10px] sm:text-[11px] bg-accent text-obsidian font-medium px-1.5 sm:px-2 py-0.5 squircle-sm">0</span>
        </button>

        <button onclick="toggleMobileNav()" class="md:hidden p-1.5 sm:p-2 squircle-sm hover:bg-stone/50 transition-colors" aria-label="Toggle Menu">
          <i data-lucide="menu" class="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation & Apparels Accordion -->
    <div id="mobile-nav" class="hidden md:hidden border-t border-stone bg-canvas px-4 sm:px-6 py-4 space-y-3">
      <button id="mobile-apparels-toggle" type="button" class="w-full flex items-center justify-between py-1.5 text-xs font-mono uppercase tracking-widest text-accentHover">
        <span>Apparels (10 Departments)</span>
        <i data-lucide="chevron-down" id="mobile-apparels-chevron" class="w-4 h-4 transition-transform duration-200"></i>
      </button>

      <div id="mobile-apparels-list" class="grid grid-cols-2 gap-2 pb-3 border-b border-stone">
        <!-- Populated dynamically from DEPARTMENTS -->
      </div>

      <div class="flex items-center gap-6 text-xs font-mono uppercase tracking-widest pt-1">
        <a href="#sec-silhouettes" onclick="toggleMobileNav()" class="hover:text-accentHover">New In</a>
        <a href="#lookbook" onclick="toggleMobileNav()" class="hover:text-accentHover">Editorial</a>
      </div>
    </div>

    <!-- Expandable Global Search Bar -->
    <div id="search-drawer" class="hidden border-t border-stone bg-canvas px-4 sm:px-6 md:px-12 py-3">
      <div class="max-w-2xl mx-auto flex items-center gap-3 px-4 py-2 squircle-sm border border-stone bg-canvas">
        <i data-lucide="search" class="w-4 h-4 text-muted"></i>
        <input
          type="text"
          id="search-input"
          onkeyup="handleGlobalSearch(this.value)"
          placeholder="Search Jordans, palms, joggers, kaftans, abayas, jalabiyas, caps, hats, wigs, bags, eyewear..."
          class="w-full bg-transparent text-sm focus:outline-none placeholder:text-muted"
        />
        <button onclick="clearSearch()" class="px-2.5 py-1 squircle-sm text-xs font-mono uppercase text-muted hover:bg-stone/50 hover:text-obsidian">CLEAR</button>
      </div>
    </div>
  </header>

  <!-- 3. HERO: UNCHOKED COMPACT MOBILE STAGE, SIDE-BY-SIDE ON DESKTOP -->
  <section class="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 pt-4 pb-5 md:py-10">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

      <!-- Desktop-Only Left Editorial Copy & Metrics -->
      <div class="hidden lg:block lg:col-span-5 space-y-6 animate-reveal">
        <div class="inline-flex items-center gap-2 border border-stone squircle-sm px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest text-muted">
          <span class="w-1.5 h-1.5 rounded-full bg-accent"></span>
          Makurdi Flagship & Nationwide Dispatch
        </div>

        <h1 class="font-serif text-5xl xl:text-7xl leading-[0.98] font-normal tracking-tight">
          Sculpted forms for <span class="italic font-normal text-accentHover">modern</span> permanence.
        </h1>

        <p class="text-muted text-base leading-relaxed max-w-md font-light">
          Outerwear, Jordans and leather palms, jogger sets and kaftans, flowing abayas and jalabiyas, structured caps and hats, raw HD lace units, carry bags, and eyewear in one storefront.
        </p>

        <div class="flex flex-wrap items-center gap-4 pt-1">
          <a href="#sec-silhouettes" class="bg-obsidian text-canvas squircle-md px-8 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-accent hover:text-obsidian transition-all flex items-center gap-3">
            Explore Departments
            <i data-lucide="arrow-down-right" class="w-4 h-4 stroke-[1.5]"></i>
          </a>
          <a href="#lookbook" class="border border-stone squircle-md px-7 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:border-obsidian transition-colors">
            View Campaign
          </a>
        </div>

        <div class="pt-6 border-t border-stone grid grid-cols-3 gap-4 text-xs">
          <div>
            <p class="font-mono font-medium text-obsidian">10 DEPARTMENTS</p>
            <p class="text-muted text-[11px] mt-0.5">Complete Wardrobe</p>
          </div>
          <div>
            <p class="font-mono font-medium text-obsidian">SAME-DAY MAKURDI</p>
            <p class="text-muted text-[11px] mt-0.5">24–48H Nationwide</p>
          </div>
          <div>
            <p class="font-mono font-medium text-obsidian">VERIFIED STOCK</p>
            <p class="text-muted text-[11px] mt-0.5">Quality Checked</p>
          </div>
        </div>
      </div>

      <!-- Hero Visual Composition (Compact Unchoked Frame on Narrow Screens, Side Image on Desktop) -->
      <div class="lg:col-span-7 relative">
        <div class="relative min-h-[340px] sm:min-h-[390px] lg:min-h-0 lg:aspect-[16/15] overflow-hidden bg-stone squircle-md sm:squircle-lg border border-stone">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
            alt="JAYELLE COLLECTIONS Editorial Campaign"
            class="absolute inset-0 lg:static w-full h-full object-cover object-top lg:object-center"
          />

          <!-- Scrim Only on Narrow Screens (< lg) -->
          <div class="lg:hidden absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-obsidian/15"></div>

          <!-- Unchoked Overlaid Content for Narrow Screens (< lg): Badge + Headline + Actions Only -->
          <div class="lg:hidden relative z-10 min-h-[340px] sm:min-h-[390px] p-5 sm:p-7 flex flex-col justify-end gap-3.5 text-canvas animate-reveal">
            <div class="inline-flex self-start items-center gap-2 border border-canvas/25 bg-obsidian/55 backdrop-blur-sm squircle-sm px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-canvas/90">
              <span class="w-1.5 h-1.5 rounded-full bg-accent"></span>
              AW26 Archive
            </div>

            <h1 class="font-serif text-3xl sm:text-4xl leading-[1.02] font-normal tracking-tight text-canvas">
              Sculpted forms for <span class="italic font-normal text-accent">modern</span> permanence.
            </h1>

            <div class="flex flex-wrap items-center gap-2.5 pt-0.5">
              <a href="#sec-silhouettes" class="bg-accent text-obsidian squircle-sm px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold hover:bg-accentHover hover:text-canvas transition-all flex items-center gap-1.5">
                Explore
                <i data-lucide="arrow-down-right" class="w-3.5 h-3.5 stroke-[1.75]"></i>
              </a>
              <a href="#lookbook" class="border border-canvas/35 bg-obsidian/45 backdrop-blur-xs text-canvas squircle-sm px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-medium hover:border-accent hover:text-accent transition-colors">
                View Campaign
              </a>
            </div>
          </div>

          <!-- Floating Product Hotspot Card (Desktop) -->
          <div class="hidden lg:flex items-center justify-between gap-4 absolute bottom-6 right-6 w-80 bg-canvas/95 backdrop-blur-md p-4 squircle-md border border-stone shadow-sm">
            <div>
              <p class="text-[10px] font-mono uppercase tracking-widest text-muted">Featured Piece</p>
              <p class="text-sm font-medium mt-0.5">Structured Virgin Wool Trench</p>
              <p class="font-mono text-xs text-muted mt-0.5">₦65,000</p>
            </div>
            <button onclick="openQuickView(1)" class="bg-obsidian text-canvas p-3 squircle-sm hover:bg-accent hover:text-obsidian transition-colors" aria-label="Quick View">
              <i data-lucide="plus" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- 4. SEGREGATED HORIZONTAL-SCROLL DEPARTMENT ROWS -->
  <main id="departments-container" class="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 space-y-8 md:space-y-12 pb-8">
    <!-- Dynamically rendered 10 horizontal department rows -->
  </main>

  <!-- 5. EDITORIAL LOOKBOOK & CRAFTSMANSHIP BANNER -->
  <section id="lookbook" class="bg-obsidian text-canvas py-12 md:py-18 my-6">
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

      <div class="lg:col-span-6">
        <div class="aspect-[4/3] overflow-hidden bg-neutral-900 squircle-md sm:squircle-lg border border-stone/15">
          <img
            src="https://aabcollection.com/cdn/shop/files/Editorial_2022_02_27_0399R.jpg?v=1751543417"
            alt="Textile & Artisanal Craftsmanship"
            class="w-full h-full object-cover object-top opacity-90 hover:scale-103 transition-transform duration-700"
          />
        </div>
      </div>

      <div class="lg:col-span-6 space-y-4 lg:space-y-5 lg:pl-6">
        <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent">Sourcing & Provenance</span>
        <h2 class="font-serif text-3xl sm:text-5xl leading-tight">
          Curated in Makurdi without compromise. From leather palms to fluid kaftans, abayas, and raw HD lace.
        </h2>
        <p class="text-stone/75 text-sm sm:text-base leading-relaxed font-light">
          Every department in our showroom follows strict material standards—heavyweight cotton track sets, handcrafted leather palms, clean Jordans, breathable kaftans and abayas, structured caps and hats, cuticle-aligned HD lace units, carry bags, and eyewear.
        </p>

        <div class="grid grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-stone/15">
          <div>
            <p class="font-mono text-xs text-accent">01 / QUALITY GUARANTEE</p>
            <p class="text-xs text-stone/60 mt-1">Inspected in-store before local pickup or dispatch.</p>
          </div>
          <div>
            <p class="font-mono text-xs text-canvas">02 / MAKURDI & NATIONWIDE</p>
            <p class="text-xs text-stone/60 mt-1">Same-day dispatch in Makurdi and fast delivery across Nigeria.</p>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- 6. MINIMALIST FOOTER & NEWSLETTER -->
  <footer class="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 pt-6 pb-10 border-t border-stone">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">

      <div class="md:col-span-5 space-y-4">
        <div class="flex items-center gap-2.5">
          <img src="JAYELLE.JPEG" alt="JAYELLE COLLECTIONS Logo" class="w-7 h-7 object-contain squircle-xs shrink-0" />
          <p class="font-serif text-lg sm:text-xl tracking-[0.14em] uppercase">JAYELLE COLLECTIONS</p>
        </div>
        <p class="text-xs text-muted max-w-sm leading-relaxed">
          Receive private access to new arrivals, sneaker drops, up & down track sets, and seasonal lookbooks in Makurdi.
        </p>
        <form onsubmit="handleNewsletter(event)" class="flex max-w-sm border border-obsidian squircle-md overflow-hidden">
          <input type="email" required placeholder="Enter your email" class="w-full px-4 py-3 text-xs bg-transparent focus:outline-none" />
          <button type="submit" class="bg-obsidian text-canvas px-5 py-3 text-xs font-mono uppercase tracking-wider hover:bg-accent hover:text-obsidian transition-colors">
            Join
          </button>
        </form>
        <p id="newsletter-msg" class="text-[11px] font-mono text-accentHover hidden">Confirmed. Welcome to the JAYELLE list.</p>
      </div>

      <div class="md:col-span-2 space-y-3 text-xs">
        <p class="font-mono uppercase tracking-widest text-muted">Departments</p>
        <ul class="space-y-2">
          <li><a href="#sec-silhouettes" class="hover:underline">Silhouettes & Footwear</a></li>
          <li><a href="#sec-sets" class="hover:underline">Sets & One-Pieces</a></li>
          <li><a href="#sec-headwear" class="hover:underline">Headwear & Hair</a></li>
          <li><a href="#sec-bags" class="hover:underline">Bags & Accessories</a></li>
        </ul>
      </div>

      <div class="md:col-span-2 space-y-3 text-xs">
        <p class="font-mono uppercase tracking-widest text-muted">Client Care</p>
        <ul class="space-y-2">
          <li><a href="#" class="hover:underline">Size & Length Guide</a></li>
          <li><a href="#" class="hover:underline">Makurdi & Nationwide Delivery</a></li>
          <li><a href="#" class="hover:underline">Returns & Exchanges</a></li>
          <li><a href="#" class="hover:underline">Lace, Leather & Fabric Care</a></li>
        </ul>
      </div>

      <div class="md:col-span-3 space-y-3 text-xs">
        <p class="font-mono uppercase tracking-widest text-muted">Flagship Store</p>
        <p class="text-muted leading-relaxed">
          JAYELLE COLLECTIONS Showroom<br />
          Makurdi, Benue State<br />
          Mon – Sat: 09:00 — 19:00 WAT
        </p>
      </div>
    </div>

    <div class="pt-6 border-t border-stone flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-muted">
      <p>© 2026 JAYELLE COLLECTIONS. ALL RIGHTS RESERVED.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-obsidian">PRIVACY</a>
        <a href="#" class="hover:text-obsidian">TERMS</a>
        <a href="#" class="hover:text-obsidian">INSTAGRAM</a>
      </div>
    </div>
  </footer>

  <!-- 7. SLIDE-OVER SHOPPING BAG DRAWER (Viewport-Safe Width on Narrow Screens) -->
  <div id="cart-overlay" onclick="toggleCart()" class="fixed inset-0 bg-obsidian/40 backdrop-blur-xs z-50 hidden transition-opacity"></div>

  <aside id="cart-drawer" class="fixed top-2 right-2 sm:top-3 sm:right-3 h-[calc(100dvh-16px)] sm:h-[calc(100dvh-24px)] w-[calc(100vw-16px)] sm:w-full max-w-md bg-canvas z-50 transform translate-x-[calc(100%+24px)] transition-transform duration-300 ease-out flex flex-col border border-stone squircle-md sm:squircle-lg overflow-hidden shadow-2xl">
    <div class="p-4 sm:p-6 border-b border-stone flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="font-mono text-xs uppercase tracking-widest">Your Bag</span>
        <span id="drawer-count" class="font-mono text-xs text-muted">(0)</span>
      </div>
      <button onclick="toggleCart()" class="p-1.5 squircle-sm hover:bg-stone/50 hover:text-accentHover transition-colors" aria-label="Close Bag">
        <i data-lucide="x" class="w-5 h-5 stroke-[1.5]"></i>
      </button>
    </div>

    <div class="px-4 sm:px-6 py-3 bg-stone/40 border-b border-stone">
      <p id="shipping-text" class="text-[11px] sm:text-xs font-mono text-center mb-2">Add ₦100,000 more for complimentary delivery</p>
      <div class="w-full h-1.5 bg-stone squircle-sm overflow-hidden">
        <div id="shipping-bar" class="h-full bg-accent transition-all duration-300" style="width: 0%"></div>
      </div>
    </div>

    <div id="cart-items" class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div class="h-full flex flex-col items-center justify-center text-center text-muted space-y-3">
        <i data-lucide="shopping-bag" class="w-8 h-8 stroke-[1.2]"></i>
        <p class="text-sm">Your archive bag is currently empty.</p>
        <button onclick="toggleCart()" class="text-xs font-mono uppercase underline text-obsidian">Continue Exploring</button>
      </div>
    </div>

    <div class="p-4 sm:p-6 border-t border-stone bg-canvas space-y-3 sm:space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-muted">Subtotal</span>
        <span id="cart-subtotal" class="font-mono font-medium">₦0</span>
      </div>
      <p class="text-[11px] text-muted">Delivery fees (if applicable) confirmed via WhatsApp.</p>
      <button onclick="checkoutViaWhatsApp()" class="w-full bg-obsidian text-canvas py-3.5 sm:py-4 squircle-md text-xs uppercase tracking-[0.18em] font-medium hover:bg-accent hover:text-obsidian transition-colors flex items-center justify-center gap-2">
        Order via WhatsApp
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>
    </div>
  </aside>

  <!-- 8. RESPONSIVE QUICK VIEW & SPECIFICATION MODAL (Does Not Fill Mobile Screen) -->
  <div id="quickview-modal" onclick="handleModalBackdropClick(event)" class="fixed inset-0 bg-obsidian/55 backdrop-blur-xs z-50 hidden items-center justify-center p-3 sm:p-5">
    <div class="bg-canvas w-full max-w-sm sm:max-w-lg md:max-w-3xl max-h-[85dvh] md:max-h-[88dvh] border border-stone squircle-md sm:squircle-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden relative shadow-2xl">
      <button onclick="closeQuickView()" class="absolute top-3 right-3 z-20 bg-canvas/95 border border-stone p-1.5 sm:p-2 squircle-sm hover:bg-obsidian hover:text-canvas transition-colors" aria-label="Close Modal">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <!-- Compact Image Frame on Mobile so Modal Stays Compact & Scrollable -->
      <div class="aspect-[16/9] sm:aspect-[16/10] md:aspect-auto md:h-full bg-stone shrink-0 overflow-hidden">
        <img id="qv-img" src="" alt="" class="w-full h-full object-cover object-top" />
      </div>

      <!-- Scrollable Details & Actions Column -->
      <div class="p-4 sm:p-6 md:p-8 flex flex-col justify-between gap-4 overflow-y-auto">
        <div class="space-y-1.5 sm:space-y-2.5 pr-6 md:pr-0">
          <span id="qv-category" class="block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-muted">CATEGORY</span>
          <h3 id="qv-title" class="font-serif text-xl sm:text-2xl md:text-3xl leading-snug">Item Title</h3>
          <p id="qv-price" class="font-mono text-sm sm:text-base font-medium">₦0</p>
          <p id="qv-desc" class="text-xs text-muted leading-relaxed pt-1"></p>
        </div>

        <div class="space-y-3 pt-1">
          <div class="flex items-center justify-between text-[11px] sm:text-xs">
            <span id="qv-size-label" class="font-mono uppercase">Select Option</span>
            <span class="text-muted underline cursor-pointer">Fit & Spec Guide</span>
          </div>
          <div class="grid grid-cols-4 gap-1.5 sm:gap-2" id="qv-sizes"></div>
          <button id="qv-add-btn" class="w-full bg-obsidian text-canvas py-3 sm:py-3.5 squircle-md text-xs uppercase tracking-[0.18em] font-medium hover:bg-accent hover:text-obsidian transition-colors">
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  </div>
`;

export default function Page() {
  return <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />;
}
