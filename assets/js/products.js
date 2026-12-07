/* ============================================================
   PRODUCTS — the only place product information lives.
   Every page (home, catalog, product pages) reads from this list.

   To change a price or Payhip link: edit "price" or "payhip" below.
   To add a product: copy one whole { ... } block, change the values,
   and create a matching page in /products (see README).

   Cover images: put them in assets/images/covers/ and set image (landscape)
   and imageTall (portrait). Without them, a plain typographic cover is drawn.
   Optional fields: featured: true (shows on the home page, first three in the hero),
   comingSoon: true (shows the product with a 'Coming soon' tag and no buy button).
   ============================================================ */

window.PRODUCTS = [
  {
    slug: "premiere-pro-course",
    image: "assets/images/covers/premiere-pro-course-wide.webp",      // card image (landscape)
    imageTall: "assets/images/covers/premiere-pro-course-tall.webp",  // hero and product page image (portrait); optional
    name: "Premiere Pro Course",
    category: "video",
    price: 15,
    payhip: "https://payhip.com/b/NlwDC",
    color: "#3F6B5F",
    featured: true,
    short: "Learn to edit in Premiere Pro, from organising footage to exporting for social media.",
    headline: "Edit in Premiere Pro with a clear process, from first import to final export.",
    facts: [["Lessons", "98+"], ["Sections", "7"], ["Format", "PDF guide"], ["Ends with", "Portfolio tips"]],
    intro: "A step-by-step Premiere Pro course covering the full editing workflow: setting up a project, choosing your best takes, cutting with good pacing, and exporting for social platforms.",
    problem: "Most beginners open Premiere, import everything into one timeline and get lost. The course gives you an order to work in, so every edit starts organised and ends ready to post.",
    modules: [
      { title: "Introduction to video editing", items: ["The role of editing in storytelling", "Overview of the tools"] },
      { title: "Organising footage", items: ["Working with phone footage", "Folder naming", "Project setup", "File management", "Backups"] },
      { title: "Selecting and labelling footage", items: ["Choosing the best takes", "Creating a rough cut"] },
      { title: "Editing techniques", items: ["Visual contrast", "Pacing", "Rhythm", "Transitions"] },
      { title: "Editing specific video types", items: ["Hype montages", "Professional-level videos", "Vlogs", "Promo videos", "Showcase videos", "Trailers", "Music videos", "Demo reels"] },
      { title: "Finalising edits", items: ["Review", "Last-minute adjustments", "Export settings", "Sharing on social media"] },
      { title: "Conclusion and next steps", items: ["Recap", "Learning resources", "Tips for building a portfolio"] }
    ],
    included: [
      ["98+ lessons", "Across seven sections, in the order you'd edit a real project."],
      ["Eight video types", "Montages, vlogs, promos, trailers, music videos, demo reels and more."],
      ["Portfolio guidance", "What to do next once you can edit, including building a portfolio."]
    ],
    previews: [{ kind: "contents", caption: "Course contents" }, { kind: "lesson", module: 3, caption: "Editing techniques section" }, { kind: "lesson", module: 4, caption: "Editing specific video types" }],
    forYou: ["You're new to Premiere Pro and want a structured path", "You edit on your phone and want to move to desktop", "You want to edit for clients and need a portfolio"],
    skip: ["You already edit professionally in Premiere", "You only want ready-made templates or assets (see the assets pack instead)"],
    why: "It covers the whole workflow in one place for $15, so you stop piecing together random tutorials.",
    faq: [
      ["Is this the same as the Video Editing Course?", "No. This course teaches you how to edit in Premiere Pro. The Video Editing Course is a bundle of resources for freelance editors, such as contracts, outreach templates and assets."],
      ["Do I need Premiere Pro installed?", "Yes. The course is built around Adobe Premiere Pro, which requires an Adobe subscription."]
    ]
  },

  {
    slug: "video-editing-assets",
    image: "assets/images/covers/video-editing-assets-wide.webp",      // card image (landscape)
    imageTall: "assets/images/covers/video-editing-assets-tall.webp",  // hero and product page image (portrait); optional
    name: "30+ GB Video Editing Assets",
    category: "video",
    price: 10,
    payhip: "https://payhip.com/b/Qy3n9",
    color: "#24292C",
    featured: true,
    short: "A 30+ GB library of overlays, transitions, sound effects, animated icons and text for short and long-form edits.",
    headline: "30+ GB of drag-and-drop assets for Reels, TikToks and YouTube edits.",
    facts: [["Size", "30+ GB"], ["Use for", "Short and long-form"], ["Files", "Video, image, audio, fonts"], ["Works in", "Any major editor"]],
    intro: "A ready-to-use editing library so you can stop searching for overlays, sound effects and transitions one at a time. Built for TikTok, Reels and YouTube editors.",
    problem: "Finding good overlays, SFX and transitions eats hours of every project. Having one organised library on your drive means you spend that time editing instead.",
    modules: [
      { title: "2D and animated visuals", items: ["2D animated characters", "2D plant animations", "Hand motion graphics", "Animated letters", "Animated logos (two parts)", "Animated icons (two parts)", "Glow icons and glowing arrows", "Fire and cloud animations", "Paper animation and sketch elements", "Scribble FX sample", "Animated and still textures", "Grid and motion backgrounds"] },
      { title: "Overlays and effects", items: ["Film burn", "Green screen effects", "Money effect", "Water transitions", "White-out FX", "Cloud assets", "Overlays", "Cinepacks title card FX", "Editing assets collection", "General video assets pack"] },
      { title: "Sound effects and audio", items: ["71 SFX pack", "Money SFX", "Reel background music", "General sound effects"] },
      { title: "Social media", items: ["101 meme clips", "AI-generated emojis", "Human still images for edits"] },
      { title: "Typography and design", items: ["Special fonts", "Title card FX", "Animated text elements"] }
    ],
    modulesLabel: "What's in the library",
    included: [
      ["30+ GB library", "Organised into visuals, overlays, audio, social clips and typography."],
      ["Drag and drop", "Files are meant to go straight onto your timeline."],
      ["Short and long-form", "Usable for vertical reels and widescreen YouTube videos."]
    ],
    previews: [{ kind: "folders", caption: "Library folders" }, { kind: "files", module: 1, caption: "Overlays and effects" }, { kind: "files", module: 2, caption: "Sound effects and audio" }],
    forYou: ["TikTok, Reels and YouTube editors", "Student and freelance editors", "Content creators and social media managers", "Short film makers"],
    skip: ["You want to learn editing from scratch (start with the Premiere Pro Course)", "You need assets made to a specific brand style"],
    why: "One $10 download, reused across every project, instead of hunting for free assets each time.",
    faq: [
      ["Which editing apps do the files work with?", "They're standard video, image, audio and font files, so they work in Premiere Pro, CapCut, DaVinci Resolve, Final Cut Pro and most other editors."],
      ["Can I use these in client work?", "Yes. Use them in your own edits and in videos you make for clients. Please don't resell or share the files themselves."],
      ["How do I download 30 GB?", "After checkout you get a download link to the full library. It's large, so download on a stable connection and save it to a drive with space to spare."]
    ]
  },

  {
    slug: "video-editing-course",
    image: "assets/images/covers/video-editing-course-wide.webp",      // card image (landscape)
    imageTall: "assets/images/covers/video-editing-course-tall.webp",  // hero and product page image (portrait); optional
    name: "Video Editing Course",
    category: "video",
    price: 29,
    payhip: "https://payhip.com/b/7Zdqm",
    color: "#2F3A37",
    featured: false,
    short: "A resource bundle for freelance editors: client contracts, outreach templates, pricing guides and an asset collection.",
    headline: "The business side of editing: contracts, client templates and resources in one bundle.",
    facts: [["Type", "Resource bundle"], ["Format", "DOCX with resources"], ["For", "Freelance editors"]],
    intro: "Editing skill gets you the work; the paperwork keeps it running. This bundle collects the documents and resources freelance editors and designers need to find, sign and manage clients.",
    problem: "New freelancers often lose clients, or money, because they don't have a contract, a pricing baseline or a way to reach out. These templates give you a starting point for each.",
    modules: [
      { title: "Client and contract materials", items: ["Discovery call guides", "Video editing contract", "Graphic design contract", "Combined contract", "100 client questions", "Sample CV and cover letter templates"] },
      { title: "Editor and designer files", items: ["Pricing baseline", "Sample video editing package", "Editor's files", "Ultimate graphics video package", "Direct mail and cold email templates", "Social media outreach templates", "Interview script"] },
      { title: "Learning resources", items: ["Premiere Pro", "Photoshop", "Graphic design", "Udemy course", "Bonus courses"] },
      { title: "Asset collection", items: ["Background music", "Transitions", "Animated icons", "Raw and stock footage", "Textures and text", "Paper effects", "Emojis", "Green screen effects", "Sound effects", "Fonts", "Presets"] },
      { title: "Ebooks", items: ["Freelancing", "YouTube", "Programming", "Dropshipping", "Real estate", "Crypto", "Finance", "Psychology and self-help", "PLR and bonus ebook collections"] }
    ],
    modulesLabel: "What's in the bundle",
    included: [
      ["Contracts", "Separate contracts for video editing, graphic design, and both combined."],
      ["Client outreach", "Cold email, direct mail and social media outreach templates."],
      ["Pricing baseline", "A reference point for setting your rates."]
    ],
    previews: [{ kind: "folders", caption: "What's in the bundle" }, { kind: "files", module: 0, caption: "Client and contract materials" }, { kind: "files", module: 1, caption: "Editor and designer files" }],
    forYou: ["You can edit and want your first paying clients", "You've been working without contracts", "You're not sure what to charge"],
    skip: ["You haven't learned to edit yet (start with the Premiere Pro Course)"],
    why: "One signed contract or one avoided unpaid revision covers the price.",
    faq: [
      ["How is this different from the Premiere Pro Course?", "The Premiere Pro Course teaches editing. This bundle covers the work around editing: contracts, client outreach, pricing and assets."]
    ]
  },

  {
    slug: "graphic-design-course",
    image: "assets/images/covers/graphic-design-course-wide.webp",      // card image (landscape)
    imageTall: "assets/images/covers/graphic-design-course-tall.webp",  // hero and product page image (portrait); optional
    name: "Graphic Design Course",
    category: "design",
    price: 5,
    payhip: "https://payhip.com/b/9fsd0",
    color: "#8C8A80",
    featured: false,
    short: "24 topics covering Photoshop basics, colour theory, typography, logo design and personal branding.",
    headline: "Photoshop and design fundamentals in 24 topics, for $5.",
    facts: [["Topics", "24"], ["Parts", "Photoshop + Design"], ["Format", "PDF guide"]],
    intro: "A two-part introduction to graphic design: first the Photoshop tools you'll use every day, then the design principles that make layouts, logos and brand graphics look intentional.",
    problem: "Knowing the tools isn't the same as knowing design. This course covers both, so your thumbnails, posts and logos look deliberate rather than accidental.",
    modules: [
      { title: "Photoshop", items: ["Basic interface", "Keyboard shortcuts for PC and Mac", "Layers and adjustment layers", "The Layers panel menu", "Selection tools", "Layer masks", "Hiding and showing parts of an image", "How-to tutorials", "Conclusion"] },
      { title: "Graphic design", items: ["Design fundamentals and core visual principles", "Colour theory", "Illustrator: getting started and crash course", "Logo design", "Infographics", "Layout", "Typography", "Natural-light portrait retouching", "Personal branding", "Photoshop for entrepreneurs"] }
    ],
    included: [
      ["Photoshop essentials", "Interface, shortcuts, layers, selections and masks."],
      ["Design principles", "Colour, layout and typography fundamentals."],
      ["Applied topics", "Logos, infographics, retouching and personal branding."]
    ],
    previews: [{ kind: "contents", caption: "Course contents" }, { kind: "lesson", module: 0, caption: "Photoshop section" }, { kind: "lesson", module: 1, caption: "Graphic design section" }],
    forYou: ["You want to make your own thumbnails and social graphics", "You're curious about design and want a cheap first step", "You run a small business and design your own materials"],
    skip: ["You're already confident in Photoshop and Illustrator"],
    why: "The cheapest way into design in the store, and a useful companion to editing skills.",
    faq: []
  },

  {
    slug: "digital-products-course",
    image: "assets/images/covers/digital-products-course-wide.webp",      // card image (landscape)
    imageTall: "assets/images/covers/digital-products-course-tall.webp",  // hero and product page image (portrait); optional
    name: "Learn How to Earn Passive Income Using Digital Products",
    shortName: "Digital Products Course",
    category: "business",
    price: 99,
    payhip: "https://payhip.com/b/i6N0p",
    color: "#5B6A64",
    featured: true,
    short: "70+ lessons on creating, pricing, selling and marketing digital products, with master resell rights.",
    headline: "Create, sell and market your own digital products: 12 modules, 70+ lessons.",
    facts: [["Lessons", "70+"], ["Modules", "12"], ["Format", "Online course"], ["Access", "Lifetime"]],
    intro: "A complete course on building a digital product business: choosing a niche, creating courses, ebooks, planners and presets, setting up payments and a website, and marketing on social media. It includes master resell rights, so you can also resell the course itself.",
    problem: "Most people interested in digital products stall between 'I have an idea' and 'it's live with a checkout'. This course walks through product creation, payments, website setup and marketing in order.",
    modules: [
      { title: "Introduction to digital products", items: ["Earning passively", "Profiting from the course", "Top 5 digital products"] },
      { title: "Steps to create your own digital products", items: ["Picking a niche", "Identifying your ideal client", "Naming and logo design", "Tutorials"] },
      { title: "Online course", items: ["Choosing a course topic", "Face on camera", "Creating a course", "Using AI", "Screen recording"] },
      { title: "Setting up your website", items: ["Tools you need", "PayPal and Stripe accounts", "Connecting payments", "Creating courses and funnels", "Price plans"] },
      { title: "Printable planners, templates and trackers", items: [] },
      { title: "Ebooks", items: [] },
      { title: "Presets", items: [] },
      { title: "Marketing strategy", items: ["Why marketing matters", "TikTok marketing", "Selling techniques"] },
      { title: "Setting up your social media accounts", items: ["Instagram", "TikTok", "Facebook", "Facebook Ads"] },
      { title: "Bonus lessons", items: ["Step-by-step product creation", "Webinars", "Pricing", "Telegram groups", "Email marketing"] },
      { title: "Setting up your own link name", items: ["Google Domain", "DNS setup"] },
      { title: "Reselling this course", items: ["Promotion", "Handling customer inquiries", "Rebranding", "Resale limits", "Free digital products"] }
    ],
    included: [
      ["70+ lessons", "Twelve modules from first idea to marketing."],
      ["Master resell rights", "You may resell the course itself, within the stated resale limits."],
      ["Lifetime access", "Come back to the lessons whenever you need them."],
      ["Customer support", "Customer service support is included."],
      ["Certificate", "A certificate comes with the course."]
    ],
    previews: [{ kind: "contents", caption: "All 12 modules" }, { kind: "lesson", module: 3, caption: "Setting up your website" }, { kind: "lesson", module: 11, caption: "Reselling this course" }],
    forYou: ["You want to sell your own ebooks, planners, presets or courses", "You've never set up payments or a store", "You want to understand resell rights before using them"],
    skip: ["You're looking for guaranteed income: no course can promise that", "You only want to learn editing (see the video editing products)"],
    why: "It puts product creation, payments, website setup and marketing in one ordered course, instead of separate tutorials for each.",
    faq: [
      ["Will this guarantee I make money?", "No. The course teaches how to create and sell digital products. Results depend on your product, effort and market."],
      ["What does master resell rights mean?", "You may sell copies of the course yourself and keep the profit, within the resale limits explained in the 'Reselling this course' module, which also covers promotion and rebranding."]
    ]
  }
];

window.CATEGORIES = {
  video: { name: "Video editing", blurb: "Learn to edit, then get the tools and paperwork to do it for clients." },
  design: { name: "Design", blurb: "Photoshop and design fundamentals." },
  business: { name: "Digital business", blurb: "Create and sell your own digital products." }
};
