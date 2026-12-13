/* ============ SHARED CMS DATA STORE (Website + Admin Panel) ============ */
(function (global) {
  const STORAGE_KEY = "voboghure_cms_state_v3";

  function buildDefaults() {
    const hasImg = typeof IMG !== "undefined";
    const inset = hasImg && Array.isArray(IMG.inset) ? IMG.inset : [];
    const posters = hasImg && Array.isArray(IMG.poster) ? IMG.poster : [];

    return {
      pin: "1234",
      config: {
        brand: "ভবঘুরে ট্রাভেল গ্রুপ",
        heroBadge: "🇧🇩 Domestic Tours in Bangladesh",
        heroTitle: "চলুন, ঘুরে আসি",
        heroHighlight: "বাংলার সৌন্দর্যে!",
        heroSub: "Discover the Beauty of Bangladesh — Explore · Experience · Enjoy",
        heroDesc: "আপনার পরবর্তী ভ্রমণ হোক আরও সুন্দর, নিরাপদ ও স্মরণীয়। পাহাড়, সমুদ্র, চা-বাগান ও বনের পথে আমাদের সাথে আরামদায়ক গ্রুপ ও ফ্যামিলি ট্যুর।",
        whatsapp: "8801715877793",
        phones: ["01715-877793", "01919-548665", "01614-302528"],
        email: "voboghuretravelgroup@gmail.com",
        address: "Housing Staff Quarter Mosque Market (2nd Floor), Opposite of Police Fari, Mirpur-14, Dhaka-1206",
        facebook: "https://www.facebook.com/profile.php?id=100092451120545"
      },
      destinations: [
        { id: "D1", n: "Cox's Bazar", bn: "কক্সবাজার", e: "🏖️", cat: "sea", img: "images/coxs-bazar.jpg", d: "World's longest natural sea beach. | বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্র সৈকত।" },
        { id: "D2", n: "Sajek Valley", bn: "সাজেক ভ্যালি", e: "☁️", cat: "hill", img: "images/sajek-valley.jpg", d: "The kingdom of clouds. | মেঘের রাজ্যে এক স্বপ্নময় সকাল।" },
        { id: "D3", n: "Saint Martin", bn: "সেন্ট মার্টিন", e: "🐚", cat: "sea", img: "images/saint-martin.jpg", d: "Coral island in the Bay of Bengal. | বঙ্গোপসাগরের একমাত্র প্রবাল দ্বীপ।" },
        { id: "D4", n: "Bandarban", bn: "বান্দরবান", e: "⛰️", cat: "hill", img: "images/bandarban.jpg", d: "Hills, waterfalls & tribal culture. | পাহাড়, ঝর্ণা ও আদিবাসী সংস্কৃতি।" },
        { id: "D5", n: "Jaflong", bn: "জাফলং", e: "💧", cat: "hill", img: inset[0] || "images/sylhet.jpg", d: "Crystal rivers by the Khasi hills. | খাসিয়া পাহাড়ের কোলে স্বচ্ছ নদী।" },
        { id: "D6", n: "Bholaganj", bn: "ভোলাগঞ্জ ও সাদাপাথর", e: "🪨", cat: "hill", img: inset[1] || "images/sylhet.jpg", d: "White-stone river bank. | সাদা পাথরের নদীতীর ও সবুজ পাহাড়।" },
        { id: "D7", n: "Sundarbans", bn: "সুন্দরবন", e: "🐅", cat: "nature", img: inset[2] || "images/sreemangal.jpg", d: "Largest mangrove forest on Earth. | বিশ্বের বৃহত্তম ম্যানগ্রোভ বন।" },
        { id: "D8", n: "Sitakunda", bn: "সীতাকুণ্ড", e: "⛰️", cat: "hill", img: inset[3] || "images/bandarban.jpg", d: "Hills, forest & Chattogram views. | সবুজ পাহাড় ও প্রকৃতির মাঝে একদিন।" },
        { id: "D9", n: "Sylhet", bn: "সিলেট", e: "🍃", cat: "nature", img: "images/sylhet.jpg", d: "Land of two leaves and a bud. | সবুজ চা-বাগান ও ঝর্ণার শহর।" },
        { id: "D10", n: "Sreemangal", bn: "শ্রীমঙ্গল", e: "🍵", cat: "nature", img: "images/sreemangal.jpg", d: "Tea capital of Bangladesh. | বাংলাদেশের চায়ের রাজধানী।" },
        { id: "D11", n: "Tanguar Haor", bn: "টাঙ্গুয়ার হাওর", e: "🦆", cat: "sea", img: "images/tanguar-haor.jpg", d: "Wetland paradise of birds. | পাখি ও জলের অপূর্ব হাওর।" },
        { id: "D12", n: "Rangamati", bn: "রাঙ্গামাটি", e: "🛶", cat: "hill", img: "images/rangamati.jpg", d: "Kaptai Lake and hanging bridge. | কাপ্তাই লেক ও ঝুলন্ত সেতু।" },
        { id: "D13", n: "Kuakata", bn: "কুয়াকাটা", e: "🌅", cat: "sea", img: "images/kuakata.jpg", d: "Sunrise & sunset from one beach. | একই সৈকতে সূর্যোদয় ও সূর্যাস্ত।" },
        { id: "D14", n: "Nafakhum", bn: "নাফাখুম", e: "🌊", cat: "hill", img: "images/nafakhum.jpg", d: "Bangladesh's Niagara of Bandarban. | বান্দরবানের দুর্গম জলপ্রপাত।" }
      ],
      packages: [
        { id: "P1", type: "day", dest: "জাফলং", days: "ডে ট্যুর", dates: "১৫ ও ১৭ ডিসেম্বর", date: "2026-12-15", price: 1600, img: inset[0] || "images/sylhet.jpg", hl: ["পিয়াইন নদী ও খাসিয়া পাহাড়ের ভিউ", "স্বচ্ছ পাথরের নদীতে ভ্রমণ", "বাস যাতায়াত ও অভিজ্ঞ গাইড"] },
        { id: "P2", type: "day", dest: "ভোলাগঞ্জ ও সাদাপাথর", days: "ডে ট্যুর", dates: "১৫ ও ১৭ ডিসেম্বর", date: "2026-12-15", price: 1600, img: inset[1] || "images/sylhet.jpg", hl: ["সাদাপাথরের নদীতীর ও নৌকা ভ্রমণ", "সবুজ পাহাড় ও স্বচ্ছ জলধারা", "সকাল-দুপুরের খাবার ও গ্রুপ গাইড"] },
        { id: "P3", type: "day", dest: "সুন্দরবন", days: "ডে-লং ট্যুর", dates: "১৫ ও ১৭ ডিসেম্বর", date: "2026-12-15", price: 1600, img: inset[2] || "images/sreemangal.jpg", hl: ["ম্যানগ্রোভ বন ও বন্যপ্রাণী দর্শন", "নদী ক্রুজ ও করমজল ভ্রমণ", "সব খাবার ও বন বিভাগের অনুমতিসহ"] },
        { id: "P4", type: "day", dest: "সীতাকুণ্ড", days: "ডে-লং ট্যুর", dates: "১৫ ও ১৭ ডিসেম্বর", date: "2026-12-15", price: 1300, img: inset[3] || "images/bandarban.jpg", hl: ["চন্দ্রনাথ পাহাড় ও গুলিয়াখালী বিচ", "খইয়াছড়া ঝর্ণা ট্রেকিং", "যাতায়াত, খাবার ও গ্রুপ হোস্ট"] },
        { id: "P5", type: "multi", dest: "কক্সবাজার", days: "৩ দিন / ২ রাত", dates: "প্রতি বৃহস্পতিবার রাত", date: "2026-12-17", price: 5500, img: "images/coxs-bazar.jpg", hl: ["ইনানী, মেরিন ড্রাইভ ও হিমছড়ি", "মানসম্মত বিচ-ভিউ হোটেল", "ঢাকা–কক্সবাজার আসা-যাওয়া বাস ও খাবার"] },
        { id: "P6", type: "multi", dest: "সাজেক ভ্যালি", days: "৩ দিন / ২ রাত", dates: "প্রতি বৃহস্পতিবার রাত", date: "2026-12-17", price: 5800, img: "images/sajek-valley.jpg", hl: ["মেঘ-ভিউ ইকো রিসোর্টে থাকা", "চান্দের গাড়ি ও কংলাক পাড়া ট্রেক", "আলুটিলা গুহা ও রিসাং ঝর্ণা"] },
        { id: "P7", type: "multi", dest: "সেন্ট মার্টিন", days: "৩ দিন / ২ রাত", dates: "প্রতি বৃহস্পতিবার রাত", date: "2026-12-17", price: 6500, img: "images/saint-martin.jpg", hl: ["ক্রুজ শিপের আসা-যাওয়ার টিকেট", "বিচ রিসোর্ট ও বারবিকিউ ডিনার", "ছেঁড়া দ্বীপ প্রবাল ভ্রমণ"] },
        { id: "P8", type: "multi", dest: "বান্দরবান", days: "৩ দিন / ২ রাত", dates: "প্রতি বৃহস্পতিবার রাত", date: "2026-12-17", price: 5900, img: "images/bandarban.jpg", hl: ["নীলগিরি, নীলাচল ও চিম্বুক পাহাড়", "শৈলপ্রপাত ও স্বর্ণমন্দির ভ্রমণ", "৪x৪ চান্দের গাড়ি ও হিল রিসোর্ট"] },
        { id: "P9", type: "multi", dest: "সিলেট ও শ্রীমঙ্গল", days: "২ দিন / ১ রাত", dates: "প্রতি শুক্রবার", date: "2026-12-18", price: 4200, img: "images/sylhet.jpg", hl: ["লাউয়াছড়া বন ও মাধবপুর লেক", "সাত রঙের চা ও চা-বাগান ভ্রমণ", "হোটেল, যাতায়াত ও সব খাবার"] },
        { id: "P10", type: "multi", dest: "টাঙ্গুয়ার হাওর", days: "২ দিন / ১ রাত", dates: "প্রতি শুক্রবার", date: "2026-12-18", price: 4800, img: "images/tanguar-haor.jpg", hl: ["প্রিমিয়াম কাঠের হাউসবোটে থাকা", "নীলাদ্রি লেক, শিমুল বাগান ও বারিক্কা টিলা", "হাওরের তাজা মাছ ও সন্ধ্যার আড্ডা"] },
        { id: "P11", type: "multi", dest: "রাঙ্গামাটি", days: "২ দিন / ১ রাত", dates: "প্রতি শুক্রবার", date: "2026-12-18", price: 3800, img: "images/rangamati.jpg", hl: ["কাপ্তাই লেকে রিজার্ভ বোট ভ্রমণ", "ঝুলন্ত সেতু ও শুভলং ঝর্ণা", "পলওয়েল পার্ক ও লেকসাইড হোটেল"] },
        { id: "P12", type: "multi", dest: "কুয়াকাটা", days: "২ দিন / ১ রাত", dates: "প্রতি শুক্রবার", date: "2026-12-18", price: 4000, img: "images/kuakata.jpg", hl: ["একই সৈকতে সূর্যোদয় ও সূর্যাস্ত", "ফাতরার চর ও লাল কাঁকড়ার দ্বীপ", "এসি বাস/লঞ্চ ও মানসম্মত হোটেল"] }
      ],
      posters: posters.map((u, i) => ({
        id: "PS" + (i + 1),
        title: `ট্যুর পোস্টার #${i + 1}`,
        img: u,
        pkgId: `P${i + 1}`
      })),
      gallery: [
        ...(hasImg && IMG.team ? [{ id: "G0", label: "Our Happy Travellers", img: IMG.team }] : [])
      ],
      reviews: [
        { id: "R1", author: "তানভীর আহমেদ · সাজেক ট্যুর", text: "অসাধারণ আয়োজন! কটেজের ভিউ, খাবার আর চান্দের গাড়ির জার্নি সবকিছু সময়মতো ছিল। গাইড ভাইয়ারা খুবই আন্তরিক ছিলেন।" },
        { id: "R2", author: "Nusrat Jahan · Sylhet & Jaflong", text: "Smooth journey, clean transport, and great value for money. Felt completely safe traveling with family." },
        { id: "R3", author: "রাফিউজ্জামান · কক্সবাজার ও সেন্ট মার্টিন", text: "পরিবার নিয়ে গিয়েছিলাম, বিচ-ভিউ হোটেল আর বারবিকিউ ডিনার দারুণ ছিল। আগামী শীতে আবার যাব ইনশাআল্লাহ।" },
        { id: "R4", author: "মেহেদী হাসান · ভোলাগঞ্জ সাদাপাথর", text: "মাত্র ১৬০০ টাকায় এত সুন্দর ডে ট্যুর আশা করিনি! সকালের নাস্তা থেকে শুরু করে নৌকা ভ্রমণ—সবই ছিল পারফেক্ট।" },
        { id: "R5", author: "Farhana Islam · Tanguar Haor", text: "Houseboat experience was magical! Fresh food, sunset over Meghalaya hills, and zero hassle from start to finish." },
        { id: "R6", author: "সাব্বির হোসেন · বান্দরবান নীলগিরি", text: "বন্ধুদের নিয়ে গ্রুপ ট্যুর করেছিলাম। কোনো হিডেন কস্ট ছিল না এবং প্রতিটি স্পট আরাম করে ঘুরেছি।" }
      ],
      faqs: [
        { id: "F1", q: "কীভাবে বুকিং কনফার্ম করবো?", a: "উপরের বা নিচের বুকিং ফর্ম পূরণ করে পাঠালেই আপনার তথ্য সরাসরি আমাদের WhatsApp-এ চলে যাবে। এরপর সামান্য বুকিং মানি জমা দিয়ে সিট কনফার্ম করতে পারবেন।" },
        { id: "F2", q: "পেমেন্ট করার মাধ্যম কী কী?", a: "bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারের মাধ্যমে সহজেই বুকিং মানি পরিশোধ করা যায়। কনফার্মেশনের পর ডিজিটাল রসিদ দেওয়া হয়।" },
        { id: "F3", q: "ট্যুর বাতিল করলে রিফান্ড নীতি কী?", a: "যাত্রার কমপক্ষে ৫ দিন আগে জানালে পরবর্তী ট্যুরে সিট অ্যাডজাস্ট অথবা নিয়ম অনুযায়ী রিফান্ড সুবিধা পাওয়া যায়।" },
        { id: "F4", q: "প্যাকেজের মধ্যে কি খাবার ও হোটেল অন্তর্ভুক্ত?", a: "হ্যাঁ, প্রতিটি প্যাকেজে উল্লেখিত অনুযায়ী যাতায়াত, হোটেল/রিসোর্ট, প্রধান খাবার ও লোকাল ট্রান্সপোর্ট অন্তর্ভুক্ত থাকে।" },
        { id: "F5", q: "পরিবার ও নারী ভ্রমণকারীদের জন্য কি আলাদা নিরাপত্তা থাকে?", a: "অবশ্যই। আমাদের প্রতিটি গ্রুপ ট্যুরে অভিজ্ঞ হোস্ট ও পরিবার-বান্ধব রুম ব্যবস্থাপনা নিশ্চিত করা হয়।" },
        { id: "F6", q: "অফিস বা বন্ধুদের জন্য কাস্টম গ্রুপ ট্যুর করা যাবে?", a: "হ্যাঁ! ১০+ জনের যেকোনো কর্পোরেট, ইউনিভার্সিটি বা ফ্যামিলি গ্রুপের জন্য আপনার পছন্দের তারিখ ও বাজেটে কাস্টম প্যাকেজ তৈরি করে দিই।" }
      ]
    };
  }

  function load() {
    const def = buildDefaults();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const saved = JSON.parse(raw);
      return {
        pin: saved.pin || def.pin,
        config: { ...def.config, ...(saved.config || {}) },
        destinations: Array.isArray(saved.destinations) ? saved.destinations : def.destinations,
        packages: Array.isArray(saved.packages) ? saved.packages : def.packages,
        posters: Array.isArray(saved.posters) ? saved.posters : def.posters,
        gallery: Array.isArray(saved.gallery) ? saved.gallery : def.gallery,
        reviews: Array.isArray(saved.reviews) ? saved.reviews : def.reviews,
        faqs: Array.isArray(saved.faqs) ? saved.faqs : def.faqs
      };
    } catch {
      return def;
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: "Storage limit reached — try smaller images." };
    }
  }

  function reset() {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    return buildDefaults();
  }

  function compressImage(file, maxW = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  global.CMS = { STORAGE_KEY, load, save, reset, buildDefaults, compressImage };
})(window);
