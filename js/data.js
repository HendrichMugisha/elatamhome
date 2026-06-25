// ELATAM HOME - Master Data Store (Uganda Luxury & Real Pricing Edition)

window.mockData = {
  founder: {
    name: "Priscilla Elatam",
    title: "Founder & Master Trainer",
    image: "images/founder_priscilla.jpg",
    bio: "Priscilla Elatam is a distinguished household operations expert and lifestyle curator based in Kampala. She personally vets and educates every executive house manager in the academy, establishing world-class hospitality, absolute discretion, and flawless management across East Africa's most prestigious private estates in Kololo, Nakasero, Naguru, and beyond."
  },
  products: [
    {
      id: 'prod-1',
      title: 'Botanic Roses Embossed Dinnerware (12-Piece)',
      price: 'UGX 1,200,000',
      numericPrice: 1200000,
      category: 'tableware',
      image: 'images/botanical_dinnerware.jpg',
      description: '12 piece set of Botanic roses embossed 6 plates and 6 bowls. Don’t let your table be boring—let us help you host with stylish elegance and create a romantic daily dining ceremony.',
      dimensions: '6 Dinner Plates (28cm), 6 Deep Bowls (18cm).',
      care: 'Dishwasher and microwave safe. High-fired durable artisan stoneware.'
    },
    {
      id: 'prod-2',
      title: 'Tabriz Master Statement Rug',
      price: 'UGX 3,800,000',
      numericPrice: 3800000,
      category: 'rugs',
      image: 'images/tabriz_rug.jpg',
      description: 'A magnificent heritage hand-knotted Tabriz wool rug (~$1,000 USD equivalent). Crafted with dense, luxurious wool featuring an intricate central medallion to anchor your grand living spaces with timeless elegance.',
      dimensions: '300cm x 400cm (Approx. 10ft x 13ft).',
      care: 'Professional wool rug dry cleaning only. Vacuum without beater bar.'
    },
    {
      id: 'prod-3',
      title: 'Shiraz Hallway Runner Rug',
      price: 'UGX 190,000',
      numericPrice: 190000,
      category: 'rugs',
      image: 'images/shiraz_runner.jpg',
      description: 'An exquisite accent runner rug (~$50 USD equivalent), perfect for grand hallways, corridors, and entryways. Rich geometric patterns in deep crimson and forest green bring immediate heritage into your physical sanctuary.',
      dimensions: '80cm x 300cm (Approx. 2.6ft x 10ft).',
      care: 'Spot clean with gentle wool detergent. Professional washing recommended.'
    },
    {
      id: 'prod-4',
      title: 'Botanical Teacups & Gold Napkin Rings',
      price: 'UGX 180,000',
      numericPrice: 180000,
      category: 'tableware',
      image: 'images/gold_napkin_rings.jpg',
      description: 'A beautifully curated pairing of 2 fine botanical teacups and sculptural gold-leaf napkin rings. Elevate your morning tea or intimate table hosting into a sophisticated daily ritual.',
      dimensions: '2 Teacups (220ml), 4 Sculptural Gold-Leaf Napkin Rings.',
      care: 'Hand wash teacups and wipe napkin rings with a soft dry cloth.'
    },
    {
      id: 'prod-5',
      title: 'Samarkand Embroidered Cushion Cover',
      price: 'UGX 190,000',
      numericPrice: 190000,
      category: 'cushions',
      image: 'images/samarkand_cushion.jpg',
      description: 'Thick natural linen cushion cover masterfully embroidered with golden ochre and sage silk threads (~$50 USD equivalent). Adds beautiful tactile luxury and heritage storytelling to any armchair or sofa.',
      dimensions: '50cm x 50cm. Includes concealed brass zipper.',
      care: 'Dry clean only to protect intricate silk embroidery threads.'
    },
    {
      id: 'prod-6',
      title: 'Villeroy & Boch Flutes & Midnight Vase',
      price: 'UGX 250,000',
      numericPrice: 250000,
      category: 'decor',
      image: 'images/midnight_vase.jpg',
      description: 'Set of 4 Villeroy & Boch champagne flutes paired with a commanding matte black sculptural centerpiece vase. Perfect for showcasing dramatic dry botanical arrangements during elegant receptions.',
      dimensions: '4 Flutes (250ml), 1 Ceramic Vase (35cm height).',
      care: 'Flutes are crystal dishwasher safe; wipe ceramic vase with damp cloth.'
    }
  ],
  houseManagers: [
    {
      id: 'hm-1',
      name: 'Josephine Grace Mbatha',
      title: 'Senior Estate & Diplomatic Manager',
      experience: '8 Years Experience',
      rating: 5,
      image: 'images/hm_josephine.jpg',
      specialties: ['Diplomatic Protocol', 'Multi-Property Rotas', 'Staff Leadership'],
      bio: 'Trained personally by Priscilla Elatam, Josephine has spent nearly a decade managing elite executive residences across Kololo and Nakasero. She specializes in establishing seamless household operating procedures, managing complex staff rotas, and ensuring absolute discretion for visiting diplomats and high-net-worth families.',
      successHighlight: 'Redesigned the complete operational schedule for a 14-staff diplomatic compound in Kololo, reducing operational friction and establishing total peace of mind for the residing ambassador.'
    },
    {
      id: 'hm-2',
      name: 'Zandi K. Musoke',
      title: 'Culinary & Household Operations Director',
      experience: '10 Years Experience',
      rating: 5,
      image: 'images/hm_zandi.jpg',
      specialties: ['Elite Hospitality', 'Bespoke Banquet Management', 'Inventory Auditing'],
      bio: 'Zandi combines top-tier culinary oversight with impeccable estate management. A star graduate of the ELATAM Academy, she orchestrates grand formal dining ceremonies, audits wine and heritage tableware inventories, and manages household accounts with uncompromised accuracy and grace.',
      successHighlight: 'Seamlessly coordinated a 3-day high-security VIP summit at a Lake Victoria private estate, overseeing fine dining rotas, guest housekeeping, and complex concierge requests.'
    },
    {
      id: 'hm-3',
      name: 'Fatimah bint Tariq',
      title: 'Executive Residence & Lifestyle Manager',
      experience: '6 Years Experience',
      rating: 5,
      image: 'images/hm_fatimah.jpg',
      specialties: ['Fine Art Maintenance', 'Smart Home Systems', 'VIP Travel Concierge'],
      bio: 'Fatimah brings a modern, highly sophisticated touch to private estate administration. Trained by Priscilla in advanced household protocols, she excels at smart-home automation management, wardrobe curation, fine art preservation, and managing cross-border family logistics between Kampala and Entebbe.',
      successHighlight: 'Successfully managed the complete transition and onboarding of an international executive family into their newly constructed Naguru smart-villa within an accelerated 7-day timeframe.'
    }
  ],
  blogPosts: [
    {
      id: 'blog-1',
      title: 'The Architecture of Beauty & Joy: Curating the Romantic Daily Table',
      category: 'Design Philosophy',
      date: 'June 12, 2026',
      readTime: '5 min read',
      image: 'images/blog_table.jpg',
      excerpt: 'Why we must treat our daily dining tables not as mundane functional spaces, but as sacred altars of joy, beauty, and intentional living.',
      content: '<p>In the relentless pace of modern executive living, the physical sanctuary of the home has never been more critical. Yet, too often, even within the most magnificent estates in Kololo or Nakasero, daily dining is reduced to a hurried, functional routine.</p><p>At ELATAM HOME, we believe in the absolute necessity of curating a romantic everyday experience. Setting a table with high-fired botanical stoneware, unrolling a beautiful hand-knotted Persian runner, and lighting candles for an ordinary Tuesday evening dinner is not an act of excess—it is a profound investment in daily joy.</p><p>When we surround ourselves with heirloom items that possess heritage, texture, and physical weight, we anchor our minds in the present moment. We invite our families and esteemed guests into a shared ceremony of peace and beauty.</p>'
    },
    {
      id: 'blog-2',
      title: 'Flawless Peace of Mind: The Value of an Academy-Trained House Manager',
      category: 'Estate Leadership',
      date: 'May 28, 2026',
      readTime: '4 min read',
      image: 'images/blog_manager.jpg',
      excerpt: 'Exploring the rigorous protocols and operational philosophy imparted by Priscilla Elatam to ensure private estates operate with absolute silent precision.',
      content: '<p>Managing a luxury primary residence or a multi-property portfolio requires far more than basic domestic staffing; it demands true executive leadership. Without clear rotas, strict inventory audits, and established diplomatic protocols, even the most beautiful villa can become a source of profound stress.</p><p>This is why the ELATAM Academy places such rigorous emphasis on professional standards, absolute discretion, and proactive household management. A certified ELATAM House Manager does not wait for friction to occur; they anticipate maintenance schedules, manage sub-contractors with authority, and establish a harmonious atmosphere where the primary principals can experience true, uncompromised peace of mind.</p>'
    },
    {
      id: 'blog-3',
      title: 'Woven Heritage: Understanding the Timeless Appeal of Hand-Knotted Persian Wool',
      category: 'Curated History',
      date: 'April 15, 2026',
      readTime: '6 min read',
      image: 'images/blog_rugs.jpg',
      excerpt: 'A deep dive into the dense wool pile, historical medallions, and enduring generational value of Tabriz and Shiraz masterpieces.',
      content: '<p>There is a distinct, irreplaceable magic inherent in a genuine hand-knotted Persian wool rug. Unlike mass-produced carpets, every knot in a Tabriz or Shiraz masterpiece tells a story of dedicated artisan craftsmanship spanning months, and sometimes years.</p><p>When you place a remarkable Tabriz statement rug in your living room, you are not merely covering a floor; you are installing a generational art piece. The natural lanolin in the dense wool pile repels wear while reflecting natural sunlight in breathtaking ways, creating a dynamic, living foundation for your physical sanctuary.</p>'
    }
  ],
  testimonials: [
    {
      quote: "Priscilla's placement of Josephine completely transformed our Kololo residence. For the first time in years, our household operations run with absolute silent precision. Pure peace of mind.",
      author: "Ambassador Helena M.",
      role: "Diplomatic Resident, Kololo",
      manager: "Placed: Josephine Grace Mbatha"
    },
    {
      quote: "The Botanic Roses dinnerware and Tabriz statement rug we acquired from ELATAM HOME have elevated our dinner hosting into an extraordinary daily ceremony of beauty and joy.",
      author: "Edward & Patricia K.",
      role: "Private Estate Owners, Lake Victoria",
      manager: "Acquired: Curated Tableware & Rugs"
    },
    {
      quote: "Zandi handles our complex culinary rotas and high-security guest receptions with uncompromised elegance. Priscilla's academy is truly the gold standard for household leadership in East Africa.",
      author: "Dr. William N.",
      role: "Executive Principal, Nakasero",
      manager: "Placed: Zandi K. Musoke"
    }
  ]
};
