// Replace with JAYELLE COLLECTIONS' official WhatsApp number (international format without '+')
    const STORE_WHATSAPP_NUMBER = "2348035111804";

    function formatNaira(amount) {
      return `₦${Number(amount).toLocaleString('en-NG')}`;
    }

    function getIconMarkup(iconName, extraClass = '') {
      return `<i data-lucide="${iconName}" class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${extraClass}"></i>`;
    }

    const DEPARTMENTS = [
      {
        id: 'silhouettes',
        title: 'Core Silhouettes',
        navSummary: 'Outerwear & knitwear',
        subtitle: 'Architectural outerwear, heavy knitwear & structured layers',
        icon: 'layers',
        sizes: ['S', 'M', 'L', 'XL'],
        sizePrompt: 'Quick Add Size',
        categories: [
          { id: 'all', label: 'All Pieces', icon: 'layout-grid' },
          { id: 'outerwear', label: 'Outerwear', icon: 'shield' },
          { id: 'knitwear', label: 'Knitwear', icon: 'sparkles' }
        ],
        items: [
          {
            id: 1,
            name: "Structured Virgin Wool Trench",
            subCategory: "outerwear",
            price: 65000,
            badge: "3 LEFT IN ARCHIVE",
            spec: "100% Italian Virgin Wool",
            image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
            desc: "Double-faced 520GSM virgin wool overcoat featuring storm welt pockets, horn buttons, and a relaxed architectural drape."
          },
          {
            id: 2,
            name: "460GSM Loopback Box Hoodie",
            subCategory: "knitwear",
            price: 25000,
            badge: "BESTSELLER",
            spec: "Organic Japanese Cotton",
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
            desc: "Knitted on vintage loopwheel machines in Wakayama. Double-lined hood without drawstrings for a clean neckline."
          },
          {
            id: 3,
            name: "Cropped Technical Shell Jacket",
            subCategory: "outerwear",
            price: 45000,
            badge: "NEW DROP",
            spec: "3-Layer Matte Nylon",
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
            desc: "Water-repellent Japanese technical membrane with sealed seams, articulated sleeves, and two-way YKK Excella zip."
          },
          {
            id: 4,
            name: "Ribbed Merino Fisherman Knit",
            subCategory: "knitwear",
            price: 28000,
            badge: null,
            spec: "100% Extra-Fine Merino",
            image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
            desc: "Heavy 5-gauge half-cardigan stitch offering natural thermoregulation and structured shoulder saddle seams."
          }
        ]
      },
      {
        id: 'footwear',
        title: 'Footwear',
        navSummary: 'Jordans, palms, loafers & boots',
        subtitle: 'Jordans, handcrafted leather palms, loafers & boots',
        icon: 'footprints',
        sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 44'],
        sizePrompt: 'Quick Add EU Size',
        categories: [
          { id: 'all', label: 'All Footwear', icon: 'footprints' },
          { id: 'jordans', label: 'Jordans', icon: 'footprints' },
          { id: 'palms', label: 'Palms', icon: 'sun' },
          { id: 'loafers', label: 'Loafers', icon: 'award' },
          { id: 'boots', label: 'Boots', icon: 'compass' }
        ],
        items: [
          {
            id: 101,
            name: "Air Jordan 1 Retro High OG 'Neutral'",
            subCategory: "jordans",
            price: 68000,
            badge: "VERIFIED DEADSTOCK",
            spec: "Full-Grain Tumbled Leather",
            image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
            desc: "Authenticated deadstock high-top silhouette featuring full-grain leather overlays, Air-Sole cushioning, and archival wings insignia."
          },
          {
            id: 102,
            name: "Artisanal Cross-Strap Calfskin Palms",
            subCategory: "palms",
            price: 18000,
            badge: "HANDCRAFTED",
            spec: "Vegetable-Tanned Calfskin",
            image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85",
            desc: "Hand-lasted full-grain leather palms built on a memory-cork footbed with a non-slip sole for effortless daily wear."
          },
          {
            id: 103,
            name: "Air Jordan 4 Retro 'Monochrome'",
            subCategory: "jordans",
            price: 75000,
            badge: "2 PAIRS LEFT",
            spec: "Nubuck & Mesh Cage",
            image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85",
            desc: "Iconic mid-top court architecture with molded support wings, visible heel Air unit, and tonal suede mudguard."
          },
          {
            id: 104,
            name: "Woven Nappa Slip-On Palms",
            subCategory: "palms",
            price: 22000,
            badge: "RESORT EDIT",
            spec: "Intrecciato Lambskin",
            image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",
            desc: "Intricately hand-woven leather palms with padded suede footbed and stacked leather sole."
          },
          {
            id: 105,
            name: "Chunky Penny Lug-Sole Loafer",
            subCategory: "loafers",
            price: 38000,
            badge: null,
            spec: "Polished Box Calf",
            image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
            desc: "Goodyear-welted slip-on loafer pairing classic hand-stitched apron detailing with a weather-ready commando sole."
          },
          {
            id: 106,
            name: "Side-Zip Architectural Chelsea Boot",
            subCategory: "boots",
            price: 52000,
            badge: "NEW DROP",
            spec: "Matte Italian Calfskin",
            image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=85",
            desc: "Sleek almond-toe ankle boot with concealed Riri side zipper and stacked leather midsole."
          }
        ]
      },
      {
        id: 'sets',
        title: 'Sets & Pieces',
        navSummary: 'Up & down joggers, kaftans',
        subtitle: 'Up & down jogger sets, flowing kaftans & tailored matching pieces',
        icon: 'repeat',
        sizes: ['S', 'M', 'L', 'XL'],
        sizePrompt: 'Quick Add Set Size',
        categories: [
          { id: 'all', label: 'All Sets', icon: 'repeat' },
          { id: 'joggers', label: 'Up & Down Joggers', icon: 'repeat' },
          { id: 'kaftans', label: 'Kaftans', icon: 'sparkles' },
          { id: 'tailored', label: 'Tailored Sets', icon: 'columns-2' }
        ],
        items: [
          {
            id: 501,
            name: "480GSM Up & Down Loopback Jogger Set",
            subCategory: "joggers",
            price: 48000,
            badge: "BESTSELLER",
            spec: "Matching Hoodie + Cuffed Jogger",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
            desc: "Coordinated two-piece up-and-down jogger set in heavyweight organic cotton with articulated knees and tonal drawcords."
          },
          {
            id: 502,
            name: "Embroidered Linen-Cotton Kaftan Set",
            subCategory: "kaftans",
            price: 42000,
            badge: "ARTISAN EDIT",
            spec: "Breathable Slub Linen",
            image: "http://femi9eg.com/cdn/shop/files/FR26-00000050_1_469c34d8-23ee-4550-a29f-da5d13de4e27.jpg?v=1769699422",
            desc: "Relaxed kaftan tunic featuring subtle tonal placket embroidery, deep side splits, and fluid drape for warm climates or lounge wear."
          },
          {
            id: 503,
            name: "Zip-Through Track Up & Down Set",
            subCategory: "joggers",
            price: 52000,
            badge: "NEW DROP",
            spec: "Matte Tricot & Cotton",
            image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85",
            desc: "Structured full-zip jacket and matching tapered jogger trousers with concealed zip welt pockets."
          },
          {
            id: 504,
            name: "Monolith Tailored Two-Piece Set",
            subCategory: "tailored",
            price: 60000,
            badge: "LIMITED SET",
            spec: "Japanese Twill Blend",
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85",
            desc: "Relaxed overshirt paired with matching wide-leg tailored trousers in matte charcoal twill."
          }
        ]
      },
      {
        id: 'onepieces',
        title: 'One-Pieces',
        navSummary: 'Abayas, jalabiyas & jumpsuits',
        subtitle: 'Architectural abayas, flowing jalabiyas & single-piece silhouettes',
        icon: 'shirt',
        sizes: ['52', '54', '56', '58'],
        sizePrompt: 'Quick Add Length (in)',
        categories: [
          { id: 'all', label: 'All One-Pieces', icon: 'shirt' },
          { id: 'abayas', label: 'Abayas', icon: 'shirt' },
          { id: 'jalabiyas', label: 'Jalabiyas', icon: 'sparkles' },
          { id: 'dresses', label: 'Column & Jumpsuits', icon: 'columns-2' }
        ],
        items: [
          {
            id: 601,
            name: "Crepe Butterfly-Sleeve Open Abaya",
            subCategory: "abayas",
            price: 35000,
            badge: "SIGNATURE",
            spec: "Matte Korean Nida Crepe",
            image: "https://aabcollection.com/cdn/shop/files/Editorial_2022_02_27_0399R.jpg?v=1751543417",
            desc: "Fluid full-length abaya with wide sculptural sleeves, French seam finishing, and a matching chiffon wrap."
          },
          {
            id: 602,
            name: "Hand-Beaded Ivory & Gold Jalabiya",
            subCategory: "jalabiyas",
            price: 55000,
            badge: "LIMITED RUN",
            spec: "Soft Viscose & Silk Blend",
            image: "https://img.kwcdn.com/product/fancy/5df5de83-52c2-42ae-b5eb-2183fdb33a41.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",
            desc: "Full-length flowing jalabiya accented with intricate neckline embroidery and lightweight breathable movement."
          },
          {
            id: 603,
            name: "Pleated Closed Front Modest Abaya",
            subCategory: "abayas",
            price: 22000,
            badge: "NEW DROP",
            spec: "Breathable Zoom Crepe",
            image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85",
            desc: "Clean closed-front silhouette with concealed cuff buttons and structured vertical pleats."
          },
          {
            id: 604,
            name: "Belted Minimalist Column Jumpsuit",
            subCategory: "dresses",
            price: 30000,
            badge: null,
            spec: "Heavy Matte Twill",
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
            desc: "Single-piece architectural jumpsuit with wide straight legs and detachable self-fabric waist belt."
          }
        ]
      },
      {
        id: 'headwear',
        title: 'Headwear',
        navSummary: 'Caps, hats & beanies',
        subtitle: '6-panel caps, structured hats, bucket silhouettes & ribbed beanies',
        icon: 'crown',
        sizes: ['OS', 'S/M', 'M/L', 'ADJ'],
        sizePrompt: 'Quick Add Fit',
        categories: [
          { id: 'all', label: 'All Headwear', icon: 'crown' },
          { id: 'caps', label: 'Caps', icon: 'crown' },
          { id: 'hats', label: 'Hats & Buckets', icon: 'sun' },
          { id: 'beanies', label: 'Beanies', icon: 'shield' }
        ],
        items: [
          {
            id: 701,
            name: "Washed Canvas 6-Panel Atelier Cap",
            subCategory: "caps",
            price: 10000,
            badge: "BESTSELLER",
            spec: "12oz Brushed Cotton Canvas",
            image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85",
            desc: "Unstructured low-profile cap with tonal embroidered crest, pre-curved brim, and brushed brass strap closure."
          },
          {
            id: 702,
            name: "Wide-Brim Wool Felt Fedora Hat",
            subCategory: "hats",
            price: 22000,
            badge: "ATELIER RUN",
            spec: "100% Australian Wool Felt",
            image: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=900&q=85",
            desc: "Stiffened architectural hat featuring a pinched crown, grosgrain ribbon band, and sweat-wicking cotton band."
          },
          {
            id: 703,
            name: "Quilted Ripstop Bucket Hat",
            subCategory: "hats",
            price: 12000,
            badge: "NEW DROP",
            spec: "Water-Resistant Nylon",
            image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=85",
            desc: "Packable wide-stitched bucket hat with soft internal crown lining and clean tonal top-stitching."
          },
          {
            id: 704,
            name: "Cuffed Merino Watch Beanie",
            subCategory: "beanies",
            price: 8500,
            badge: null,
            spec: "100% Extra-Fine Merino",
            image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=85",
            desc: "Dense 2x2 rib-knit beanie with a double-turned cuff and itch-free thermal wool yarn."
          }
        ]
      },
      {
        id: 'hair',
        title: 'Wigs & Hair',
        navSummary: 'HD lace frontals & raw units',
        subtitle: 'Single-donor HD lace frontals, bone straight, deep wave & closure units',
        icon: 'sparkles',
        sizes: ['18"', '20"', '22"', '26"'],
        sizePrompt: 'Quick Add Length',
        categories: [
          { id: 'all', label: 'All Hair Units', icon: 'sparkles' },
          { id: 'frontals', label: 'HD Lace Frontals', icon: 'crown' },
          { id: 'straight', label: 'Bone Straight', icon: 'minus' },
          { id: 'curly', label: 'Deep Wave & Curls', icon: 'waves' },
          { id: 'closures', label: '5x5 Closures', icon: 'shield-check' }
        ],
        items: [
          {
            id: 201,
            name: "13x6 Transparent HD Lace Frontal Unit",
            subCategory: "frontals",
            price: 185000,
            badge: "RAW SINGLE DONOR",
            spec: "200% Density • 0.12mm HD Lace",
            image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=85",
            desc: "Undetectable Swiss HD lace frontal pre-plucked with natural baby hairs and bleached knots for a seamless scalp melt."
          },
          {
            id: 202,
            name: "Silky Vietnamese Bone Straight Unit",
            subCategory: "straight",
            price: 165000,
            badge: "BESTSELLER",
            spec: "100% Double-Drawn Raw Hair",
            image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85",
            desc: "Ultra-sleek, tangle-free double-drawn strands with full blunt ends and natural luster that holds flat-iron precision."
          },
          {
            id: 203,
            name: "Burmese Deep Wave Frontal Wig",
            subCategory: "curly",
            price: 145000,
            badge: "3 UNITS LEFT",
            spec: "180% Density • Virgin Cuticle",
            image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=85",
            desc: "Lush, defined S-pattern waves with springy volume and minimal shedding; wears effortlessly wet or brushed out."
          },
          {
            id: 204,
            name: "Glueless 5x5 HD Closure Bob Unit",
            subCategory: "closures",
            price: 85000,
            badge: "READY TO WEAR",
            spec: "Pre-Cut Lace • Elastic Band",
            image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85",
            desc: "Zero-glue architectural blunt cut engineered with an internal adjustable security band for 30-second installation."
          }
        ]
      },
      {
        id: 'shirts',
        title: 'Shirts & Tops',
        navSummary: 'Poplin, tees, Cuban & polos',
        subtitle: 'Crisp Italian poplin dress shirts, 310GSM tees, Cuban collars & knit polos',
        icon: 'shirt',
        sizes: ['S', 'M', 'L', 'XL'],
        sizePrompt: 'Quick Add Size',
        categories: [
          { id: 'all', label: 'All Tops', icon: 'shirt' },
          { id: 'oxford', label: 'Oxford & Poplin', icon: 'briefcase' },
          { id: 'tees', label: 'Heavyweight Tees', icon: 'square' },
          { id: 'cuban', label: 'Cuban & Resort', icon: 'sun' },
          { id: 'polos', label: 'Knit Polos', icon: 'gem' }
        ],
        items: [
          {
            id: 301,
            name: "Boxy Thomas Mason Poplin Shirt",
            subCategory: "oxford",
            price: 22000,
            badge: "TAILORED FIT",
            spec: "2-Ply Egyptian Cotton",
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
            desc: "Crisp architectural button-down with mother-of-pearl buttons, dropped shoulders, and single-needle French side seams."
          },
          {
            id: 302,
            name: "310GSM Combed Jersey Atelier Tee",
            subCategory: "tees",
            price: 12000,
            badge: "ESSENTIAL",
            spec: "100% Organic Ring-Spun",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
            desc: "High-ribbed mock-neck collar with structured drape that holds its boxy silhouette wash after wash."
          },
          {
            id: 303,
            name: "Textured Silk-Linen Cuban Collar Shirt",
            subCategory: "cuban",
            price: 20000,
            badge: "NEW DROP",
            spec: "65% Belgian Linen / 35% Silk",
            image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
            desc: "Breathable open-collar camp shirt finished with corozo buttons and relaxed short sleeves."
          },
          {
            id: 304,
            name: "Fine-Gauge Open-Placket Knit Polo",
            subCategory: "polos",
            price: 18000,
            badge: null,
            spec: "14-Gauge Mercerized Cotton",
            image: "https://images.unsplash.com/photo-1626497764746-6dc36546b388?auto=format&fit=crop&w=900&q=85",
            desc: "Buttonless Johnny-collar knit polo with ribbed hem and cuffs for clean layering under tailored outerwear."
          }
        ]
      },
      {
        id: 'trousers',
        title: 'Trousers & Bottoms',
        navSummary: 'Pleated, selvedge, cargos & linen',
        subtitle: 'Double-pleated gabardine, 14oz Okayama selvedge, cargos & linen',
        icon: 'columns-2',
        sizes: ['30', '32', '34', '36'],
        sizePrompt: 'Quick Add Waist',
        categories: [
          { id: 'all', label: 'All Trousers', icon: 'columns-2' },
          { id: 'pleated', label: 'Pleated Tailored', icon: 'sliders-horizontal' },
          { id: 'denim', label: 'Selvedge Denim', icon: 'shield' },
          { id: 'cargo', label: 'Utility Cargo', icon: 'package' },
          { id: 'linen', label: 'Relaxed Linen', icon: 'wind' }
        ],
        items: [
          {
            id: 401,
            name: "Pleated Wide-Leg Gabardine Trouser",
            subCategory: "pleated",
            price: 24000,
            badge: "BESTSELLER",
            spec: "Japanese Cotton Gabardine",
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
            desc: "High-waisted double-pleated silhouette with a full-length break and internal corozo nut button tab."
          },
          {
            id: 402,
            name: "Drawstring Raw Selvedge Cargo",
            subCategory: "cargo",
            price: 26000,
            badge: "LOW STOCK",
            spec: "14oz Okayama Selvedge",
            image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85",
            desc: "Tapered utility silhouette crafted from unwashed 14oz rope-dyed selvedge denim with gusseted bellow pockets."
          },
          {
            id: 403,
            name: "Straight-Cut 15oz Red-Line Selvedge",
            subCategory: "denim",
            price: 25000,
            badge: "ARCHIVE DENIM",
            spec: "Kuroki Mills Indigo",
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
            desc: "Shuttle-loom woven rigid denim featuring custom copper rivets, chain-stitched hems, and hidden selvedge coin pocket."
          },
          {
            id: 404,
            name: "Drawstring Heavy Belgian Linen Pant",
            subCategory: "linen",
            price: 20000,
            badge: null,
            spec: "280GSM Enzyme-Washed Linen",
            image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",
            desc: "Fluid straight-leg trouser with concealed interior drawstring waist and crisp pressed front creases."
          }
        ]
      },
      {
        id: 'bags',
        title: 'Bags & Carry',
        navSummary: 'Totes, crossbodies & duffels',
        subtitle: 'Structured leather totes, architectural crossbodies & weekender duffels',
        icon: 'briefcase',
        sizes: ['STD', 'LG', 'CABIN', 'OS'],
        sizePrompt: 'Quick Add Edition',
        categories: [
          { id: 'all', label: 'All Carry', icon: 'briefcase' },
          { id: 'totes', label: 'Totes', icon: 'shopping-bag' },
          { id: 'crossbodies', label: 'Crossbodies', icon: 'navigation' },
          { id: 'duffels', label: 'Duffels', icon: 'luggage' }
        ],
        items: [
          {
            id: 801,
            name: "Monolith Full-Grain Leather Tote",
            subCategory: "totes",
            price: 45000,
            badge: "BESTSELLER",
            spec: "Vegetable-Tanned Calfskin",
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
            desc: "Structured everyday tote with padded 16-inch laptop sleeve, interior zip pocket, and reinforced rolled handles."
          },
          {
            id: 802,
            name: "Architectural Sling Crossbody",
            subCategory: "crossbodies",
            price: 32000,
            badge: "NEW DROP",
            spec: "Matte Grain Leather",
            image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
            desc: "Compact contoured crossbody bag with quick-release hardware and weather-sealed main compartment."
          },
          {
            id: 803,
            name: "Weekender Cabin Duffel 01",
            subCategory: "duffels",
            price: 58000,
            badge: "TRAVEL EDIT",
            spec: "1000D Ballistic & Leather",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
            desc: "Carry-on compliant duffel with separate footwear compartment, detachable shoulder strap, and solid brass zippers."
          },
          {
            id: 804,
            name: "Minimalist Zip Folio & Clutch",
            subCategory: "totes",
            price: 30000,
            badge: null,
            spec: "Smooth Box Calfskin",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
            desc: "Slim evening and studio clutch featuring wrist loop, suede lining, and card organization slots."
          }
        ]
      },
      {
        id: 'accessories',
        title: 'Eyewear & Accessories',
        navSummary: 'Frames, watches & jewelry',
        subtitle: 'Sculptural acetate eyewear, minimalist timepieces & hardware jewelry',
        icon: 'glasses',
        sizes: ['OS', '18CM', '20CM', '22CM'],
        sizePrompt: 'Quick Add Spec',
        categories: [
          { id: 'all', label: 'All Accessories', icon: 'sparkles' },
          { id: 'eyewear', label: 'Eyewear', icon: 'glasses' },
          { id: 'watches', label: 'Timepieces', icon: 'watch' },
          { id: 'jewelry', label: 'Jewelry & Belts', icon: 'gem' }
        ],
        items: [
          {
            id: 901,
            name: "Obsidian Acetate Sculpted Sunglasses",
            subCategory: "eyewear",
            price: 18000,
            badge: "POLARIZED UV400",
            spec: "8mm Mazzucchelli Acetate",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
            desc: "Bold architectural frame with five-barrel titanium hinges, anti-reflective smoke lenses, and hard leather case."
          },
          {
            id: 902,
            name: "Chrono Noir Minimalist Timepiece",
            subCategory: "watches",
            price: 38000,
            badge: "LIMITED EDITION",
            spec: "316L Steel & Sapphire Glass",
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
            desc: "Ultra-thin 7.5mm case in brushed obsidian steel with subtle amber index markers and Italian leather strap."
          },
          {
            id: 903,
            name: "Sculpted Open Cuff & Signet Set",
            subCategory: "jewelry",
            price: 15000,
            badge: "BESTSELLER",
            spec: "18K Gold Vermeil on Silver",
            image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
            desc: "Architectural cuff and matching signet ring finished in warm amber-gold vermeil for everyday wear."
          },
          {
            id: 904,
            name: "Pin-Buckle Bridle Leather Belt",
            subCategory: "jewelry",
            price: 14000,
            badge: null,
            spec: "35mm English Bridle",
            image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=85",
            desc: "Hand-burnished 35mm waist belt paired with a solid cast buckle in matte gunmetal and amber finish."
          }
        ]
      }
    ];

    let cart = [];
    let selectedQvSize = '';
    const activeFilters = {};
    DEPARTMENTS.forEach(d => { activeFilters[d.id] = 'all'; });

    const ALL_PRODUCTS = DEPARTMENTS.flatMap(dept =>
      dept.items.map(item => ({
        ...item,
        deptId: dept.id,
        deptTitle: dept.title,
        sizes: dept.sizes,
        sizePrompt: dept.sizePrompt
      }))
    );

    function syncBodyScrollLock() {
      const modalOpen = !document.getElementById('quickview-modal').classList.contains('hidden');
      const cartOpen = !document.getElementById('cart-drawer').classList.contains('translate-x-[calc(100%+24px)]');
      document.body.classList.toggle('overflow-hidden', modalOpen || cartOpen);
    }

    function renderDropdownLinks() {
      const desktopGrid = document.getElementById('apparels-dropdown-grid');
      const mobileList = document.getElementById('mobile-apparels-list');

      desktopGrid.innerHTML = DEPARTMENTS.map(dept => `
        <a
          href="#sec-${dept.id}"
          class="dropdown-link group flex items-center justify-between px-3 py-2.5 squircle-sm hover:bg-canvas/10 transition-colors"
        >
          <div class="flex items-center gap-2.5">
            <span class="text-accent">${getIconMarkup(dept.icon)}</span>
            <div>
              <p class="text-xs font-medium text-canvas group-hover:text-accent transition-colors">${dept.title}</p>
              <p class="text-[11px] text-canvas/60 font-sans normal-case tracking-normal">${dept.navSummary}</p>
            </div>
          </div>
          <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-canvas/40 group-hover:text-accent transition-colors"></i>
        </a>
      `).join('');

      mobileList.innerHTML = DEPARTMENTS.map(dept => `
        <a
          href="#sec-${dept.id}"
          onclick="toggleMobileNav()"
          class="mobile-link flex items-center gap-2 text-xs text-obsidian hover:text-accentHover py-1.5"
        >
          <span class="text-accentHover">${getIconMarkup(dept.icon)}</span>
          <span>${dept.title}</span>
        </a>
      `).join('');
    }

    function renderDepartments(searchQuery = '') {
      const container = document.getElementById('departments-container');
      const q = searchQuery.toLowerCase().trim();

      // Preserve each rail's and filter row's horizontal scroll position across re-renders
      const railScroll = {};
      const catsScroll = {};
      DEPARTMENTS.forEach(dept => {
        const rail = document.getElementById(`rail-${dept.id}`);
        if (rail) railScroll[dept.id] = rail.scrollLeft;
        const cats = document.getElementById(`cats-${dept.id}`);
        if (cats) catsScroll[dept.id] = cats.scrollLeft;
      });

      container.innerHTML = DEPARTMENTS.map(dept => {
        const activeCat = activeFilters[dept.id];
        const filteredItems = dept.items.filter(item => {
          const matchesCat = activeCat === 'all' || item.subCategory === activeCat;
          const matchesSearch = !q ||
            item.name.toLowerCase().includes(q) ||
            item.spec.toLowerCase().includes(q) ||
            item.subCategory.toLowerCase().includes(q) ||
            dept.title.toLowerCase().includes(q);
          return matchesCat && matchesSearch;
        });

        return `
          <section id="sec-${dept.id}" class="scroll-mt-20 pt-4 sm:pt-5 md:pt-7 border-t border-stone">
            <!-- Department Header (Icon Left of Name) & Sub-Category Pills -->
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-3.5 mb-3 md:mb-5">
              <div>
                <div class="flex items-center gap-2 sm:gap-2.5">
                  <span class="text-accentHover">${getIconMarkup(dept.icon)}</span>
                  <h2 class="font-serif text-lg sm:text-2xl md:text-4xl leading-tight">${dept.title}</h2>
                </div>
                <p class="text-[11px] sm:text-xs text-muted mt-0.5">${dept.subtitle}</p>
              </div>

              <!-- Sub-Category Menu Headers + Horizontal Scroll Arrows -->
              <div class="flex flex-wrap items-center justify-between lg:justify-end gap-2 sm:gap-2.5">
                <div id="cats-${dept.id}" class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
                  ${dept.categories.map(cat => {
                    const isActive = activeCat === cat.id;
                    return `
                      <button
                        onclick="setDeptFilter('${dept.id}', '${cat.id}')"
                        class="shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 squircle-sm text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest border transition-all ${
                          isActive
                            ? 'border-obsidian bg-obsidian text-canvas font-medium'
                            : 'border-stone bg-canvas hover:border-obsidian text-obsidian'
                        }">
                        ${getIconMarkup(cat.icon, isActive ? 'text-accent' : 'text-muted')}
                        <span>${cat.label}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <!-- Horizontal Rail Controls -->
                <div class="hidden sm:flex items-center gap-1.5 pl-1">
                  <button onclick="scrollRail('${dept.id}', -1)" class="p-2 squircle-sm border border-stone hover:border-obsidian hover:bg-obsidian hover:text-canvas transition-colors" aria-label="Scroll Left">
                    <i data-lucide="chevron-left" class="w-4 h-4"></i>
                  </button>
                  <button onclick="scrollRail('${dept.id}', 1)" class="p-2 squircle-sm border border-stone hover:border-obsidian hover:bg-obsidian hover:text-canvas transition-colors" aria-label="Scroll Right">
                    <i data-lucide="chevron-right" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Horizontal Scroll Row with Dynamically Scaled Narrow-Screen Cards -->
            ${filteredItems.length === 0 ? `
              <div class="p-8 border border-stone squircle-md text-center text-xs font-mono text-muted">
                No pieces match your current filter in ${dept.title}.
              </div>
            ` : `
              <div id="rail-${dept.id}" class="flex flex-nowrap gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
                ${filteredItems.map(item => `
                  <article class="product-card card-rail-item group shrink-0 snap-start flex flex-col">
                    <div class="relative aspect-[3/4] overflow-hidden bg-stone mb-2.5 squircle-md border border-stone">
                      <img
                        src="${item.image}"
                        alt="${item.name}"
                        onclick="openQuickView(${item.id})"
                        class="product-img w-full h-full object-cover object-top cursor-pointer transition-transform duration-700 ease-out"
                      />

                      ${item.badge ? `
                        <span class="absolute top-2.5 left-2.5 bg-canvas/95 squircle-xs px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider ${
                          item.badge.includes('LEFT') || item.badge.includes('LOW') || item.badge.includes('RAW') || item.badge.includes('LIMITED')
                            ? 'bg-accent text-obsidian font-medium'
                            : 'text-obsidian'
                        }">
                          ${item.badge}
                        </span>
                      ` : ''}

                      <button onclick="openQuickView(${item.id})" class="absolute top-2.5 right-2.5 bg-canvas/90 p-1.5 sm:p-2 squircle-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-obsidian hover:text-canvas" title="Quick View">
                        <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                      </button>

                      <div class="quick-add-bar absolute bottom-2.5 left-2.5 right-2.5 bg-canvas/95 backdrop-blur-md p-2.5 squircle-md border border-stone opacity-0 translate-y-2 transition-all duration-300">
                        <p class="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-muted mb-1.5 text-center">${dept.sizePrompt}</p>
                        <div class="grid grid-cols-4 gap-1">
                          ${dept.sizes.map(size => `
                            <button
                              onclick="addToCart(${item.id}, '${size}')"
                              class="py-1 squircle-xs text-[10px] sm:text-[11px] font-mono border border-stone hover:border-obsidian hover:bg-obsidian hover:text-canvas transition-colors">
                              ${size}
                            </button>
                          `).join('')}
                        </div>
                      </div>
                    </div>

                    <div class="flex items-start justify-between gap-2 px-0.5">
                      <div class="min-w-0">
                        <h3 onclick="openQuickView(${item.id})" class="text-xs sm:text-sm font-medium truncate hover:text-accentHover cursor-pointer transition-colors">
                          ${item.name}
                        </h3>
                        <p class="text-[11px] sm:text-xs text-muted truncate mt-0.5">${item.spec}</p>
                      </div>
                      <span class="font-mono text-xs sm:text-sm shrink-0">${formatNaira(item.price)}</span>
                    </div>
                  </article>
                `).join('')}
              </div>
            `}
          </section>
        `;
      }).join('');

      DEPARTMENTS.forEach(dept => {
        const rail = document.getElementById(`rail-${dept.id}`);
        if (rail && railScroll[dept.id]) rail.scrollLeft = railScroll[dept.id];
        const cats = document.getElementById(`cats-${dept.id}`);
        if (cats && catsScroll[dept.id]) cats.scrollLeft = catsScroll[dept.id];
      });

      lucide.createIcons();
    }

    function setDeptFilter(deptId, subCategory) {
      activeFilters[deptId] = subCategory;
      const searchVal = document.getElementById('search-input')?.value || '';
      renderDepartments(searchVal);
    }

    function scrollRail(deptId, direction) {
      const rail = document.getElementById(`rail-${deptId}`);
      if (!rail) return;
      rail.scrollBy({ left: direction * 360, behavior: 'smooth' });
    }

    function handleGlobalSearch(query) {
      renderDepartments(query);
    }

    function clearSearch() {
      const input = document.getElementById('search-input');
      input.value = '';
      renderDepartments('');
      toggleSearch();
    }

    function toggleSearch() {
      const drawer = document.getElementById('search-drawer');
      drawer.classList.toggle('hidden');
      if (!drawer.classList.contains('hidden')) {
        document.getElementById('search-input').focus();
      }
    }

    function toggleMobileNav() {
      document.getElementById('mobile-nav').classList.toggle('hidden');
    }

    function addToCart(productId, size) {
      const product = ALL_PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      const existing = cart.find(item => item.id === productId && item.size === size);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, size, qty: 1 });
      }

      updateCartUI();
      openCart();
    }

    function updateQty(index, delta) {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      updateCartUI();
    }

    function updateCartUI() {
      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

      document.getElementById('cart-count').innerText = totalQty;
      document.getElementById('drawer-count').innerText = `(${totalQty})`;
      document.getElementById('cart-subtotal').innerText = formatNaira(subtotal);

      const threshold = 100000;
      const pct = Math.min((subtotal / threshold) * 100, 100);
      document.getElementById('shipping-bar').style.width = `${pct}%`;

      const shippingText = document.getElementById('shipping-text');
      if (subtotal >= threshold) {
        shippingText.innerText = "✓ Complimentary Delivery Unlocked";
        shippingText.classList.add('text-accentHover', 'font-medium');
      } else {
        shippingText.innerText = `Add ${formatNaira(threshold - subtotal)} more for complimentary delivery`;
        shippingText.classList.remove('text-accentHover', 'font-medium');
      }

      const cartContainer = document.getElementById('cart-items');
      if (cart.length === 0) {
        cartContainer.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center text-muted space-y-3">
            <i data-lucide="shopping-bag" class="w-8 h-8 stroke-[1.2]"></i>
            <p class="text-sm">Your archive bag is currently empty.</p>
            <button onclick="toggleCart()" class="text-xs font-mono uppercase underline text-obsidian">Continue Exploring</button>
          </div>
        `;
      } else {
        cartContainer.innerHTML = cart.map((item, idx) => `
          <div class="flex gap-4 pb-6 border-b border-stone">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-28 object-cover object-top bg-stone squircle-sm" />
            <div class="flex-1 flex flex-col justify-between">
              <div>
                <div class="flex justify-between gap-2">
                  <h4 class="text-xs font-medium">${item.name}</h4>
                  <span class="font-mono text-xs">${formatNaira(item.price * item.qty)}</span>
                </div>
                <p class="font-mono text-[11px] text-muted mt-1">OPTION: ${item.size}</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="inline-flex items-center border border-stone squircle-sm overflow-hidden">
                  <button onclick="updateQty(${idx}, -1)" class="px-2.5 py-1 text-xs hover:bg-stone">-</button>
                  <span class="px-2.5 py-1 font-mono text-xs">${item.qty}</span>
                  <button onclick="updateQty(${idx}, 1)" class="px-2.5 py-1 text-xs hover:bg-stone">+</button>
                </div>
                <button onclick="updateQty(${idx}, -${item.qty})" class="text-[11px] font-mono text-muted hover:text-accentHover underline">Remove</button>
              </div>
            </div>
          </div>
        `).join('');
      }
      lucide.createIcons();
    }

    function checkoutViaWhatsApp() {
      if (cart.length === 0) {
        alert('Your bag is currently empty. Add items before checking out.');
        return;
      }

      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const itemLines = cart.map((item, idx) =>
        `${idx + 1}. *${item.name}*\n   • Size/Option: ${item.size}\n   • Qty: ${item.qty} × ${formatNaira(item.price)} = *${formatNaira(item.price * item.qty)}*`
      ).join('\n\n');

      const message = [
        `Hello *JAYELLE COLLECTIONS*, I would like to place an order:`,
        ``,
        itemLines,
        ``,
        `*Order Subtotal:* ${formatNaira(subtotal)}`,
        `*Delivery Eligibility:* ${subtotal >= 100000 ? 'Complimentary Delivery Unlocked' : 'Standard Delivery'}`,
        ``,
        `Please confirm availability and payment/delivery details.`
      ].join('\n');

      const whatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      saveOrder(
        cart.map(({ id, name, size, qty, price }) => ({ id, name, size, qty, price })),
        subtotal
      );
    }

    function saveOrder(items, subtotal) {
      const cfg = window.__APP_CONFIG || {};
      if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return;
      fetch(`${cfg.supabaseUrl}/rest/v1/orders`, {
        method: 'POST',
        headers: {
          apikey: cfg.supabaseAnonKey,
          Authorization: `Bearer ${cfg.supabaseAnonKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ items, subtotal })
      }).then((res) => {
        if (!res.ok) console.error('Order save failed:', res.status);
      }).catch((err) => console.error('Order save failed:', err));
    }

    function openCart() {
      document.getElementById('cart-overlay').classList.remove('hidden');
      document.getElementById('cart-drawer').classList.remove('translate-x-[calc(100%+24px)]');
      syncBodyScrollLock();
    }

    function toggleCart() {
      const drawer = document.getElementById('cart-drawer');
      const overlay = document.getElementById('cart-overlay');
      const isClosed = drawer.classList.contains('translate-x-[calc(100%+24px)]');
      if (isClosed) {
        openCart();
      } else {
        overlay.classList.add('hidden');
        drawer.classList.add('translate-x-[calc(100%+24px)]');
        syncBodyScrollLock();
      }
    }

    function handleModalBackdropClick(event) {
      if (event.target.id === 'quickview-modal') {
        closeQuickView();
      }
    }

    function openQuickView(id) {
      const product = ALL_PRODUCTS.find(p => p.id === id);
      if (!product) return;
      selectedQvSize = product.sizes[1] || product.sizes[0];
      document.getElementById('qv-img').src = product.image;
      document.getElementById('qv-img').alt = product.name;
      document.getElementById('qv-category').innerText = `${product.deptTitle} // ${product.subCategory}`;
      document.getElementById('qv-title').innerText = product.name;
      document.getElementById('qv-price').innerText = formatNaira(product.price);
      document.getElementById('qv-desc').innerText = product.desc;
      document.getElementById('qv-size-label').innerText = product.sizePrompt;

      const sizesContainer = document.getElementById('qv-sizes');
      sizesContainer.innerHTML = product.sizes.map(s => `
        <button onclick="selectQvSize('${s}', this)" class="qv-size-btn py-2 sm:py-2.5 squircle-sm text-[11px] sm:text-xs font-mono border ${s === selectedQvSize ? 'border-obsidian bg-obsidian text-canvas' : 'border-stone hover:border-obsidian'}">
          ${s}
        </button>
      `).join('');

      document.getElementById('qv-add-btn').onclick = () => {
        addToCart(product.id, selectedQvSize);
        closeQuickView();
      };

      const modal = document.getElementById('quickview-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      syncBodyScrollLock();
    }

    function selectQvSize(size, btn) {
      selectedQvSize = size;
      document.querySelectorAll('.qv-size-btn').forEach(b => {
        b.classList.remove('border-obsidian', 'bg-obsidian', 'text-canvas');
        b.classList.add('border-stone');
      });
      btn.classList.add('border-obsidian', 'bg-obsidian', 'text-canvas');
      btn.classList.remove('border-stone');
    }

    function closeQuickView() {
      const modal = document.getElementById('quickview-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      syncBodyScrollLock();
    }

    function handleNewsletter(e) {
      e.preventDefault();
      document.getElementById('newsletter-msg').classList.remove('hidden');
      e.target.reset();
    }

    // Apparels Dropdown & Mobile Accordion Listeners
    const trigger = document.getElementById('apparels-trigger');
    const menu = document.getElementById('apparels-menu');
    const chevron = document.getElementById('apparels-chevron');
    const wrapper = document.getElementById('apparels-dropdown-wrapper');

    const toggleApparels = (forceClose = false) => {
      const isOpen = !menu.classList.contains('hidden');
      const shouldOpen = forceClose ? false : !isOpen;
      menu.classList.toggle('hidden', !shouldOpen);
      chevron.classList.toggle('rotate-180', shouldOpen);
      trigger.setAttribute('aria-expanded', String(shouldOpen));
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleApparels();
    });

    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) toggleApparels(true);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleApparels(true);
        closeQuickView();
        const drawer = document.getElementById('cart-drawer');
        if (!drawer.classList.contains('translate-x-[calc(100%+24px)]')) {
          toggleCart();
        }
      }
    });

    const mobileApparelsToggle = document.getElementById('mobile-apparels-toggle');
    const mobileApparelsList = document.getElementById('mobile-apparels-list');
    const mobileApparelsChevron = document.getElementById('mobile-apparels-chevron');

    mobileApparelsToggle.addEventListener('click', () => {
      mobileApparelsList.classList.toggle('hidden');
      mobileApparelsChevron.classList.toggle('rotate-180');
    });

    // Initialize Dropdown, All 10 Horizontal Departments & Icons
    renderDropdownLinks();
    renderDepartments();
    document.querySelectorAll('.dropdown-link').forEach((link) => {
      link.addEventListener('click', () => toggleApparels(true));
    });
    lucide.createIcons();
