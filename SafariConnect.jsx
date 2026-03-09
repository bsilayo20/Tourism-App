import { useState, useEffect, useRef } from "react";

// ============================================================
// DATA
// ============================================================
const LISTINGS = [
  { id: 1, category: "hotels", name: "Serengeti Luxury Lodge", location: "Serengeti, Tanzania", rating: 4.9, reviews: 312, price: 250000, currency: "TZS", unit: "usiku", image: "🏕️", badge: "Top Pick", contact: "+255712000001", desc: "Lodge ya kifahari katikati ya Serengeti. Unaweza kuona wanyama moja kwa moja kutoka balcony yako. Chakula cha asubuhi kimetolewa.", amenities: ["WiFi", "Pool", "Breakfast", "AC", "Parking"], agency: "Savanna Stays", featured: true, promoted: true },
  { id: 2, category: "hotels", name: "Zanzibar Beach Resort", location: "Nungwi, Zanzibar", rating: 4.8, reviews: 540, price: 380000, currency: "TZS", unit: "usiku", image: "🌴", badge: "Luxury", contact: "+255717000006", desc: "Resort ya bahari yenye bwawa la kuogelea, migahawa miwili, na spa kamili. Pwani ya Nungwi iko umbali wa hatua 50 tu.", amenities: ["Beach", "Spa", "Pool", "Restaurant", "WiFi"], agency: "Ocean Blue Hotels", featured: true, promoted: false },
  { id: 3, category: "hotels", name: "Arusha Coffee Lodge", location: "Arusha, Tanzania", rating: 4.7, reviews: 198, price: 180000, currency: "TZS", unit: "usiku", image: "☕", badge: "Verified", contact: "+255720000003", desc: "Lodge nzuri iliyojengwa kati ya mashamba ya kahawa. Mazingira ya amani, chakula cha nyumbani, karibu na mlango wa safari.", amenities: ["WiFi", "Garden", "Breakfast", "Bar"], agency: "Highland Stays", featured: false, promoted: true },
  { id: 4, category: "food", name: "Mama Africa Restaurant", location: "Stone Town, Zanzibar", rating: 4.7, reviews: 189, price: 30000, currency: "TZS", unit: "kwa mtu", image: "🍛", badge: "Popular", contact: "+255713000002", desc: "Chakula cha Kiswahili cha asili. Samaki wa kupika kwa njia ya jadi, pilipili, nazi, na viungo vya Zanzibar. Mandhari ya bahari.", amenities: ["Sea View", "Vegetarian", "Halal", "Takeaway"], agency: null, featured: true, promoted: false },
  { id: 5, category: "food", name: "Swahili Street Food Tour", location: "Dar es Salaam", rating: 4.5, reviews: 133, price: 25000, currency: "TZS", unit: "kwa mtu", image: "🍢", badge: "Trending", contact: "+255719000008", desc: "Ziara ya chakula cha barabarani – uchungu, mishkaki, urojo, zangu mchanganyiko. Mwongofu atakupeleka vituo 8 vya chakula bora.", amenities: ["Guide Included", "2 Hours", "Evening Only"], agency: "Taste TZ Tours", featured: false, promoted: true },
  { id: 6, category: "food", name: "Kilimanjaro Rooftop Grill", location: "Moshi, Tanzania", rating: 4.6, reviews: 97, price: 45000, currency: "TZS", unit: "kwa mtu", image: "🥩", badge: "New", contact: "+255721000009", desc: "Nyama ya ng'ombe wa Tanzania, fish ya Ziwa Victoria, na chips tele. Mandhari ya Kilimanjaro usiku ni ya kipekee kabisa.", amenities: ["Rooftop", "BBQ", "Bar", "Mountain View"], agency: null, featured: true, promoted: false },
  { id: 7, category: "transport", name: "Kilimanjaro Shuttles", location: "Arusha → Moshi", rating: 4.8, reviews: 422, price: 20000, currency: "TZS", unit: "kwa mtu", image: "🚌", badge: "Verified", contact: "+255714000003", desc: "Shuttle salama ya asubuhi na jioni kati ya Arusha na Moshi. Magari mapya, AC, na madereva wenye uzoefu wa zaidi ya miaka 10.", amenities: ["AC", "Daily Trips", "Door to Door", "WiFi"], agency: "Swift Transfers", featured: true, promoted: true },
  { id: 8, category: "transport", name: "Zanzibar Island Transfers", location: "Unguja, Zanzibar", rating: 4.7, reviews: 205, price: 35000, currency: "TZS", unit: "kwa safari", image: "🛺", badge: "Popular", contact: "+255722000010", desc: "Usafiri kutoka uwanja wa ndege au ferry port hadi hoteli yoyote Zanzibar. Tunapatikana saa 24, na watoto ni bure.", amenities: ["24/7", "Kids Free", "Meet & Greet", "AC"], agency: "Island Rides", featured: false, promoted: false },
  { id: 9, category: "entertainment", name: "Maasai Cultural Show", location: "Ngorongoro, Tanzania", rating: 4.6, reviews: 78, price: 30000, currency: "TZS", unit: "kwa mtu", image: "🥁", badge: "Must See", contact: "+255716000005", desc: "Tembelea kijiji cha Maasai halisi. Ngoma, mavazi ya jadi, nywele za Maasai, na mwongofu atakuelezea historia yao.", amenities: ["Guide", "Photos OK", "2 Hours", "Souvenir Shop"], agency: "Culture Connect", featured: true, promoted: false },
  { id: 10, category: "entertainment", name: "Snorkeling at Mnemba Atoll", location: "Zanzibar, Tanzania", rating: 5.0, reviews: 310, price: 80000, currency: "TZS", unit: "kwa mtu", image: "🤿", badge: "Best Value", contact: "+255723000011", desc: "Matumbawe mazuri zaidi Afrika Mashariki! Ona kasa, samaki wa rangi mia, na dolphins. Vifaa vyote vimetolewa.", amenities: ["Equipment", "Boat", "Lunch", "Guide"], agency: "Blue Dive Zanzibar", featured: true, promoted: true },
  { id: 11, category: "packages", name: "7-Day Kilimanjaro Trek", location: "Kilimanjaro, Tanzania", rating: 5.0, reviews: 95, price: 1200, currency: "USD", unit: "kwa mtu", image: "⛰️", badge: "Best Value", contact: "+255715000004", desc: "Panda Kilimanjaro kwa njia ya Machame (7 siku). Package inajumuisha mwongofu, vibeba, chakula chote, na malazi ya hema.", amenities: ["Guide", "Porters", "All Meals", "Permits", "Insurance"], agency: "Summit Adventures", featured: true, promoted: true },
  { id: 12, category: "packages", name: "Classic Tanzania Safari", location: "Serengeti + Ngorongoro", rating: 4.9, reviews: 210, price: 1800, currency: "USD", unit: "kwa mtu", image: "🦁", badge: "Top Pick", contact: "+255718000007", desc: "Safari ya siku 5 – Serengeti, Ngorongoro, Tarangire. Malazi ya tented camp, game drives asubuhi na jioni, pilot briefing.", amenities: ["4x4 Vehicle", "Tented Camp", "All Meals", "Guide", "Park Fees"], agency: "Savanna Tours", featured: true, promoted: false },
  { id: 13, category: "packages", name: "Zanzibar Honeymoon Package", location: "Zanzibar", rating: 4.8, reviews: 143, price: 2200, currency: "USD", unit: "kwa watu 2", image: "🏖️", badge: "Luxury", contact: "+255724000012", desc: "Siku 7 za starehe – villa ya private, chakula cha asubuhi, spa, snorkeling, sunset cruise, na chakula maalum cha usiku.", amenities: ["Private Villa", "Spa", "Cruise", "Snorkeling", "Breakfast"], agency: "Blue Ocean Travel", featured: true, promoted: true },
];

