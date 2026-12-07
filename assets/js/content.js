/* ============================================================
   TESTIMONIALS and FAQ
   ============================================================ */

/* TESTIMONIALS — only real reviews from real buyers.
   Leave this list empty and the site shows clearly marked empty slots.

   Two ways to add one:
   1) Written review:
      { product: "premiere-pro-course", quote: "Their exact words.", name: "First name or @handle", source: "Payhip review" }
   2) Screenshot:  put the image in assets/images/reviews/ and add
      { product: "video-editing-assets", image: "assets/images/reviews/review-1.jpg", alt: "Message from a buyer about the asset pack", name: "@handle", source: "Instagram DM" }

   "product" decides which product page shows it. Use "all" for general reviews.
   Ask the buyer before posting their name or screenshot. */
window.TESTIMONIALS = [];

/* FAQ — shown on the FAQ page; the first five also appear on the home page.
   Text inside <span class='todo'>…</span> is a placeholder you must replace. */
window.FAQ = [
  {
    group: "Buying",
    items: [
      ["How do I buy a product?", "Choose a product on this site and press its buy button. You'll go to Payhip, the platform StoicTalk uses for secure checkout and delivery, to pay."],
      ["Which payment methods are accepted?", "Payhip checkout currently shows PayPal, Visa, Mastercard, Maestro and Discover."],
      ["Do I need an account?", "No. You can check out as a guest with just your email address, and Payhip sends your download there."],
      ["Are prices in US dollars?", "Yes. Prices are listed in USD; your bank or PayPal converts to your local currency."]
    ]
  },
  {
    group: "Delivery and access",
    items: [
      ["How will I receive my product?", "After payment, Payhip shows your download on screen and emails you a link to it."],
      ["Do I get lifetime access?", "Yes. Your download link stays in your Payhip email, so you can come back to it any time. If a product is updated, you get the new version at no extra cost."],
      ["What if my download link doesn't work?", "Use the Contact link on the <a href='https://payhip.com/stoictalk' target='_blank' rel='noopener'>StoicTalk Payhip store</a> with the email you used at checkout, and we'll resend it, usually within one to two working days."]
    ]
  },
  {
    group: "Using the products",
    items: [
      ["What software do I need?", "The Premiere Pro Course needs Adobe Premiere Pro. The Graphic Design Course covers Photoshop and Illustrator. The 30+ GB assets are standard files that work in Premiere Pro, CapCut, DaVinci Resolve, Final Cut Pro and most other editors."],
      ["Are these for beginners?", "The Premiere Pro, Graphic Design and Digital Products courses start from the basics. The assets pack and Video Editing Course are most useful once you're already editing."],
      ["Can I use the assets in client projects?", "Yes. Use the assets in your own videos and in work you make for clients. The files themselves can't be resold or shared."],
      ["Can I resell or share what I buy?", "Only the Digital Products Course includes resell rights, within the limits explained inside it. Everything else is for your own use, so please don't share or resell the files."]
    ]
  },
  {
    group: "Refunds and support",
    items: [
      ["Can I get a refund?", "Because products are delivered instantly as downloads, sales are final. If a file is broken, missing or not what the product page describes, contact us within 14 days and we'll fix it or refund you."],
      ["Do the courses guarantee results or income?", "No. They teach skills and processes. What you earn depends on your work, your market and your clients."],
      ["How do I contact support?", "Use the Contact link on the <a href='https://payhip.com/stoictalk' target='_blank' rel='noopener'>StoicTalk Payhip store</a>. We usually reply within one to two working days."]
    ]
  }
];
