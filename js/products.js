/**
 * VIDYUTX — OFFICIAL PRODUCT CATALOGUE (16 RETAIL SKUs)
 * Single source of truth matching VidyutX_Company_Brochure.pdf
 */
(function (global) {
  'use strict';

  const VIDYUTX_PRODUCTS = [
    // =====================================================================
    // WIRELESS AUDIO LINEUP (5 SKUs)
    // =====================================================================
    {
      id: 'audio-1',
      category: 'audio',
      subCategory: 'neckband',
      categoryLabel: 'Wireless Neckband',
      name: 'Model LUSH Neckband (Blue/Black)',
      tableName: 'Model LUSH Neckband',
      mrp: '₹2,599/-',
      wattageGroup: null,
      highlightBadge: '60H PLAYBACK • VOICE CHANGER',
      interfaceLabel: 'Bluetooth 5.3',
      tableKeySpec: 'BT 5.3 • 60H • Voice Changer',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/audio/model-lush-neckband.jpg',
      cardHighlights: [
        '13mm deep bass driver • 300mAh battery • Up to 60H playback',
        'Built-in Voice Changer + ENC noise reduction for calls',
        'Magnetic On/Off earbuds • Type-C charging (1–1.5 hrs)',
        'IPX4 water resistance • 10m range • 6-Month warranty'
      ],
      specs: [
        'Bluetooth 5.3 wireless connectivity',
        'Up to 60H playback time',
        '13mm deep bass driver',
        '300mAh high-capacity battery',
        'Built-in Voice Changer feature',
        'ENC noise reduction for clear calling',
        'Magnetic On/Off earbuds',
        'Type-C fast charging (1–1.5 hour charging)',
        'IPX4 water resistance & lightweight flat-cord ergonomic design',
        '10m wireless range',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'audio-2',
      category: 'audio',
      subCategory: 'neckband',
      categoryLabel: 'Wireless Neckband',
      name: '60H Ultra Bass Boosted Neckband (Olive Green)',
      tableName: '60H Ultra Bass Boosted Neckband',
      mrp: '₹2,599/-',
      wattageGroup: null,
      highlightBadge: '60H PLAYBACK • ULTRA BASS',
      interfaceLabel: 'Bluetooth 5.3',
      tableKeySpec: 'BT 5.3 • 60H • 13mm Driver',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/audio/60h-ultra-bass-neckband.jpg',
      cardHighlights: [
        '13mm dynamic driver tuned for deep bass & clear vocals',
        '300mAh battery • Up to 60H playback • 1–1.5 hr Type-C charging',
        'ENC noise reduction • In-line mic controls',
        'IPX4 water resistance • Magnetic earbuds • 6-Month warranty'
      ],
      specs: [
        'Bluetooth 5.3 wireless connectivity',
        'Up to 60H playback time',
        '13mm dynamic driver tuned for deep bass and clear vocal output',
        '300mAh battery',
        'Type-C charging (1–1.5 hr recharge)',
        'ENC noise reduction for clear calls',
        'In-line mic controls & lightweight secure-fit neckband',
        'IPX4 water resistance',
        'Magnetic earbuds with flat tangle-free cord',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'audio-3',
      category: 'audio',
      subCategory: 'neckband',
      categoryLabel: 'Wireless Neckband',
      name: '60H ENC For Calling Neckband (Gunmetal)',
      tableName: '60H ENC For Calling Neckband',
      mrp: '₹2,599/-',
      wattageGroup: null,
      highlightBadge: '60H PLAYBACK • DEDICATED ENC',
      interfaceLabel: 'Bluetooth 5.3',
      tableKeySpec: 'BT 5.3 • 60H • ENC',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/audio/60h-enc-calling-neckband.jpg',
      cardHighlights: [
        'Dedicated ENC (Environmental Noise Cancellation) for crisp calls',
        '300mAh battery • Up to 60H playback • 1–1.5 hr Type-C charging',
        '13mm deep bass driver • Up to 10m wireless range',
        'Magnetic On/Off switch • IPX4 • Memory pairing'
      ],
      specs: [
        'Bluetooth 5.3 stable wireless connectivity',
        'Up to 60H playback time',
        'Dedicated ENC (Environmental Noise Cancellation) for crisp voice calls',
        '13mm deep bass driver',
        '300mAh battery',
        'Type-C charging (1–1.5 hr)',
        'Up to 10m wireless range',
        'Magnetic On/Off switch',
        'IPX4 water resistance',
        'Memory pairing for quick reconnection',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'audio-4',
      category: 'audio',
      subCategory: 'tws',
      categoryLabel: 'TWS Earbuds',
      name: 'BASS X Wireless Earbuds (TWS)',
      tableName: 'BASS X Wireless Earbuds',
      mrp: '₹1,999/-',
      wattageGroup: null,
      highlightBadge: '36H PLAY TIME • TWS + ENC',
      interfaceLabel: 'Bluetooth 5.3',
      tableKeySpec: 'BT 5.3 • 36H • ENC',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/audio/bass-x-tws-earbuds.jpg',
      cardHighlights: [
        '36H total playback • 300mAh case + 35mAh earbuds',
        'Approximately 1-hour quick recharge • 13mm dynamic driver',
        'ENC calling clarity • Super low latency',
        'Open-up auto connection • Touch controls & voice assistant'
      ],
      specs: [
        'Bluetooth 5.3 wireless connectivity',
        '36H total playback',
        '300mAh charging case + 35mAh earbuds',
        'Approximately one-hour quick recharge',
        '13mm dynamic driver',
        'ENC calling clarity',
        'Low latency performance',
        'Open-up auto connection',
        'Responsive touch controls with voice assistant support',
        'Compact retail box showcasing Black and White finish options',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'audio-5',
      category: 'audio',
      subCategory: 'tws',
      categoryLabel: 'TWS Earbuds',
      name: 'XPODS Wireless Earbuds (TWS)',
      tableName: 'XPODS Wireless Earbuds',
      mrp: '₹1,999/-',
      wattageGroup: null,
      highlightBadge: '30H PLAY TIME • TWS + ENC',
      interfaceLabel: 'Bluetooth 5.3',
      tableKeySpec: 'BT 5.3 • 30H • ENC',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/audio/xpods-tws-earbuds.jpg',
      cardHighlights: [
        '30H total playback • 250mAh case + 30mAh earbuds',
        'Approximately 1-hour charging • 13mm crisp audio driver',
        'Environmental Noise Cancellation (ENC) • Low latency',
        'Smart touch controls • Open-up auto pairing • Silicone-tip fit'
      ],
      specs: [
        'Bluetooth 5.3 wireless connectivity',
        '30H total playback',
        '250mAh charging case + 30mAh earbuds',
        'Approximately one-hour charging time',
        '13mm driver for crisp audio',
        'Environmental Noise Cancellation (ENC)',
        'Smart touch controls',
        'Super low latency',
        'Open-up auto pairing',
        'Ergonomic silicone-tip TWS fit ideal for calls, music, and travel',
        'Six-month no-questions-asked replacement warranty'
      ]
    },

    // =====================================================================
    // PREMIUM CHARGING CABLES LINEUP (11 SKUs)
    // =====================================================================
    {
      id: 'cable-1',
      category: 'cables',
      subCategory: '45W',
      categoryLabel: 'USB-A to Micro-USB',
      name: '45W TPE Cable (Micro-USB)',
      tableName: '45W TPE Cable (Micro-USB)',
      mrp: '₹599/-',
      wattageGroup: '45W',
      highlightBadge: '45W • TPE BUILD',
      interfaceLabel: 'USB-A to Micro-USB',
      tableKeySpec: '45W • 1000mm • TPE',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/45w-tpe-micro-usb.jpg',
      cardHighlights: [
        '45W rapid charging & fast data transmission • 1000mm',
        'Soft tangle-free TPE build • 15,000+ bend lifespan',
        'Surge, short-circuit & temperature protection',
        'Enhanced copper cores • 6-Month warranty'
      ],
      specs: [
        '45W fast charging & data sync',
        'USB-A to Micro-USB interface',
        '1000mm (1-meter) cable length',
        'Soft tangle-free TPE build',
        '15,000+ bend lifespan',
        'Surge protection',
        'Short-circuit protection',
        'Temperature control with enhanced copper cores',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-2',
      category: 'cables',
      subCategory: '45W',
      categoryLabel: 'USB-A to Type-C',
      name: '45W Type-C Cable',
      tableName: '45W Type-C Cable',
      mrp: '₹599/-',
      wattageGroup: '45W',
      highlightBadge: '45W • 6A HIGH CURRENT',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '45W • 6A • 1m',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/45w-type-c-cable.jpg',
      cardHighlights: [
        '45W • 6A high-current 5-core 1-metre cable',
        'DASH, VOOC, WARP & standard fast-charge support',
        'Reinforced strain relief',
        'Surge and short-circuit protection • 6-Month warranty'
      ],
      specs: [
        '45W output rating',
        'USB-A to Type-C interface',
        '1 metre length (5-core construction)',
        '6A high current for stable high-speed charging',
        'DASH, VOOC, WARP and standard fast-charge protocol support',
        'Reinforced strain relief',
        'Surge and short-circuit protection',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-3',
      category: 'cables',
      subCategory: '65W',
      categoryLabel: 'USB-A to Type-C',
      name: '65W Silicon Wire',
      tableName: '65W Silicon Wire',
      mrp: '₹599/-',
      wattageGroup: '65W',
      highlightBadge: '65W • SILICON JACKET',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '65W • 1m • Silicon',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/65w-silicon-wire.jpg',
      cardHighlights: [
        '65W rapid output • USB-A to Type-C • 1 metre',
        'Ultra-flexible tangle-free silicone jacket with textured grip',
        'Enhanced copper cores for fast charging & data sync',
        '15,000+ bend lifespan • 6-Month warranty'
      ],
      specs: [
        '65W rapid charging output',
        'USB-A to Type-C interface',
        '1 metre length',
        'Flexible, tangle-free silicone jacket with textured grip',
        'Enhanced copper cores for fast charging and reliable data sync',
        '15,000+ bend lifespan for heavy daily use',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-4',
      category: 'cables',
      subCategory: '100W',
      categoryLabel: 'USB-A to Type-C',
      name: '100W MAX SuperVOOC Red Cable',
      tableName: '100W MAX SuperVOOC Red Cable',
      mrp: '₹599/-',
      wattageGroup: '100W',
      highlightBadge: '100W MAX • SUPERVOOC',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '100W MAX • Multi-Protocol',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/100w-supervooc-red-cable.jpg',
      cardHighlights: [
        '100W MAX • SuperDart, VOOC, SuperVOOC, Flash, DASH/WARP',
        'Up to 90% in 30 minutes with compatible adapter',
        '4-layer protection: short-circuit, overcharge, over-voltage, temp',
        'USB-A to Type-C • 6-Month warranty'
      ],
      specs: [
        '100W MAX power delivery',
        'USB-A to Type-C interface',
        'Supports SuperDart, VOOC, SuperVOOC, Flash, and DASH/WARP',
        'Up to 90% charge in 30 minutes with compatible adapter',
        'Short-circuit protection',
        'Overcharge protection',
        'Over-voltage protection',
        'Temperature protection',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-5',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'USB-A to Type-C',
      name: '120W MAX Braided Cable (Silver/Grey)',
      tableName: '120W MAX Braided Cable (Silver)',
      mrp: '₹799/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • ROUND BRAIDED',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '120W MAX • 1m • Braided',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-braided-cable-silver.jpg',
      cardHighlights: [
        '120W MAX • USB-A to Type-C • 1 metre round braided exterior',
        '15,000+ bend tested silver-grey weave',
        'Enhanced copper cores • Metallic-finish connector housings',
        'Multi-layer device safety • 6-Month warranty'
      ],
      specs: [
        '120W MAX charging capacity',
        'USB-A to Type-C interface',
        '1 metre cable length',
        'Heavy-duty round braided silver-grey exterior',
        '15,000+ bend tested',
        'Enhanced copper cores supporting major fast-charging protocols',
        'Metallic-finish connector housings',
        'Multi-layer device safety',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-6',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'Type-C to Type-C',
      name: '120W MAX Braided Nylon C-to-C Cable',
      tableName: '120W MAX Braided Nylon C-to-C',
      mrp: '₹599/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • 5-CORE C-TO-C',
      interfaceLabel: 'Type-C to Type-C',
      tableKeySpec: '120W MAX • 1m • 5-Core',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-braided-nylon-ctoc.jpg',
      cardHighlights: [
        '120W MAX • Type-C to Type-C • 5-core 1-metre cable',
        'Braided metal and nylon finish',
        'Aluminum-style connector shells',
        'Charging and data synchronization • 6-Month warranty'
      ],
      specs: [
        '120W MAX output',
        'Type-C to Type-C interface',
        '1 metre length',
        '5-core internal cable architecture',
        'Sleek silver-white braided metal and nylon finish',
        'Aluminum-style connector shells',
        'Stable charging and data synchronization with multi-protection circuitry',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-7',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'Type-C to Type-C',
      name: '120W MAX Braided Premium C-to-C (Purple)',
      tableName: '120W MAX Braided Premium (Purple)',
      mrp: '₹999/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • FLAGSHIP PURPLE',
      interfaceLabel: 'Type-C to Type-C',
      tableKeySpec: '120W MAX • 1000mm • Braided',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-braided-premium-purple.jpg',
      cardHighlights: [
        '120W MAX • Type-C to Type-C • 1000mm',
        'Purple-magenta braided jacket • Anodized metal shells',
        'For flagship smartphones, tablets & Type-C laptops',
        'Overcharge, high-temp & short-circuit protection'
      ],
      specs: [
        '120W MAX high-wattage delivery',
        'Type-C to Type-C interface',
        '1000mm cable length',
        'Standout purple-magenta braided jacket',
        'Anodized metal connector shells',
        'Suitable for flagship smartphones, tablets, and Type-C laptops',
        'Overcharge protection',
        'High-temperature protection',
        'Short-circuit protection',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-8',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'USB-A to Type-C',
      name: '120W MAX Silicon Premium Cable',
      tableName: '120W MAX Silicon Premium Cable',
      mrp: '₹599/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • SILICON PREMIUM',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '120W MAX • 1000mm • Silicon',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-silicon-premium-cable.jpg',
      cardHighlights: [
        '120W MAX • USB-A to Type-C • 1000mm white silicone',
        'Grey accent grips for comfort handling',
        'Enhanced copper cores • Low-resistance power transfer',
        'Retail-ready hanging packaging • 6-Month warranty'
      ],
      specs: [
        '120W MAX output',
        'USB-A to Type-C interface',
        '1000mm length',
        'Smooth white silicone cable with grey accent grips',
        'Enhanced copper cores',
        'Low-resistance high-speed power transfer',
        'Retail-ready hanging packaging with 120W MAX and 1000mm callouts',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-9',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'USB-A to Type-C',
      name: '120W MAX Smart LED Silicon Cable',
      tableName: '120W MAX Smart LED Silicon Cable',
      mrp: '₹1,299/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • SMART LED',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '120W MAX • LED Status Light',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-smart-led-silicon-cable.jpg',
      cardHighlights: [
        '120W MAX • USB-A to Type-C • 1000mm',
        'Smart LED: Red during charging, Blue when fully charged',
        'Simultaneous charging and high-speed file synchronization',
        'Premium tangle-free silicone body • Surge protection'
      ],
      specs: [
        '120W MAX output',
        'USB-A to Type-C interface',
        '1000mm cable length',
        'Built-in LED status indicator: Red during charging, Blue when fully charged',
        'Simultaneous charging and high-speed file synchronization',
        'Premium tangle-free silicone body with enhanced copper cores',
        'Surge protection',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-10',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'USB-A to Type-C',
      name: '120W MAX FlashCharge TPE Cable',
      tableName: '120W MAX FlashCharge TPE Cable',
      mrp: '₹599/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • FLASHCHARGE',
      interfaceLabel: 'USB-A to Type-C',
      tableKeySpec: '120W MAX • 1m • 5-Core',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-flashcharge-tpe-cable.jpg',
      cardHighlights: [
        '120W MAX • USB-A to Type-C • 5-core 1-metre TPE cable',
        'DASH, VOOC and WARP fast-charge support',
        'High-current delivery & high-speed data transfer',
        'Matte-white connectors • Multi-protection safety'
      ],
      specs: [
        '120W MAX output',
        'USB-A to Type-C interface',
        '1 metre length',
        '5-core TPE cable build',
        'Supports DASH, VOOC and WARP fast charging',
        'Stable high-current delivery',
        'High-speed data transfer',
        'Sleek matte-white connector design with multi-protection safety',
        'Six-month no-questions-asked replacement warranty'
      ]
    },
    {
      id: 'cable-11',
      category: 'cables',
      subCategory: '120W',
      categoryLabel: 'Type-C to Type-C',
      name: '120W MAX SuperVOOC Red C-to-C Cable',
      tableName: '120W MAX SuperVOOC Red C-to-C',
      mrp: '₹599/-',
      wattageGroup: '120W',
      highlightBadge: '120W MAX • DUAL C SUPERVOOC',
      interfaceLabel: 'Type-C to Type-C',
      tableKeySpec: '120W MAX • Multi-Protocol',
      warranty: '6 Months',
      warrantyBadge: '6-Month Warranty',
      image: 'assets/img/products/cables/120w-supervooc-red-ctoc.jpg',
      cardHighlights: [
        '120W MAX • Type-C to Type-C dual-C SuperVOOC',
        'SuperDart, VOOC, SuperVOOC, Flash & DASH/WARP support',
        'Up to 90% in 30 minutes with compatible high-wattage adapter',
        'Short-circuit, overcharge, over-voltage & temp protection'
      ],
      specs: [
        '120W MAX power delivery',
        'Type-C to Type-C interface',
        'Supports SuperDart, VOOC, SuperVOOC, Flash and DASH/WARP',
        'Up to 90% charge in 30 minutes with compatible high-wattage adapter',
        'Short-circuit protection',
        'Overcharge protection',
        'Over-voltage protection',
        'Temperature protection',
        'Six-month no-questions-asked replacement warranty'
      ]
    }
  ];

  global.VIDYUTX_PRODUCTS = VIDYUTX_PRODUCTS;
})(window);