const PACKAGES = [
  { id: 1, title: "Classic Tanzania Safari", agency: "Savanna Tours", duration: "5 siku / 4 usiku", price: "USD 1,800", rating: 4.9, image: "🦁", includes: ["Malazi ya Tented Camp", "Chakula chote 3x siku", "Gari la 4x4 la kibinafsi", "Mwongofu mtaalamu", "Fees za mbuga"] },
  { id: 2, title: "Zanzibar Honeymoon", agency: "Blue Ocean Travel", duration: "7 siku / 6 usiku", price: "USD 2,200", rating: 4.8, image: "🏖️", includes: ["Villa ya private pwani", "Breakfast + Dinner", "Spa treatments", "Snorkeling trip", "Sunset dhow cruise"] },
  { id: 3, title: "Kilimanjaro + Serengeti", agency: "Summit Adventures", duration: "12 siku / 11 usiku", price: "USD 3,500", rating: 5.0, image: "🏔️", includes: ["Malazi yote", "Chakula chote", "Usafiri wote", "Mwongofu maalum", "Insurance kamili"] },
  { id: 4, title: "Family Safari Adventure", agency: "Kidsafari TZ", duration: "6 siku / 5 usiku", price: "USD 2,800", rating: 4.7, image: "🐘", includes: ["Family lodge", "Chakula cha watoto", "Game drives salama", "Cultural activities", "Park fees"] },
];

const REVIEWS_DATA = {
  1: [{ user: "Sarah K.", flag: "🇬🇧", rating: 5, text: "Absolutely magical! Woke up to elephants walking past our cabin.", date: "Feb 2025" }, { user: "Ahmed M.", flag: "🇸🇦", rating: 5, text: "Best lodge in Serengeti, staff are incredibly friendly.", date: "Jan 2025" }],
  2: [{ user: "Julia R.", flag: "🇩🇪", rating: 5, text: "Perfect beach resort. The spa was world-class!", date: "Mar 2025" }],
  11: [{ user: "Mike T.", flag: "🇺🇸", rating: 5, text: "Made it to Uhuru Peak! Best experience of my life.", date: "Feb 2025" }, { user: "Priya S.", flag: "🇮🇳", rating: 5, text: "Guides were incredible. Very safe and professional.", date: "Jan 2025" }],
};

const BADGE_COLORS = { "Top Pick": "#FF6B35", Popular: "#2EC4B6", Verified: "#06D6A0", "Best Value": "#8338EC", "Must See": "#FB8500", Luxury: "#E63946", New: "#3A86FF", Trending: "#FFBE0B" };

const CATEGORIES = [
  { id: "all", icon: "🌍", label: "Zote" },
  { id: "hotels", icon: "🏨", label: "Malazi" },
  { id: "food", icon: "🍽️", label: "Chakula" },
  { id: "transport", icon: "🚐", label: "Usafiri" },
  { id: "packages", icon: "🗺️", label: "Vifurushi" },
  { id: "entertainment", icon: "🎭", label: "Burudani" },
];

const ADMIN_SUBMISSIONS = [
  { id: 1, business: "Sunset View Hotel", owner: "John Mwangi", type: "hotels", status: "pending", submitted: "2025-03-01", image: "🏨", description: "Hoteli mpya Arusha, vyumba 40, bwawa la kuogelea" },
  { id: 2, business: "Spice Route Restaurant", owner: "Fatuma Ali", type: "food", status: "pending", submitted: "2025-03-03", image: "🌶️", description: "Mgahawa wa Kiswahili, Stone Town, uwezo wa watu 80" },
  { id: 3, business: "Coastal Transfers", owner: "Peter Kimani", type: "transport", status: "approved", submitted: "2025-02-28", image: "🚐", description: "Usafiri Mombasa-Malindi, magari 5, daily trips" },
  { id: 4, business: "Mountain Base Camp", owner: "Grace Njoroge", type: "hotels", status: "rejected", submitted: "2025-02-25", image: "⛺", description: "Hema karibu na Kilimanjaro, uwezo watu 20" },
];

// ============================================================
// HELPERS
// ============================================================
const formatPrice = (p, cur, unit) => cur === "USD" ? `$${p.toLocaleString()}/${unit}` : `TZS ${p.toLocaleString()}/${unit}`;
const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;

// ============================================================
// COMPONENTS
// ============================================================
function StarRating({ rating, size = 12 }) {
  return (
    <span style={{ color: "#FFBE0B", fontSize: size }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function Badge({ label }) {
  return (
    <span style={{ background: BADGE_COLORS[label] || "#FF6B35", color: "#fff", fontSize: 9, fontWeight: 800, padding: "2px 7px", borderRadius: 10 }}>
      {label}
    </span>
  );
}

function ListingCard({ item, onSelect, saved, onToggleSave }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onSelect(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...S.card, transform: hovered ? "translateY(-3px)" : "none", boxShadow: hovered ? "0 12px 40px rgba(255,107,53,0.2)" : "0 2px 12px rgba(0,0,0,0.3)", cursor: "pointer", transition: "all 0.2s" }}
    >
      <div style={S.cardImg}>
        <span style={{ fontSize: 36 }}>{item.image}</span>
        {item.promoted && <span style={{ position: "absolute", top: 6, left: 6, background: "linear-gradient(135deg,#FFBE0B,#FF6B35)", color: "#fff", fontSize: 8, fontWeight: 800, padding: "2px 6px", borderRadius: 8 }}>⚡ PROMOTED</span>}
        <span style={{ position: "absolute", bottom: 6, left: 6 }}><Badge label={item.badge} /></span>
        <span style={{ position: "absolute", top: 6, right: 6, cursor: "pointer", fontSize: 16 }} onClick={e => { e.stopPropagation(); onToggleSave(item.id); }}>
          {saved ? "❤️" : "🤍"}
        </span>
      </div>
      <div style={S.cardBody}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.3, marginBottom: 2 }}>{item.name}</div>
        <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>📍 {item.location}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <StarRating rating={item.rating} />
            <span style={{ fontSize: 9, color: "#94a3b8" }}>({item.reviews})</span>
          </div>
          <span style={{ fontSize: 10, color: "#2EC4B6", fontWeight: 800 }}>{formatPrice(item.price, item.currency, item.unit)}</span>
        </div>
      </div>
    </div>
  );
}

