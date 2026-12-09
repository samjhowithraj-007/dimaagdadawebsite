// Dimaag Dada book store + product page. Data-driven: one object per book, sections skip when their data is empty.
// Honest page: no ratings, reviews, urgency, MRP strike-through or "save %". Prices must match the Dodo product.
(function(){
const eh = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const R = (n) => "₹" + n;

const IMG = "img/books/logical-reasoning-made-simple/";
const PAGES = [1, 2, 3, 4].map((n) => ({ src: IMG + "page-" + n + ".webp",
  alt: ["Title page of Logical Reasoning Made Simple, with Dimaag Dada", "Contents page listing the chapters", "A worked puzzle: five friends on a bench, with the solution, Dada's shortcut and the trap", "Chapter 8 opener: Analogy and Odd One Out"][n - 1],
  cap: ["Title page", "Contents", "A worked puzzle", "A chapter opener"][n - 1] }));

const JIMG = "img/books/dadas-jungle-logic/";
const JPAGES = [1, 2, 3, 4, 5, 6].map((n) => ({ src: JIMG + "page-" + n + ".webp",
  alt: ["The frame story, Before the First Story", "Contents page", "Fable 1: The Lion and the Clever Hare", "Fable 1: the Dimaag lesson and Think about it", "Exam corner after the first fable", "Dada's Mock Test"][n - 1],
  cap: ["Frame story", "Contents", "Fable 1", "A lesson and a question", "Exam corner", "Mock Test"][n - 1] }));

const BOOKS = [
  { slug: "logical-reasoning-made-simple", id: "reasoning", status: "sale", title: "Logical Reasoning Made Simple", sub: "A Practical Guide to Solving Puzzles and Preparing for Competitive Exams", author: "Pragya Raj", cover: IMG + "cover.webp",
    lead: "A practical guide to solving reasoning puzzles with Dimaag Dada: draw every puzzle, place the surest clue first, and let the paper think for you.",
    more: ["Good practice for school quizzes, interviews, competitive exams and placement tests. Every worked puzzle shows the method, a diagram, the step-by-step solution, Dada's shortcut and the trap to watch for.",
      "The practice pages are meant to be timed, and the worked answers are at the back. Three mock tests and an exam-wise index finish the book."],
    pills: [["a", "English edition"], ["s", "PDF + EPUB"], ["p", "289 pages"], ["p", "Sample pages"]],
    stats: [["289", "pages"], ["16", "chapters"], ["3", "mock tests"], ["2", "files: PDF + EPUB"]],
    why: [["Every answer checked", "A program tried every possibility for the puzzles; the word-based items were reviewed by hand."], ["One method", "Draw it, place the surest clue first, check the traps. The same steps work on every puzzle."], ["Dada's shortcuts", "Each worked puzzle has the long way and the fast way, plus the trap to watch for."], ["Look first", "Four real pages of the book are on this page, and you can open them as a short sample PDF."]],
    who: ["Students who want sharper thinking, school onwards", "Anyone preparing for competitive exams", "Final-year students getting ready for company placement tests", "Candidates facing logic rounds in interviews", "Teachers and anyone who wants original puzzles with worked answers"],
    learn: ["Draw a seating or ranking puzzle and place the surest clue first", "Solve blood-relation and direction puzzles without getting lost", "Crack coding-decoding and series patterns", "Handle syllogisms and inequalities with simple diagrams", "Work input-output and data sufficiency step by step", "Use calendar, clock, cube and dice shortcuts", "Spot the trap before you fall into it", "Time yourself on three full mock tests"],
    details: [["Pages", "289"], ["Format", "PDF (A5 print layout) and EPUB (reflowable, for phones and e-readers)"], ["Language", "English"], ["Author", "Pragya Raj"], ["Chapters", "16, from Seating Arrangement to LRDI sets"], ["Mock tests", "3 mock tests, with the worked answers at the back"], ["Delivery", "Instant download after payment, both files"]],
    inside: [[1, "Seating Arrangement", 8], [2, "Floor, Box and Scheduling Puzzles", 21], [3, "Order and Ranking", 35], [4, "Blood Relations", 48], [5, "Direction Sense", 61], [6, "Coding-Decoding", 74], [7, "Series: Number and Letter", 87], [8, "Analogy and Odd One Out", 100], [9, "Syllogism", 113], [10, "Inequalities", 126], [11, "Input-Output", 139], [12, "Data Sufficiency", 152], [13, "Calendars and Clocks", 165], [14, "Cubes, Dice and Spatial Reasoning", 178], [15, "Statements and Critical Reasoning", 191], [16, "LRDI Sets and IT-Company Logic Puzzles", 204], ["", "Mock tests", 217], ["", "Worked answers", 234], ["", "Exam-wise index", 283], ["", "About the author", 288]],
    gallery: PAGES, pages: PAGES,
    faq: [["What do I get?", "Two files, both included in the price: the book as a PDF and as an EPUB. You can download them straight after paying."], ["Can I look inside first?", "Yes. Four real pages are on this page, and you can open them as a short sample PDF."], ["Which format should I open?", "The PDF keeps the book's page layout. The EPUB reflows to your screen, so it is easier on a phone."], ["Is it a printed book?", "No. It is a digital book. Nothing is posted to you."], ["How do I pay?", "Add the book to your cart and check out on this site. Payment is handled by Dodo Payments, and you log in with your email first so the book stays with your account. Tax is added at checkout."], ["Who wrote it?", "Pragya Raj, with Dimaag Dada as the guide. The puzzles are original."]] },
  { slug: "dadas-jungle-logic", id: "jungle", status: "sale", price: 149, title: "Dada's Jungle Logic", sub: "12 Fables to Sharpen Your Dimaag", author: "Dimaag Dada", cover: JIMG + "cover.webp", sample: "notes/dadas-jungle-logic-sample.pdf", deliver: "Digital book. Instant download of the PDF after payment.",
    lead: "Twelve classic fables retold by Dimaag Dada, each ending in one clear niti, a lesson in how to think. After every story: a Dimaag lesson, an exam tip and a question to think about.",
    more: ["Each fable is followed by an Exam corner with three exam-style questions: odd one out, analogies and series, and logic puzzles.",
      "Then a 20-question Mock Test, full answers with the reasoning shown, and a one-page revision sheet of all 12 nitis. Inspired by the Panchatantra."],
    pills: [["a", "English edition"], ["s", "PDF"], ["p", "54 pages"], ["p", "Sample pages"]],
    stats: [["54", "pages"], ["12", "fables"], ["36", "exam-style questions"], ["20", "question Mock Test"]],
    why: [["A lesson after every story", "Each fable ends in one clear niti, then a Dimaag lesson, an exam tip and a Think about it question."], ["Exam corner", "Three exam-style questions after every fable: odd one out, analogies and series, logic puzzles."], ["Answers with reasoning", "Full answers to the Think about it questions, the Exam corners and the Mock Test, with the reasoning shown."], ["Look first", "Six real pages of the book are on this page, and you can open them as a short sample PDF."]],
    who: ["Anyone who enjoys classic fables told with a thinking lesson", "Students who want reasoning practice on odd one out, analogies, series and logic puzzles", "Anyone preparing for competitive exams who wants a lighter way to practise"],
    learn: ["Read each fable and name its niti, the lesson in how to think", "Apply the Dimaag lesson and the exam tip to a new problem", "Practise odd one out, analogies and series, and logic puzzles", "Answer a 20-question Mock Test and check the reasoning", "Revise all 12 nitis on one page"],
    details: [["Pages", "54"], ["Format", "PDF, A4 layout"], ["Language", "English"], ["Author", "Dimaag Dada"], ["Copyright", "© 2026 Pragya Raj"], ["Fables", "12 classic fables, inspired by the Panchatantra"], ["Practice", "36 exam-style questions (3 per fable) and a 20-question Mock Test, with full answers"], ["Delivery", "Instant download of the PDF after payment"]],
    inside: [["", "Copyright", 3], ["", "Before the First Story (frame story)", 4], ["", "Contents", 5], [1, "The Lion and the Clever Hare", 6], [2, "The Crow and the Black Snake", 9], [3, "The Monkey and the Crocodile", 12], [4, "The Jackal and the Drum", 15], [5, "The Blue Jackal", 18], [6, "The Donkey in the Tiger's Skin", 21], [7, "The Dove, the Rat and the Net", 24], [8, "The Tortoise and the Two Geese", 27], [9, "The Three Fish", 30], [10, "The Monkey and the Wedge", 33], [11, "The Brahmin and the Mongoose", 36], [12, "The Four Scholars and the Lion", 39], ["", "The Last Lamp (epilogue)", 42], ["", "Dada's Mock Test: 20 mixed questions", 43], ["", "Answers", 46], ["", "The 12 Nitis on one page (revision sheet)", 53]],
    gallery: JPAGES, pages: JPAGES,
    faq: [["What do I get?", "One file: the book as a PDF (54 pages, A4). You can download it straight after paying."], ["Can I look inside first?", "Yes. Six real pages are on this page, and you can open them as a short sample PDF."], ["Is it a printed book?", "No. It is a digital book. Nothing is posted to you."], ["Does it have answers?", "Yes. Full answers to the Think about it questions, the Exam corners and the Mock Test are at the back, with the reasoning shown."], ["How do I pay?", "Add the book to your cart and check out on this site. Payment is handled by Dodo Payments, and you log in with your email first so the book stays with your account. Tax is added at checkout."]] },
  { slug: "anna-chiklu-puzzle-book", id: "puzzle2", status: "soon", title: "Anna & Chiklu's Puzzle Book", sub: "Puzzles for all ages", cover: "play/img/comic/trail-1-cover.webp",
    lead: "Mazes, number puzzles and spot-the-difference for all ages. Coming soon.", pills: [["s", "Coming soon"], ["p", "All ages"]] }
];
const find = (slug) => BOOKS.find((b) => b.slug === slug);
const href = (b) => "#book/" + b.slug;

function priceHtml(b){
  if (b.status !== "sale") return '<span class="bk-pn">Price announced at launch</span>';
  return '<span class="bk-p">' + R(b.price || BOOKP.price) + ' <small style="font-size:15px;font-weight:700">+ tax</small></span><small class="bk-pt">Tax is added at checkout; the final amount is shown on the secure Dodo Payments page.</small>';
}
const pills = (b) => '<div class="bk-pills">' + (b.pills || []).map((p) => '<span class="bk-pill ' + p[0] + '">' + eh(p[1]) + "</span>").join("") + "</div>";
function buyBtns(b, sm){
  if (b.status !== "sale") return '<span class="btn off' + (sm ? " sm" : "") + '" aria-disabled="true">Coming soon</span><a class="bk-link" href="#about">Follow Dada to hear first</a>';
  if (b.buy === false) return '<span class="btn off' + (sm ? " sm" : "") + '" aria-disabled="true">Coming soon</span><a class="bk-link" href="#about">Follow Dada to hear first</a>';
  return '<button class="btn' + (sm ? " sm" : "") + '" type="button" data-buynow="' + b.id + '">Buy now</button><button class="btn ghost' + (sm ? " sm" : "") + '" type="button" data-addcart="' + b.id + '">Add to cart</button>';
}
function card(b){
  return '<article class="bk-card"><a class="im" href="' + (b.status === "sale" ? href(b) : "#about") + '" aria-label="' + eh(b.title) + '"><img src="' + b.cover + '" alt="' + eh(b.title + " cover") + '" loading="lazy" width="300" height="400"></a><div class="bd">' + pills(b)
    + '<h3><a href="' + (b.status === "sale" ? href(b) : "#about") + '">' + eh(b.title) + "</a></h3><p class=\"bk-meta\">" + (b.status === "sale" ? "289 pages · 16 chapters · 3 mock tests" : eh(b.lead)) + "</p>" + priceHtml(b)
    + '<div class="bk-row">' + buyBtns(b, true) + (b.status === "sale" ? '<a class="bk-link" href="' + href(b) + '">See inside</a>' : "") + "</div></div></article>";
}
function shopCard(b){
  const sale = b.status === "sale", h = sale ? href(b) : "#about";
  return '<article class="bk-card"><a class="im" href="' + h + '" aria-label="' + eh(b.title) + '"><img src="' + b.cover + '" alt="' + eh(b.title + " cover") + '" loading="lazy" width="300" height="400"></a><div class="bd">'
    + '<h3><a href="' + h + '">' + eh(b.title) + '</a></h3><p class="bk-meta">' + eh(sale ? b.sub : b.lead) + '</p>'
    + '<div class="bk-price">' + (sale ? priceHtml(b) : '<span class="bk-pn">Coming soon</span>') + '</div>'
    + '<div class="bk-row">' + (sale ? '<a class="btn sm" href="' + h + '">View book</a>' : '<a class="btn ghost sm" href="#about">Get notified</a>') + '</div></div></article>';
}
function grid(){ return '<div class="bk"><div class="bk-grid">' + BOOKS.map(shopCard).join("") + "</div></div>"; }
function carousel(b){
  if (!b.pages || !b.pages.length) return "";
  return '<section class="bk-sec" id="bk-pages"><h2>See real pages from the book</h2><p class="bk-meta" style="margin:0 0 8px">These are real pages from the book. <a class="bk-link" href="' + (b.sample || "notes/logical-reasoning-made-simple-sample.pdf") + '" target="_blank" rel="noopener">Open the sample pages (PDF)</a></p><div class="bk-cn"><button type="button" data-car="-1" aria-label="Previous page">‹</button><button type="button" data-car="1" aria-label="Next page">›</button></div><div class="bk-car" id="bkcar" tabindex="0" aria-label="Sample pages">'
    + b.pages.map((p) => '<figure><img src="' + p.src + '" alt="' + eh(p.alt) + '" loading="lazy" width="360" height="510"><figcaption>' + eh(p.cap) + "</figcaption></figure>").join("") + "</div></section>";
}
function faq(b){
  if (!b.faq || !b.faq.length) return "";
  return '<section class="bk-sec"><h2>Questions</h2><div class="bk-faq">' + b.faq.map((q) => "<details><summary>" + eh(q[0]) + "</summary><p>" + eh(q[1]) + "</p></details>").join("") + "</div></section>";
}
const list = (a) => '<ul class="bk-list">' + a.map((x) => "<li><span>" + eh(x) + "</span></li>").join("") + "</ul>";

function store(){
  const b = BOOKS[0], sale = BOOKS.filter((x) => x.status === "sale");
  return '<div class="bk">'
    + '<section class="bk-hero"><div><span class="bk-eyebrow">Dimaag Dada · Books</span><h1>Puzzle books with Dimaag Dada.</h1><p class="lead">Original puzzles, worked answers and a method you can use in any exam hall or interview.</p>'
    + '<div class="bk-btns"><button class="btn" type="button" data-scroll="bk-lib">See the books</button><a class="btn ghost" href="' + href(b) + '">See inside the book</a></div>'
    + '<ul class="bk-facts"><li><b>289</b> pages</li><li><b>16</b> chapters</li><li><b>3</b> mock tests</li></ul></div>'
    + '<div class="bk-collage"><span class="bk-chip">Instant download</span><img class="cv" src="' + b.cover + '" alt="' + eh(b.title + " book cover") + '" width="300" height="425"><img class="dd" src="img/dada-3d.webp" alt="" width="120" height="208"></div></section>'
    + '<div class="bk-trust"><div><span class="i">1</span><span><b>Instant download</b>PDF and EPUB after payment</span></div><div><span class="i">2</span><span><b>Answers checked</b>A program tried every possibility</span></div><div><span class="i">3</span><span><b>Look inside</b>Four real pages to read first</span></div><div><span class="i">4</span><span><b>Secure checkout</b>Paid through trusted payment partners</span></div></div>'
    + '<section class="bk-sec"><h2>What do you want the book for?</h2><div class="bk-goals"><a class="bk-goal" href="' + href(b) + '"><b>Sharper thinking</b><span>School quizzes and interviews. Start with the method.</span></a><a class="bk-goal" href="' + href(b) + '"><b>Competitive exams</b><span>Practice sets, a boss puzzle per chapter and mock tests.</span></a><a class="bk-goal" href="' + href(b) + '"><b>Placement tests</b><span>Logic rounds and company-style puzzle sets.</span></a></div></section>'
    + '<section class="bk-sec" id="bk-lib"><h2>The books</h2><div class="bk-grid">' + BOOKS.map(card).join("") + "</div></section>"
    + carousel(b)
    + '<section class="bk-sec"><h2>Why these books</h2><div class="bk-cols">' + b.why.map((w) => '<div class="bk-box"><h3>' + eh(w[0]) + "</h3><p>" + eh(w[1]) + "</p></div>").join("") + "</div></section>"
    + faq(b)
    + '<p class="bk-meta" style="margin:18px 0">Want a note when the next book arrives? <a class="bk-link" href="#about">Join the channels or leave your email</a>.</p></div>';
}

function product(slug){
  const b = find(slug);
  if (!b || b.status !== "sale") return '<div class="bk"><p class="bk-crumb"><a href="#books">← All books</a></p><h1>Book not found</h1><p><a class="btn" href="#books">See the books</a></p></div>';
  const g = b.gallery, others = BOOKS.filter((x) => x.slug !== b.slug);
  return '<div class="bk"><p class="bk-crumb"><a href="#books">Books</a> › ' + eh(b.title) + "</p>"
    + '<div class="bk-prod"><div class="bk-gal" id="bkgal" data-i="0" data-slug="' + eh(b.slug) + '"><div class="bk-gmain"><button class="bk-arr prev" type="button" data-g="-1" aria-label="Previous image">‹</button><img id="bkgi" src="' + b.cover + '" alt="' + eh(b.title + " book cover") + '" width="600" height="852"><button class="bk-arr next" type="button" data-g="1" aria-label="Next image">›</button><span class="bk-cnt" id="bkgc">1 / ' + (g.length + 1) + "</span></div>"
    + '<div class="bk-thumbs">' + [{ src: b.cover, alt: "Book cover" }].concat(g).map((p, i) => '<button type="button" data-gi="' + i + '" aria-label="Show image ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + '><img src="' + p.src + '" alt="" loading="lazy" width="62" height="88"></button>').join("") + "</div></div>"
    + '<div class="bk-info"><h1>' + eh(b.title) + '</h1><p class="sub">' + eh(b.sub) + "</p>" + pills(b) + '<div class="pr">' + priceHtml(b) + "</div>"
    + '<div class="bk-more" data-open="0"><p>' + eh(b.lead) + "</p>" + b.more.map((m) => '<p class="x">' + eh(m) + "</p>").join("") + '<button type="button" data-more>View more</button></div>'
    + '<div class="bk-btns">' + buyBtns(b, false) + '</div><p class="bk-meta" style="margin-top:10px">' + (b.deliver || "Digital book. Instant download of the PDF and the EPUB after payment.") + '</p></div></div>'
    + '<section class="bk-sec"><div class="bk-glance">' + b.stats.map((s) => "<div><b>" + eh(s[0]) + "</b><span>" + eh(s[1]) + "</span></div>").join("") + "</div></section>"
    + '<section class="bk-sec"><h2>Why choose this book</h2><div class="bk-cols">' + b.why.map((w) => '<div class="bk-box"><h3>' + eh(w[0]) + "</h3><p>" + eh(w[1]) + "</p></div>").join("") + "</div></section>"
    + '<section class="bk-sec"><div class="bk-cols"><div><h2>Who is it for</h2>' + list(b.who) + "</div><div><h2>What you will learn</h2>" + list(b.learn) + "</div></div></section>"
    + '<section class="bk-sec"><h2>Book details</h2><table class="bk-table"><tbody>' + b.details.map((d) => "<tr><th>" + eh(d[0]) + "</th><td>" + eh(d[1]) + "</td></tr>").join("") + "</tbody></table></section>"
    + '<section class="bk-sec"><h2>Inside the book</h2><ol class="bk-toc">' + b.inside.map((c) => "<li><span>" + (c[0] ? "Chapter " + c[0] + " · " : "") + eh(c[1]) + "</span><span>p. " + c[2] + "</span></li>").join("") + "</ol></section>"
    + carousel(b) + faq(b)
    + (others.length ? '<section class="bk-sec"><h2>You may also like</h2><div class="bk-grid">' + others.map(card).join("") + "</div></section>" : "")
    + '<div class="bk-sticky" aria-label="Add to cart"><div class="in"><div><b>' + eh(b.title) + "</b><small>" + R(b.price || BOOKP.price) + ' + tax</small></div>' + (b.buy === false ? '<span class="btn sm off" aria-disabled="true">Coming soon</span>' : '<button class="btn sm" type="button" data-addcart="' + b.id + '">Add to cart</button>') + '</div></div></div>';
}

// ---- interactions (one delegated handler; works after every re-render)
function setGal(i){
  const gal = document.getElementById("bkgal"); if (!gal) return; const b = find(gal.dataset.slug) || BOOKS[0]; const all = [{ src: b.cover, alt: b.title + " book cover" }].concat(b.gallery);
  i = (i + all.length) % all.length; gal.dataset.i = i; const im = document.getElementById("bkgi"); im.src = all[i].src; im.alt = all[i].alt;
  document.getElementById("bkgc").textContent = (i + 1) + " / " + all.length; gal.querySelectorAll("[data-gi]").forEach((t) => t.setAttribute("aria-current", +t.dataset.gi === i ? "true" : "false"));
}
document.addEventListener("click", (e) => {
  const t = e.target.closest && e.target.closest("[data-g],[data-gi],[data-car],[data-more],[data-scroll]"); if (!t) return;
  const gal = document.getElementById("bkgal");
  if (t.dataset.g && gal) setGal(+gal.dataset.i + +t.dataset.g);
  else if (t.dataset.gi != null && gal) setGal(+t.dataset.gi);
  else if (t.dataset.car) { const c = document.getElementById("bkcar"); if (c) c.scrollBy({ left: +t.dataset.car * Math.max(260, c.clientWidth * 0.7), behavior: "smooth" }); }
  else if (t.hasAttribute("data-more")) { const m = t.closest(".bk-more"); const open = m.dataset.open === "1"; m.dataset.open = open ? "0" : "1"; t.textContent = open ? "View more" : "View less"; }
  else if (t.dataset.scroll) { const el = document.getElementById(t.dataset.scroll); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
});
document.addEventListener("keydown", (e) => { const gal = document.getElementById("bkgal"); if (!gal || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ""))) return; if (e.key === "ArrowLeft") setGal(+gal.dataset.i - 1); if (e.key === "ArrowRight") setGal(+gal.dataset.i + 1); });

window.DDBOOK = { store, grid, product, BOOKS, thumb: (id) => id === "reasoning" ? IMG + "cover.webp" : id === "jungle" ? "img/books/dadas-jungle-logic/cover.webp" : "img/jigsaw/mystery-house-sm.webp" };
})();