function ListingModal({ item, onClose, saved, onToggleSave }) {
  const [tab, setTab] = useState("info");
  const reviews = REVIEWS_DATA[item.id] || [];
  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={{ ...S.modal, maxHeight: "85vh", overflow: "hidden", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div style={{ fontSize: 48 }}>{item.image}</div>
          <button onClick={onClose} style={S.closeBtn}>✕</button>
        </div>
        <div style={{ marginBottom: 4 }}><Badge label={item.badge} /></div>
        <div style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 2 }}>{item.name}</div>
        <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 6 }}>📍 {item.location}</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          {["info", "reviews", "contact"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ ...S.tabBtn, background: tab === t ? "#FF6B35" : "#1e293b", color: tab === t ? "#fff" : "#94a3b8" }}>
              {t === "info" ? "📋 Info" : t === "reviews" ? `⭐ Reviews (${reviews.length})` : "📞 Wasiliana"}
            </button>
          ))}
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          {tab === "info" && (
            <div>
              <p style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.7, marginBottom: 12 }}>{item.desc}</p>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#f1f5f9", marginBottom: 8 }}>Vifaa / Huduma:</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                {item.amenities.map(a => <span key={a} style={{ background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", fontSize: 10, padding: "4px 10px", borderRadius: 20 }}>✓ {a}</span>)}
              </div>
              {item.agency && <div style={{ fontSize: 11, color: "#64748b" }}>🏢 Kampuni: <span style={{ color: "#2EC4B6" }}>{item.agency}</span></div>}
              <div style={{ fontSize: 16, fontWeight: 900, color: "#FF6B35", marginTop: 10 }}>{formatPrice(item.price, item.currency, item.unit)}</div>
            </div>
          )}
          {tab === "reviews" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, background: "#1e293b", borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: "#FFBE0B" }}>{item.rating}</div>
                <div>
                  <StarRating rating={item.rating} size={16} />
                  <div style={{ fontSize: 11, color: "#64748b" }}>{item.reviews} reviews</div>
                </div>
              </div>
              {reviews.length === 0 ? <div style={{ color: "#64748b", fontSize: 12 }}>Bado hakuna reviews.</div> :
                reviews.map((r, i) => (
                  <div key={i} style={{ background: "#1e293b", borderRadius: 14, padding: 12, marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#f1f5f9" }}>{r.flag} {r.user}</span>
                      <span style={{ fontSize: 10, color: "#64748b" }}>{r.date}</span>
                    </div>
                    <StarRating rating={r.rating} />
                    <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 4, lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                ))
              }
            </div>
          )}
          {tab === "contact" && (
            <div>
              <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14, lineHeight: 1.7 }}>Wasiliana na {item.name} moja kwa moja kupitia njia zifuatazo:</div>
              <a href={`https://wa.me/${item.contact.replace(/\+/g, "").replace(/\s/g, "")}`} target="_blank" rel="noreferrer" style={S.whatsappBtn}>
                💬 WhatsApp — Ongea Sasa
              </a>
              <a href={`tel:${item.contact}`} style={S.callBtn}>
                📞 Piga Simu
              </a>
              <button style={S.saveFullBtn} onClick={() => onToggleSave(item.id)}>
                {saved ? "❤️ Imehifadhiwa" : "🤍 Hifadhi kwa Baadaye"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TOURIST APP
// ============================================================
function TouristApp({ onSwitchRole }) {
  const [tab, setTab] = useState("home");
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotif = (msg) => { setNotification(msg); setTimeout(() => setNotification(null), 2500); };

  const toggleSave = (id) => {
    setSaved(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);
    showNotif(saved.includes(id) ? "Imeondolewa kwenye orodha" : "❤️ Imehifadhiwa!");
  };

  const filtered = LISTINGS.filter(l => {
    const mc = cat === "all" || l.category === cat;
    const ms = l.name.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });

  const featured = LISTINGS.filter(l => l.featured).slice(0, 4);

  return (
    <div style={S.phone}>
      <div style={S.statusBar}>
        <span style={{ fontSize: 10, fontWeight: 800, color: "#f1f5f9" }}>9:41</span>
        <span style={{ fontSize: 10, color: "#f1f5f9" }}>●●● 🔋</span>
      </div>

      {notification && (
        <div style={{ position: "absolute", top: 60, left: "50%", transform: "translateX(-50%)", background: "#FF6B35", color: "#fff", padding: "8px 16px", borderRadius: 20, fontSize: 11, fontWeight: 700, zIndex: 999, whiteSpace: "nowrap", boxShadow: "0 4px 20px rgba(255,107,53,0.5)" }}>
          {notification}
        </div>
      )}

      <div style={S.screen}>
        {/* HOME */}
        {tab === "home" && (
          <div style={S.page}>
            <div style={S.header}>
              <div>
                <div style={S.appLogo}>🌍 SafariConnect</div>
                <div style={{ fontSize: 10, color: "#64748b" }}>Gundua Tanzania Nzuri</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onSwitchRole("business")} style={S.roleBtn} title="Business">🏢</button>
                <button onClick={() => setTab("profile")} style={S.roleBtn}>👤</button>
              </div>
            </div>

            {/* Search */}
            <div style={S.searchWrap}>
              <span>🔍</span>
              <input style={S.searchInput} placeholder="Tafuta malazi, safari, chakula..." value={search} onChange={e => setSearch(e.target.value)} />
              {search && <span style={{ cursor: "pointer", color: "#64748b" }} onClick={() => setSearch("")}>✕</span>}
            </div>

            {/* Hero */}
            <div style={S.hero}>
              <div style={{ position: "relative", zIndex: 2 }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", marginBottom: 4, letterSpacing: 2, textTransform: "uppercase" }}>Tanzania Inakusubiri</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: 6 }}>Safari ya<br />Ndoto Yako 🦁</div>
                <button style={S.heroBtn} onClick={() => setTab("packages")}>Angalia Vifurushi →</button>
              </div>
              <div style={{ fontSize: 42, position: "relative", zIndex: 2 }}>🌅</div>
            </div>

            {/* Categories */}
            <div style={S.secHeader}>
              <div style={S.secTitle}>Huduma</div>
            </div>
            <div style={S.catRow}>
              {CATEGORIES.map(c => (
                <div key={c.id} onClick={() => { setCat(c.id); setTab("explore"); }} style={{ ...S.catPill, background: cat === c.id && tab === "explore" ? "#FF6B35" : "#1e293b", color: "#fff" }}>
                  {c.icon} {c.label}
                </div>
              ))}
            </div>

            {/* Featured */}
            <div style={S.secHeader}>
              <div style={S.secTitle}>Vilivyoangaziwa ⚡</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 14px" }}>
              {featured.map(item => (
                <ListingCard key={item.id} item={item} onSelect={setSelected} saved={saved.includes(item.id)} onToggleSave={toggleSave} />
              ))}
            </div>

            {/* Packages preview */}
            <div style={S.secHeader}>
              <div style={S.secTitle}>Vifurushi Maarufu 🗺️</div>
              <button style={S.seeAll} onClick={() => setTab("packages")}>Zote →</button>
            </div>
            {PACKAGES.slice(0, 2).map(pkg => (
              <div key={pkg.id} style={S.pkgMini}>
                <span style={{ fontSize: 28 }}>{pkg.image}</span>
                <div style={{ flex: 1, paddingLeft: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#f1f5f9" }}>{pkg.title}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>⏱ {pkg.duration}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    <StarRating rating={pkg.rating} />
                    <span style={{ fontSize: 11, fontWeight: 900, color: "#FF6B35" }}>{pkg.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EXPLORE */}
        {tab === "explore" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={S.appLogo}>Gundua</div>
              <span style={{ fontSize: 11, color: "#94a3b8" }}>{filtered.length} huduma</span>
            </div>
            <div style={S.searchWrap}>
              <span>🔍</span>
              <input style={S.searchInput} placeholder="Tafuta..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={S.catRow}>
              {CATEGORIES.map(c => (
                <div key={c.id} onClick={() => setCat(c.id)} style={{ ...S.catPill, background: cat === c.id ? "#FF6B35" : "#1e293b", color: "#fff" }}>
                  {c.icon} {c.label}
                </div>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: "#64748b" }}>
                <div style={{ fontSize: 40 }}>🔍</div>
                <div>Hakuna matokeo. Jaribu neno lingine.</div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 14px" }}>
                {filtered.map(item => (
                  <ListingCard key={item.id} item={item} onSelect={setSelected} saved={saved.includes(item.id)} onToggleSave={toggleSave} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* PACKAGES */}
        {tab === "packages" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={S.appLogo}>🗺️ Vifurushi</div>
            </div>
            <div style={{ padding: "0 14px 6px", fontSize: 11, color: "#64748b" }}>Vilivyoandaliwa na makampuni ya kuaminika</div>
            {PACKAGES.map(pkg => (
              <div key={pkg.id} style={{ ...S.pkgCard, margin: "0 14px 14px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ fontSize: 44 }}>{pkg.image}</span>
                  <div style={{ flex: 1, paddingLeft: 12 }}>
                    <div style={{ fontSize: 14, fontWeight: 900, color: "#f1f5f9", marginBottom: 2 }}>{pkg.title}</div>
                    <div style={{ fontSize: 10, color: "#94a3b8" }}>🏢 {pkg.agency}</div>
                    <div style={{ fontSize: 10, color: "#2EC4B6", marginTop: 2 }}>⏱ {pkg.duration}</div>
                    <div style={{ marginTop: 4 }}><StarRating rating={pkg.rating} /> <span style={{ fontSize: 10, color: "#64748b" }}>{pkg.rating}/5</span></div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, marginBottom: 12 }}>
                  {pkg.includes.map((inc, i) => <div key={i} style={{ fontSize: 10, color: "#94a3b8" }}>✅ {inc}</div>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#FF6B35" }}>{pkg.price}</div>
                  <a href="https://wa.me/255000000000" target="_blank" rel="noreferrer" style={{ ...S.whatsappBtn, display: "inline-flex", padding: "8px 16px", marginBottom: 0, textDecoration: "none" }}>
                    💬 Book
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SAVED */}
        {tab === "saved" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={S.appLogo}>❤️ Zilizohifadhiwa</div>
            </div>
            {saved.length === 0 ? (
              <div style={{ textAlign: "center", padding: "50px 20px", color: "#64748b" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🤍</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8" }}>Bado hujahifadhi kitu.</div>
                <div style={{ fontSize: 11, marginTop: 6 }}>Bonyeza ❤️ kwenye huduma unazopenda!</div>
                <button style={{ ...S.heroBtn, marginTop: 16 }} onClick={() => setTab("explore")}>Chunguza Huduma</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 14px" }}>
                {LISTINGS.filter(l => saved.includes(l.id)).map(item => (
                  <ListingCard key={item.id} item={item} onSelect={setSelected} saved={true} onToggleSave={toggleSave} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROFILE */}
        {tab === "profile" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={S.appLogo}>👤 Profaili</div>
            </div>
            <div style={{ margin: "0 14px 16px", background: "linear-gradient(135deg,#FF6B35,#8338EC)", borderRadius: 20, padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: 52, marginBottom: 8 }}>🧳</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>Karibu, Msafiri!</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>Tanzania awaits you 🌍</div>
            </div>
            {[
              { icon: "❤️", label: "Zilizohifadhiwa", val: saved.length, action: () => setTab("saved") },
              { icon: "🗺️", label: "Vifurushi Vilivyoangaliwa", val: 3, action: null },
              { icon: "⭐", label: "Reviews Zangu", val: 0, action: null },
              { icon: "📞", label: "Mawasiliano ya Hivi Karibuni", val: 2, action: null },
            ].map((row, i) => (
              <div key={i} onClick={row.action || undefined} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderBottom: "1px solid #1e293b", cursor: row.action ? "pointer" : "default" }}>
                <span style={{ fontSize: 18 }}>{row.icon}</span>
                <span style={{ flex: 1, fontSize: 13, color: "#e2e8f0" }}>{row.label}</span>
                <span style={{ background: "#FF6B35", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>{row.val}</span>
              </div>
            ))}

            {/* Write a review section */}
            <div style={{ margin: "16px 14px 0", background: "#1e293b", borderRadius: 16, padding: 14, border: "1px solid #334155" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#f1f5f9", marginBottom: 10 }}>✍️ Andika Review</div>
              {reviewSubmitted ? (
                <div style={{ color: "#06D6A0", fontSize: 12, textAlign: "center", padding: 10 }}>✅ Asante! Review yako imetumwa.</div>
              ) : (
                <>
                  <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                    {[1, 2, 3, 4, 5].map(n => (
                      <span key={n} onClick={() => setReviewRating(n)} style={{ fontSize: 22, cursor: "pointer", color: n <= reviewRating ? "#FFBE0B" : "#334155" }}>★</span>
                    ))}
                  </div>
                  <textarea
                    style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 12, padding: 10, resize: "none", outline: "none", height: 70, boxSizing: "border-box" }}
                    placeholder="Andika uzoefu wako hapa..."
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                  />
                  <button style={{ ...S.whatsappBtn, background: "#FF6B35", marginTop: 8, display: "block" }} onClick={() => { if (reviewText) setReviewSubmitted(true); }}>
                    Tuma Review
                  </button>
                </>
              )}
            </div>

            <div style={{ margin: "12px 14px", background: "#1e293b", borderRadius: 14, padding: 12, border: "1px solid #334155" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#f1f5f9", marginBottom: 8 }}>🌟 Kuhusu SafariConnect</div>
              <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1.7 }}>SafariConnect inaunganisha wasafiri na huduma bora nchini Tanzania. Malazi, chakula, usafiri, vifurushi na burudani — mahali pamoja.</div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={S.bottomNav}>
        {[
          { t: "home", icon: "🏠", label: "Nyumbani" },
          { t: "explore", icon: "🔍", label: "Gundua" },
          { t: "packages", icon: "🗺️", label: "Vifurushi" },
          { t: "saved", icon: "❤️", label: "Saved" },
          { t: "profile", icon: "👤", label: "Mimi" },
        ].map(n => (
          <div key={n.t} onClick={() => setTab(n.t)} style={{ ...S.navItem, color: tab === n.t ? "#FF6B35" : "#475569" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 700 }}>{n.label}</span>
          </div>
        ))}
      </div>

      {selected && <ListingModal item={selected} onClose={() => setSelected(null)} saved={saved.includes(selected.id)} onToggleSave={toggleSave} />}
    </div>
  );
}

// ============================================================
// BUSINESS OWNER APP
// ============================================================
function BusinessApp({ onSwitchRole }) {
  const [tab, setTab] = useState("dashboard");
  const [uploadForm, setUploadForm] = useState({ name: "", type: "hotels", desc: "", price: "", contact: "" });
  const [submitted, setSubmitted] = useState(false);
  const myBusiness = LISTINGS.find(l => l.id === 7); // Kilimanjaro Shuttles as example
  const myReviews = REVIEWS_DATA[11] || [];

  return (
    <div style={{ ...S.phone, background: "#0a1628" }}>
      <div style={S.statusBar}>
        <span style={{ fontSize: 10, fontWeight: 800, color: "#f1f5f9" }}>9:41</span>
        <span style={{ fontSize: 10, color: "#f1f5f9" }}>●●● 🔋</span>
      </div>
      <div style={S.screen}>
        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div style={S.page}>
            <div style={S.header}>
              <div>
                <div style={{ ...S.appLogo, color: "#2EC4B6" }}>🏢 Dashibodi</div>
                <div style={{ fontSize: 10, color: "#64748b" }}>Mwenye Biashara</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onSwitchRole("tourist")} style={S.roleBtn}>👤</button>
                <button onClick={() => onSwitchRole("admin")} style={S.roleBtn}>⚙️</button>
              </div>
            </div>

            {/* Welcome card */}
            <div style={{ margin: "0 14px 14px", background: "linear-gradient(135deg,#1e3a5f,#0e4a6e)", borderRadius: 20, padding: 18, border: "1px solid #1e4a6e" }}>
              <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>Karibu,</div>
              <div style={{ fontSize: 17, fontWeight: 900, color: "#f1f5f9" }}>Kilimanjaro Shuttles 🚌</div>
              <div style={{ fontSize: 10, color: "#2EC4B6", marginTop: 2 }}>Swift Transfers Agency</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <span style={{ background: "#06D6A0", color: "#000", fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>✓ VERIFIED</span>
                <span style={{ background: "#FFBE0B", color: "#000", fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>⚡ PROMOTED</span>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "0 14px 14px" }}>
              {[
                { icon: "👁️", label: "Maoni Leo", val: "248", trend: "+12%" },
                { icon: "📞", label: "Wito / Siku", val: "18", trend: "+5%" },
                { icon: "⭐", label: "Rating ya Jumla", val: "4.8", trend: "Juu" },
                { icon: "💬", label: "Reviews", val: "422", trend: "Mpya 3" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#1e293b", borderRadius: 16, padding: "14px 12px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: 20 }}>{s.icon}</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#f1f5f9", margin: "6px 0 2px" }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>{s.label}</div>
                  <div style={{ fontSize: 9, color: "#06D6A0", marginTop: 3 }}>↑ {s.trend}</div>
                </div>
              ))}
            </div>

            {/* Recent reviews */}
            <div style={S.secHeader}>
              <div style={{ ...S.secTitle, color: "#2EC4B6" }}>Reviews Mpya 💬</div>
            </div>
            {(REVIEWS_DATA[11] || []).map((r, i) => (
              <div key={i} style={{ margin: "0 14px 8px", background: "#1e293b", borderRadius: 14, padding: 12, border: "1px solid #334155" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#f1f5f9" }}>{r.flag} {r.user}</span>
                  <span style={{ fontSize: 9, color: "#64748b" }}>{r.date}</span>
                </div>
                <StarRating rating={r.rating} />
                <p style={{ fontSize: 10, color: "#94a3b8", marginTop: 4, lineHeight: 1.6 }}>{r.text}</p>
              </div>
            ))}

            {/* Promotion status */}
            <div style={{ margin: "14px 14px 0", background: "#1e293b", borderRadius: 16, padding: 14, border: "1px solid #FFBE0B33" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#FFBE0B", marginBottom: 8 }}>⚡ Hali ya Tangazo</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>
                <span>Aina ya Tangazo</span><span style={{ color: "#FFBE0B" }}>Premium</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>
                <span>Muda wa Kukwisha</span><span style={{ color: "#f1f5f9" }}>31 Machi 2025</span>
              </div>
              <div style={{ height: 6, background: "#334155", borderRadius: 6, marginTop: 8, overflow: "hidden" }}>
                <div style={{ width: "65%", height: "100%", background: "linear-gradient(90deg,#FFBE0B,#FF6B35)", borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 10, color: "#64748b", marginTop: 4 }}>65% ya muda umebaki</div>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {tab === "bprofile" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={{ ...S.appLogo, color: "#2EC4B6" }}>📋 Profaili ya Biashara</div>
            </div>
            <div style={{ margin: "0 14px 14px", textAlign: "center", background: "#1e293b", borderRadius: 20, padding: 20, border: "1px solid #334155" }}>
              <div style={{ fontSize: 52 }}>🚌</div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#f1f5f9", marginTop: 8 }}>Kilimanjaro Shuttles</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Usafiri wa Kitaalamu</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 10 }}>
                <span style={{ background: "#06D6A0", color: "#000", fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>✓ VERIFIED</span>
                <span style={{ background: "#FFBE0B", color: "#000", fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>⚡ PROMOTED</span>
              </div>
            </div>
            {[
              { label: "Jina la Biashara", val: "Kilimanjaro Shuttles" },
              { label: "Aina", val: "Usafiri" },
              { label: "Eneo", val: "Arusha → Moshi" },
              { label: "Mawasiliano", val: "+255 714 000 003" },
              { label: "Wakala", val: "Swift Transfers" },
              { label: "Bei", val: "TZS 20,000 / kwa mtu" },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", borderBottom: "1px solid #1e293b" }}>
                <span style={{ fontSize: 11, color: "#64748b" }}>{row.label}</span>
                <span style={{ fontSize: 11, color: "#f1f5f9", fontWeight: 700 }}>{row.val}</span>
              </div>
            ))}
            <div style={{ margin: "14px 14px 0", background: "#1e293b", borderRadius: 14, padding: 12, border: "1px solid #334155" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#2EC4B6", marginBottom: 6 }}>Huduma Zetu</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["AC", "Daily Trips", "Door to Door", "WiFi"].map(a => (
                  <span key={a} style={{ background: "#0f172a", border: "1px solid #334155", color: "#94a3b8", fontSize: 10, padding: "4px 10px", borderRadius: 20 }}>✓ {a}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD */}
        {tab === "upload" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={{ ...S.appLogo, color: "#2EC4B6" }}>📤 Tuma Maudhui</div>
            </div>
            <div style={{ padding: "0 14px 14px", fontSize: 11, color: "#64748b" }}>Tuma matangazo na maelezo yako. Timu yetu itakagua na kupakia kwenye app.</div>
            {submitted ? (
              <div style={{ margin: "20px 14px", background: "#1e293b", borderRadius: 20, padding: 30, textAlign: "center", border: "1px solid #06D6A0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#06D6A0", marginBottom: 6 }}>Imepokewa!</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>Maombi yako yako kwenye ukaguzi. Tutakujulisha ndani ya saa 24.</div>
                <button style={{ ...S.whatsappBtn, background: "#2EC4B6", marginTop: 16 }} onClick={() => setSubmitted(false)}>Tuma Nyingine</button>
              </div>
            ) : (
              <div style={{ margin: "0 14px" }}>
                {[
                  { label: "Jina la Biashara *", key: "name", placeholder: "Jina kamili la biashara yako" },
                  { label: "Maelezo *", key: "desc", placeholder: "Elezea biashara yako kwa undani..." },
                  { label: "Bei (TZS au USD) *", key: "price", placeholder: "Mfano: TZS 50,000 au USD 100" },
                  { label: "Namba ya Simu *", key: "contact", placeholder: "+255 7XX XXX XXX" },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", marginBottom: 5 }}>{f.label}</div>
                    {f.key === "desc" ? (
                      <textarea
                        style={{ ...S.inputStyle, height: 80, resize: "none" }}
                        placeholder={f.placeholder}
                        value={uploadForm[f.key]}
                        onChange={e => setUploadForm(p => ({ ...p, [f.key]: e.target.value }))}
                      />
                    ) : (
                      <input
                        style={S.inputStyle}
                        placeholder={f.placeholder}
                        value={uploadForm[f.key]}
                        onChange={e => setUploadForm(p => ({ ...p, [f.key]: e.target.value }))}
                      />
                    )}
                  </div>
                ))}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", marginBottom: 5 }}>Aina ya Huduma *</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {CATEGORIES.filter(c => c.id !== "all").map(c => (
                      <div key={c.id} onClick={() => setUploadForm(p => ({ ...p, type: c.id }))} style={{ ...S.catPill, background: uploadForm.type === c.id ? "#2EC4B6" : "#1e293b", cursor: "pointer" }}>
                        {c.icon} {c.label}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: 16, background: "#1e293b", borderRadius: 14, padding: 14, border: "2px dashed #334155", textAlign: "center" }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>📸</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>Bonyeza kupakia picha</div>
                  <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>JPG, PNG hadi 10MB</div>
                </div>
                <button style={{ ...S.whatsappBtn, background: "linear-gradient(135deg,#2EC4B6,#3A86FF)", display: "block", textAlign: "center" }} onClick={() => { if (uploadForm.name && uploadForm.desc) setSubmitted(true); }}>
                  📤 Tuma kwa Ukaguzi
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={S.bottomNav}>
        {[
          { t: "dashboard", icon: "📊", label: "Dashibodi" },
          { t: "bprofile", icon: "🏢", label: "Profaili" },
          { t: "upload", icon: "📤", label: "Tuma" },
        ].map(n => (
          <div key={n.t} onClick={() => setTab(n.t)} style={{ ...S.navItem, color: tab === n.t ? "#2EC4B6" : "#475569" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 700 }}>{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ADMIN APP
// ============================================================
function AdminApp({ onSwitchRole }) {
  const [tab, setTab] = useState("overview");
  const [submissions, setSubmissions] = useState(ADMIN_SUBMISSIONS);
  const [listings, setListings] = useState(LISTINGS);
  const [toast, setToast] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const showToast = (msg, color = "#06D6A0") => { setToast({ msg, color }); setTimeout(() => setToast(null), 2500); };

  const approveSubmission = (id) => {
    setSubmissions(p => p.map(s => s.id === id ? { ...s, status: "approved" } : s));
    showToast("✅ Imeidhinishwa na kupakiwa kwenye app!");
  };
  const rejectSubmission = (id) => {
    setSubmissions(p => p.map(s => s.id === id ? { ...s, status: "rejected" } : s));
    showToast("❌ Imekataliwa.", "#E63946");
  };
  const togglePromote = (id) => {
    setListings(p => p.map(l => l.id === id ? { ...l, promoted: !l.promoted } : l));
    const item = listings.find(l => l.id === id);
    showToast(item?.promoted ? "⚡ Tangazo limeondolewa" : "⚡ Tangazo limewashwa!", "#FFBE0B");
  };
  const toggleFeatured = (id) => {
    setListings(p => p.map(l => l.id === id ? { ...l, featured: !l.featured } : l));
    showToast("🌟 Imebadilishwa!");
  };

  const pendingCount = submissions.filter(s => s.status === "pending").length;
  const promotedCount = listings.filter(l => l.promoted).length;
  const filteredSubs = filterStatus === "all" ? submissions : submissions.filter(s => s.status === filterStatus);

  const statusColors = { pending: "#FFBE0B", approved: "#06D6A0", rejected: "#E63946" };

  return (
    <div style={{ ...S.phone, background: "#08111f" }}>
      <div style={{ ...S.statusBar, background: "#08111f" }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: "#f1f5f9" }}>9:41</span>
        <span style={{ fontSize: 10, color: "#f1f5f9" }}>ADMIN ⚙️</span>
      </div>

      {toast && (
        <div style={{ position: "absolute", top: 60, left: "50%", transform: "translateX(-50%)", background: toast.color, color: toast.color === "#FFBE0B" ? "#000" : "#fff", padding: "8px 16px", borderRadius: 20, fontSize: 11, fontWeight: 700, zIndex: 999, whiteSpace: "nowrap", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
          {toast.msg}
        </div>
      )}

      <div style={S.screen}>
        {/* OVERVIEW */}
        {tab === "overview" && (
          <div style={S.page}>
            <div style={S.header}>
              <div>
                <div style={{ ...S.appLogo, color: "#FFBE0B" }}>⚙️ Admin Panel</div>
                <div style={{ fontSize: 10, color: "#64748b" }}>SafariConnect Control Center</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => onSwitchRole("tourist")} style={S.roleBtn}>👤</button>
                <button onClick={() => onSwitchRole("business")} style={S.roleBtn}>🏢</button>
              </div>
            </div>

            {/* Overview stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "0 14px 14px" }}>
              {[
                { icon: "📋", label: "Huduma Zote", val: listings.length, color: "#3A86FF" },
                { icon: "⏳", label: "Zinasubiri", val: pendingCount, color: "#FFBE0B" },
                { icon: "⚡", label: "Zinazotangazwa", val: promotedCount, color: "#FF6B35" },
                { icon: "👁️", label: "Maoni / Siku", val: "1,284", color: "#06D6A0" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#1e293b", borderRadius: 16, padding: "14px 12px", border: `1px solid ${s.color}33` }}>
                  <div style={{ fontSize: 22 }}>{s.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: s.color, margin: "6px 0 2px" }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Quick pending */}
            {pendingCount > 0 && (
              <div style={{ margin: "0 14px 14px", background: "#1e293b", borderRadius: 16, padding: 14, border: "1px solid #FFBE0B44" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#FFBE0B", marginBottom: 10 }}>⏳ Zinahitaji Ukaguzi ({pendingCount})</div>
                {submissions.filter(s => s.status === "pending").map(s => (
                  <div key={s.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, padding: "8px 0", borderBottom: "1px solid #334155" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 20 }}>{s.image}</span>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#f1f5f9" }}>{s.business}</div>
                        <div style={{ fontSize: 9, color: "#64748b" }}>{s.owner}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => approveSubmission(s.id)} style={{ background: "#06D6A0", border: "none", color: "#000", padding: "5px 10px", borderRadius: 8, fontSize: 10, fontWeight: 800, cursor: "pointer" }}>✓</button>
                      <button onClick={() => rejectSubmission(s.id)} style={{ background: "#E63946", border: "none", color: "#fff", padding: "5px 10px", borderRadius: 8, fontSize: 10, fontWeight: 800, cursor: "pointer" }}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Category breakdown */}
            <div style={{ margin: "0 14px", background: "#1e293b", borderRadius: 16, padding: 14, border: "1px solid #334155" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#f1f5f9", marginBottom: 10 }}>📊 Huduma kwa Aina</div>
              {CATEGORIES.filter(c => c.id !== "all").map(c => {
                const count = listings.filter(l => l.category === c.id).length;
                const pct = Math.round((count / listings.length) * 100);
                return (
                  <div key={c.id} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#94a3b8", marginBottom: 3 }}>
                      <span>{c.icon} {c.label}</span>
                      <span>{count} ({pct}%)</span>
                    </div>
                    <div style={{ height: 5, background: "#334155", borderRadius: 5, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#FF6B35,#FFBE0B)", borderRadius: 5 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBMISSIONS */}
        {tab === "submissions" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={{ ...S.appLogo, color: "#FFBE0B" }}>📥 Maombi</div>
              <span style={{ background: "#FFBE0B", color: "#000", fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 20 }}>{pendingCount} mpya</span>
            </div>
            <div style={{ display: "flex", gap: 6, padding: "0 14px 12px", overflowX: "auto" }}>
              {["all", "pending", "approved", "rejected"].map(s => (
                <div key={s} onClick={() => setFilterStatus(s)} style={{ ...S.catPill, background: filterStatus === s ? (statusColors[s] || "#FF6B35") : "#1e293b", color: filterStatus === s && s !== "pending" ? "#fff" : filterStatus === s ? "#000" : "#94a3b8", flexShrink: 0 }}>
                  {s === "all" ? "Zote" : s === "pending" ? "⏳ Inasubiri" : s === "approved" ? "✅ Iliyoidhinishwa" : "❌ Iliyokataliwa"}
                </div>
              ))}
            </div>
            {filteredSubs.map(s => (
              <div key={s.id} style={{ margin: "0 14px 12px", background: "#1e293b", borderRadius: 16, padding: 14, border: `1px solid ${statusColors[s.status]}33` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{s.image}</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: "#f1f5f9" }}>{s.business}</div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>👤 {s.owner}</div>
                      <div style={{ fontSize: 9, color: "#64748b" }}>📅 {s.submitted}</div>
                    </div>
                  </div>
                  <span style={{ background: statusColors[s.status], color: s.status === "pending" ? "#000" : "#fff", fontSize: 9, fontWeight: 800, padding: "3px 8px", borderRadius: 20 }}>
                    {s.status === "pending" ? "⏳ Inasubiri" : s.status === "approved" ? "✅ Imeidhinishwa" : "❌ Imekataliwa"}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 10 }}>{s.description}</div>
                {s.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => approveSubmission(s.id)} style={{ flex: 1, background: "#06D6A0", border: "none", color: "#000", padding: "9px", borderRadius: 10, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
                      ✅ Idhinisha
                    </button>
                    <button onClick={() => rejectSubmission(s.id)} style={{ flex: 1, background: "#E63946", border: "none", color: "#fff", padding: "9px", borderRadius: 10, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
                      ❌ Kataa
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MANAGE LISTINGS */}
        {tab === "manage" && (
          <div style={S.page}>
            <div style={S.header}>
              <div style={{ ...S.appLogo, color: "#FFBE0B" }}>🛠️ Simamia</div>
              <span style={{ fontSize: 11, color: "#64748b" }}>{listings.length} huduma</span>
            </div>
            {listings.map(item => (
              <div key={item.id} style={{ margin: "0 14px 10px", background: "#1e293b", borderRadius: 14, padding: 12, border: "1px solid #334155" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 8, flex: 1 }}>
                    <span style={{ fontSize: 24 }}>{item.image}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: "#f1f5f9" }}>{item.name}</div>
                      <div style={{ fontSize: 9, color: "#64748b" }}>📍 {item.location}</div>
                      <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                        <span style={{ background: "#334155", color: "#94a3b8", fontSize: 8, padding: "2px 6px", borderRadius: 8 }}>{item.category}</span>
                        {item.promoted && <span style={{ background: "#FFBE0B", color: "#000", fontSize: 8, fontWeight: 800, padding: "2px 6px", borderRadius: 8 }}>⚡ Promoted</span>}
                        {item.featured && <span style={{ background: "#3A86FF", color: "#fff", fontSize: 8, fontWeight: 800, padding: "2px 6px", borderRadius: 8 }}>🌟 Featured</span>}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <button onClick={() => togglePromote(item.id)} style={{ background: item.promoted ? "#FFBE0B" : "#334155", border: "none", color: item.promoted ? "#000" : "#94a3b8", padding: "4px 8px", borderRadius: 8, fontSize: 9, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>
                      {item.promoted ? "⚡ ON" : "⚡ OFF"}
                    </button>
                    <button onClick={() => toggleFeatured(item.id)} style={{ background: item.featured ? "#3A86FF" : "#334155", border: "none", color: "#fff", padding: "4px 8px", borderRadius: 8, fontSize: 9, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>
                      {item.featured ? "🌟 ON" : "🌟 OFF"}
                    </button>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 10, color: "#FFBE0B" }}>⭐ {item.rating} ({item.reviews})</div>
                  <div style={{ fontSize: 10, color: "#2EC4B6", fontWeight: 700 }}>{formatPrice(item.price, item.currency, item.unit)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={S.bottomNav}>
        {[
          { t: "overview", icon: "📊", label: "Muhtasari" },
          { t: "submissions", icon: "📥", label: "Maombi" },
          { t: "manage", icon: "🛠️", label: "Simamia" },
        ].map(n => (
          <div key={n.t} onClick={() => setTab(n.t)} style={{ ...S.navItem, color: tab === n.t ? "#FFBE0B" : "#475569" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 700 }}>{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [role, setRole] = useState("tourist");
  const [showRolePicker, setShowRolePicker] = useState(false);

  const roleMeta = {
    tourist: { label: "Mtalii", color: "#FF6B35", icon: "🧳" },
    business: { label: "Mwenye Biashara", color: "#2EC4B6", icon: "🏢" },
    admin: { label: "Msimamizi", color: "#FFBE0B", icon: "⚙️" },
  };
  const cur = roleMeta[role];

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 20% 20%, #1a0a2e 0%, #0f172a 40%, #0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", padding: "20px 16px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Top header */}
      <div style={{ width: "100%", maxWidth: 480, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#FF6B35", letterSpacing: -0.5 }}>🌍 SafariConnect</div>
            <div style={{ fontSize: 11, color: "#475569" }}>Tourism Marketplace App</div>
          </div>
          <button onClick={() => setShowRolePicker(p => !p)} style={{ background: cur.color + "22", border: `1px solid ${cur.color}55`, color: cur.color, padding: "7px 14px", borderRadius: 20, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
            {cur.icon} {cur.label} ▾
          </button>
        </div>

        {showRolePicker && (
          <div style={{ background: "#1e293b", borderRadius: 14, padding: 8, marginTop: 8, border: "1px solid #334155", display: "flex", flexDirection: "column", gap: 4 }}>
            {Object.entries(roleMeta).map(([key, meta]) => (
              <button key={key} onClick={() => { setRole(key); setShowRolePicker(false); }} style={{ background: role === key ? meta.color + "22" : "transparent", border: `1px solid ${role === key ? meta.color : "transparent"}`, color: role === key ? meta.color : "#94a3b8", padding: "9px 14px", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", textAlign: "left" }}>
                {meta.icon} {meta.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Role label */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {Object.entries(roleMeta).map(([key, meta]) => (
          <div key={key} onClick={() => setRole(key)} style={{ padding: "5px 12px", borderRadius: 20, border: `1.5px solid ${role === key ? meta.color : "#334155"}`, color: role === key ? meta.color : "#475569", fontSize: 11, fontWeight: 700, cursor: "pointer", background: role === key ? meta.color + "15" : "transparent", transition: "all 0.2s" }}>
            {meta.icon} {meta.label}
          </div>
        ))}
      </div>

      {/* App */}
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        {role === "tourist" && <TouristApp onSwitchRole={setRole} />}
        {role === "business" && <BusinessApp onSwitchRole={setRole} />}
        {role === "admin" && <AdminApp onSwitchRole={setRole} />}
      </div>

      <div style={{ marginTop: 16, fontSize: 10, color: "#334155", textAlign: "center" }}>
        SafariConnect · Tourism Marketplace · Tanzania 🇹🇿
      </div>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================
const S = {
  phone: {
    width: 375, height: 780, background: "#0f172a", borderRadius: 40, overflow: "hidden",
    boxShadow: "0 40px 100px rgba(0,0,0,0.8), inset 0 0 0 2px #1e293b",
    display: "flex", flexDirection: "column", position: "relative", flexShrink: 0,
  },
  statusBar: { display: "flex", justifyContent: "space-between", padding: "10px 20px 6px", background: "#0f172a", flexShrink: 0 },
  screen: { flex: 1, overflowY: "auto", scrollbarWidth: "none" },
  page: { paddingBottom: 80 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px 8px", position: "sticky", top: 0, background: "inherit", zIndex: 10, backdropFilter: "blur(10px)" },
  appLogo: { fontSize: 18, fontWeight: 900, color: "#FF6B35", letterSpacing: -0.5 },
  searchWrap: { display: "flex", alignItems: "center", gap: 8, margin: "0 14px 12px", padding: "9px 14px", background: "#1e293b", borderRadius: 14, border: "1px solid #334155" },
  searchInput: { background: "transparent", border: "none", outline: "none", color: "#e2e8f0", fontSize: 12, flex: 1 },
  hero: { margin: "0 14px 14px", borderRadius: 20, background: "linear-gradient(135deg,#FF6B35,#E63946,#8338EC)", padding: "20px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 120, position: "relative", overflow: "hidden" },
  heroBtn: { background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer", fontWeight: 800 },
  secHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 14px 8px" },
  secTitle: { fontSize: 14, fontWeight: 900, color: "#f1f5f9" },
  seeAll: { background: "transparent", border: "none", color: "#FF6B35", fontSize: 11, fontWeight: 700, cursor: "pointer" },
  catRow: { display: "flex", gap: 7, padding: "0 14px 12px", overflowX: "auto", scrollbarWidth: "none" },
  catPill: { padding: "6px 11px", borderRadius: 20, fontSize: 10, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, color: "#fff" },
  card: { background: "#1e293b", borderRadius: 16, overflow: "hidden", border: "1px solid #334155" },
  cardImg: { background: "linear-gradient(135deg,#1e293b,#0f172a)", padding: "18px 12px 12px", textAlign: "center", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 80 },
  cardBody: { padding: "8px 10px 10px" },
  pkgMini: { margin: "0 14px 8px", background: "#1e293b", borderRadius: 14, padding: "12px 14px", border: "1px solid #334155", display: "flex", alignItems: "center" },
  pkgCard: { background: "#1e293b", borderRadius: 18, padding: 16, border: "1px solid #334155" },
  overlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "flex-end", zIndex: 200 },
  modal: { background: "#1e293b", borderRadius: "24px 24px 0 0", padding: "20px 18px 24px", width: "100%", border: "1px solid #334155", position: "relative" },
  closeBtn: { background: "#334155", border: "none", color: "#e2e8f0", width: 30, height: 30, borderRadius: "50%", cursor: "pointer", fontSize: 12, fontWeight: 800 },
  tabBtn: { padding: "6px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700, border: "none", cursor: "pointer" },
  whatsappBtn: { display: "block", width: "100%", background: "#25D366", color: "#fff", padding: 11, borderRadius: 14, textAlign: "center", fontSize: 12, fontWeight: 800, marginBottom: 8, border: "none", cursor: "pointer", textDecoration: "none", boxSizing: "border-box" },
  callBtn: { display: "block", width: "100%", background: "#3A86FF", color: "#fff", padding: 11, borderRadius: 14, textAlign: "center", fontSize: 12, fontWeight: 800, marginBottom: 8, textDecoration: "none", boxSizing: "border-box" },
  saveFullBtn: { display: "block", width: "100%", background: "transparent", border: "1px solid #334155", color: "#e2e8f0", padding: 11, borderRadius: 14, fontSize: 12, fontWeight: 800, cursor: "pointer", boxSizing: "border-box" },
  bottomNav: { display: "flex", justifyContent: "space-around", padding: "10px 0 6px", background: "#0a0f1a", borderTop: "1px solid #1e293b", position: "absolute", bottom: 0, left: 0, right: 0 },
  navItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer", padding: "2px 10px" },
  roleBtn: { background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", width: 32, height: 32, borderRadius: 10, cursor: "pointer", fontSize: 14 },
  inputStyle: { width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 12, padding: "10px 12px", outline: "none", boxSizing: "border-box", display: "block" },
};
