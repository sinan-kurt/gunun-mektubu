/* =============================================================================
   Günün Mektubu — Uygulama mantığı
   =============================================================================
   Yapı:
     1. İçerik havuzu (letters) ve kategori tanımları
     2. Yardımcılar (tarih, hash, storage)
     3. Tema yönetimi (light/dark/auto)
     4. Durum (state) ve DOM referansları
     5. Render fonksiyonları
     6. Etkileşimler (favori, paylaş, not, rastgele, klavye)
     7. Seri (streak) mantığı
     8. Başlatma
   ============================================================================= */

/* --------------------------- 1. İÇERİK ---------------------------------- */

const categories = [
  { id: "hepsi",    label: "Hepsi" },
  { id: "ayet",     label: "Ayet" },
  { id: "soz",      label: "Özlü söz" },
  { id: "sukunet",  label: "Sükunet" },
  { id: "umut",     label: "Umut" },
  { id: "sukur",    label: "Şükür" },
];

const letters = [
  /* === Ayet === */
  {
    id: "insirah-kolaylik",
    category: "ayet",
    title: "Kolaylık Yakın",
    quote: "Şüphesiz güçlükle beraber bir kolaylık vardır.",
    source: "Kur'an, İnşirah 94:5",
    body: "Bugün içinden geçen ağırlığı küçümsemeden, ama onun son söz olmadığını bilerek yürü. Bazen kapı hemen açılmaz; yine de anahtarın pası sabırla silinir.",
    reflection: "Bugün kendine şu cümleyi ayır: Ben bu günü parça parça taşıyabilirim.",
  },
  {
    id: "bakara-yuk",
    category: "ayet",
    title: "Yükün Kadar",
    quote: "Allah, hiç kimseye gücünün yettiğinden başkasını yüklemez.",
    source: "Kur'an, Bakara 2:286",
    body: "Kendini yetersiz hissettiğin yerde bile içinde fark etmediğin bir dayanma alanı var. Her şeyi bir anda çözmek zorunda değilsin; doğru olanı küçük bir adımla da seçebilirsin.",
    reflection: "Bugün tek bir yükü hafiflet: erteleme, paylaş, yaz ya da bırak.",
  },
  {
    id: "rad-huzur",
    category: "ayet",
    title: "Kalbin Yeri",
    quote: "Kalpler ancak Allah'ı anmakla huzur bulur.",
    source: "Kur'an, Ra'd 13:28",
    body: "Zihin acele eder, kalp daha derin bir ritim ister. Bugün birkaç dakikalık sessizlik bile içindeki dağınıklığı toparlayabilir.",
    reflection: "Günün ortasında kısa bir duruş bırak; sadece nefesin ve niyetin kalsın.",
  },
  {
    id: "zumer-umit",
    category: "ayet",
    title: "Ümit Kesme",
    quote: "Allah'ın rahmetinden ümidinizi kesmeyin.",
    source: "Kur'an, Zümer 39:53",
    body: "Bazı kapılar geç açılır; bazıları hiç açılmaz ama başka kapılara götürür. Bugün elindekinin az göründüğü bir anda bile, yarına bırakılmış ince bir ışık payı var.",
    reflection: "Bugün küçük bir umut cümlesi yaz, istersen bir kenara koy.",
  },
  {
    id: "talak-tevekkul",
    category: "ayet",
    title: "Yeter",
    quote: "Kim Allah'a tevekkül ederse, O ona yeter.",
    source: "Kur'an, Talâk 65:3",
    body: "Kontrol edemediğin bir mesele varsa, onu bir süreliğine emin bir yere bırakmayı dene. Her şeyin senin omuzlarında durması gerekmiyor.",
    reflection: "Bir endişeni kâğıda yaz, katla ve kaldır; bugün onu çözmeyeceksin.",
  },
  {
    id: "bakara-sabir",
    category: "ayet",
    title: "Sabrın Yakınlığı",
    quote: "Sabır ve namazla yardım dileyin.",
    source: "Kur'an, Bakara 2:153",
    body: "Sabır hareketsizlik değildir; içeride sakin, dışarıda usul bir yürüyüştür. Dua ise bu yürüyüşe ritim verir. Bugün hızlanmak yerine, yavaşça devam et.",
    reflection: "Bugün bir işi bitirmek değil, sakinliğiyle yapmak hedefin olsun.",
  },
  {
    id: "duha-terk",
    category: "ayet",
    title: "Terk Edilmedin",
    quote: "Rabbin seni terk etmedi ve sana darılmadı.",
    source: "Kur'an, Duhâ 93:3",
    body: "Kendini yalnız hissettiğin bir günde bile arkada bırakılmadın. Bazen ses duyulmaz, çünkü söz çoktan yazılmıştır; sen sadece sayfayı henüz açmamışsındır.",
    reflection: "Bugün yalnız olmadığını hatırlatacak küçük bir iz ara.",
  },
  {
    id: "alak-oku",
    category: "ayet",
    title: "Oku ve Başla",
    quote: "Yaratan Rabbinin adıyla oku.",
    source: "Kur'an, Alak 96:1",
    body: "Bir işe başlamanın niyetini güzelleştirmek, o işin yönünü belirler. Bugün yapacağın şeyin içine temiz bir niyet koymak, sonucundan daha değerli olabilir.",
    reflection: "Güne başlarken içinden sessiz bir başlangıç cümlesi söyle.",
  },

  /* === Özlü söz === */
  {
    id: "guzel-bakmak",
    category: "soz",
    title: "Güzel Bakmak",
    quote: "Bir günü güzelleştiren şey bazen büyük olaylar değil, küçük bir bakış değişimidir.",
    source: "Günün Mektubu",
    body: "Bugün aynı yolu başka bir dikkatle yürümeyi dene. Bir pencere, bir selam, bir fincan, kısa bir cümle; hayat bazen inceliğini yüksek sesle değil, yakından gösterir.",
    reflection: "Bugün fark ettiğin bir güzelliği adlandır.",
  },
  {
    id: "acele-etme",
    category: "soz",
    title: "Acele Etme",
    quote: "Yavaşlamak vazgeçmek değildir; bazen doğru yöne dönmenin tek yoludur.",
    source: "Günün Mektubu",
    body: "Kendine yetişemediğin günlerde hızı değil, yönü kontrol et. Bir işi eksiltmek, bir sınır koymak, bir nefes almak da ilerlemenin parçasıdır.",
    reflection: "Bugün takviminden değil, zihninden bir kalabalığı azalt.",
  },
  {
    id: "iyi-niyet",
    category: "soz",
    title: "İyi Niyet",
    quote: "Temiz bir niyet, en sıradan işi bile içten bir duaya çevirebilir.",
    source: "Günün Mektubu",
    body: "Her şey mükemmel başlamayabilir. Yine de niyetini temiz tutmak, günün dilini değiştirir. Bugün yaptığın küçük bir iyiliği görünür kılmana gerek yok.",
    reflection: "Bir işi sessizce güzelleştir ve orada bırak.",
  },
  {
    id: "emek-sessizligi",
    category: "soz",
    title: "Emeğin Sessizliği",
    quote: "En güzel emek, kimsenin görmediği halde devam edenidir.",
    source: "Günün Mektubu",
    body: "Her yaptığının görülmesi gerekmiyor. Bazı çabalar sadece sen bilesin diye var; ve tam da bu yüzden değerli kalıyor. Görülmemek bazen korunmaktır.",
    reflection: "Bugün görülmeyeceğini bildiğin bir iyilik yap.",
  },
  {
    id: "az-kelime",
    category: "soz",
    title: "Az Kelime",
    quote: "Az söylenen söz uzun dinlenir.",
    source: "Günün Mektubu",
    body: "Her söze cevap vermek zorunda değilsin. Bazen susmak da bir duruş, hatta bir şefkat biçimidir. Konuşmanın değerini de sessizlik belirler.",
    reflection: "Bugün bir tartışmayı söylediğinle değil, sustuğunla yumuşat.",
  },
  {
    id: "esigin-onunde",
    category: "soz",
    title: "Eşiğin Önünde",
    quote: "Bazı günler yapılacak tek şey, eşiğin önünde biraz durmaktır.",
    source: "Günün Mektubu",
    body: "Her zaman ileri atılmak zorunda değilsin. Bir karar eşiğinde durup bakmak, koşmaktan daha cesurdur. Acele edilen kararların bedelini genelde sonra ödersin.",
    reflection: "Kararsız olduğun bir konuda bugün karar vermemeye izin ver.",
  },
  {
    id: "kirik-parcalar",
    category: "soz",
    title: "Kırık Parçalar",
    quote: "İnsan kırıldığı yerden değil, onardığı yerden tanınır.",
    source: "Günün Mektubu",
    body: "Bugün eksik hissettiğin bir yanını yargılamadan izle. Kırılmak kaybetmek değil; nasıl onarıldığın sana aittir. Onarımın izi bazen tamamlanmışlıktan güzeldir.",
    reflection: "Bir kırığı sert yargılamak yerine ona yumuşak bir cümleyle bak.",
  },
  {
    id: "yolun-ortasi",
    category: "soz",
    title: "Yolun Ortası",
    quote: "Yolda olduğunun kanıtı, hâlâ yorulabiliyor olmandır.",
    source: "Günün Mektubu",
    body: "Yorgunluk başarısızlık değil; bir mesafenin sessiz teslim belgesidir. Bugünkü ağırlık, dünkü adımlarının toplamı; yani hiç değilse attığın adımlar sayıldı.",
    reflection: "Bugün bir şeyi bitirmek yerine sadece devam et.",
  },

  /* === Sükunet === */
  {
    id: "sukunet-defteri",
    category: "sukunet",
    title: "Sessiz Sayfa",
    quote: "Kalabalığın içinde bile insan kendine küçük bir sessizlik açabilir.",
    source: "Günün Mektubu",
    body: "Bugün seslerin hepsine cevap vermek zorunda değilsin. Bazı çağrılar bekleyebilir, bazı düşünceler geçip gidebilir, bazı cümleler söylenmeden de şefkatli kalabilir.",
    reflection: "Telefonu bir kenara koyup üç dakika sadece bulunduğun yerde kal.",
  },
  {
    id: "sukunet-su",
    category: "sukunet",
    title: "Dingin Su",
    quote: "Su durulunca dibini gösterir; insan da biraz sakinleşince yolunu görür.",
    source: "Günün Mektubu",
    body: "Bugün karar vermeden önce içindeki suyun durulmasını bekle. Tepki ile cevap arasında kısa bir mesafe var; o mesafe bazen bütün günü kurtarır.",
    reflection: "Bir şeye hemen cevap vermeden önce bir bardak su iç.",
  },
  {
    id: "sukunet-pencere",
    category: "sukunet",
    title: "Pencere Payı",
    quote: "Her günün bir penceresi vardır; zihnine biraz hava girsin.",
    source: "Günün Mektubu",
    body: "Zihin çok çalışırken bedene döndüğün her an küçük bir iyileşme. Günde birkaç dakikalık bir pencere, bütün odayı tazeleyebilir.",
    reflection: "Bugün beş dakika hiçbir şey yapmadan sadece dışarı bak.",
  },
  {
    id: "sukunet-dag",
    category: "sukunet",
    title: "Dağın İçi",
    quote: "Dağ sessizliği içeride başlar.",
    source: "Günün Mektubu",
    body: "Etrafın gürültülü olsa bile içinde taşıyabileceğin bir sessizlik var. Onu icat etmiyorsun; sadece hatırlıyorsun. O senden önce oradaydı.",
    reflection: "Gözlerini birkaç saniye kapat, nefes al, sonra aç.",
  },
  {
    id: "sukunet-aksam",
    category: "sukunet",
    title: "Akşamın Ellerinde",
    quote: "Akşam, günün saçlarını okşayan sakin bir eldir.",
    source: "Günün Mektubu",
    body: "Akşam gelince günün hızını bırak. Yatmadan önceki bir saat, ertesi sabahın rengini belirler. Ertesi gün iyi bir gün olsun diye bugünü iyi kapat.",
    reflection: "Uyumadan önce ekranı kapat, birkaç dakika sessiz kal.",
  },
  {
    id: "sukunet-sabah",
    category: "sukunet",
    title: "Sabah Sessizliği",
    quote: "Sabahın en erken sesi, içinin sesi olsun.",
    source: "Günün Mektubu",
    body: "Günün ilk yarım saati en değerli paydır. Onu başkalarına vermeden önce kendine ayır. Sabah sessiz başlayan gün, akşam sakin biter.",
    reflection: "Sabah telefona uzanmadan önce bir nefes al.",
  },
  {
    id: "sukunet-yuruyus",
    category: "sukunet",
    title: "Kısa Yürüyüş",
    quote: "Yürümek, düşünceleri hafiften çözen bir ilâçtır.",
    source: "Günün Mektubu",
    body: "Zihin dolu olduğunda söze değil, adıma başvur. Yirmi dakikalık yavaş bir yürüyüş, iki saatlik düşünmekten daha hafif bir sonuç bırakabilir.",
    reflection: "Bugün hiçbir hedefi olmayan kısa bir yürüyüş yap.",
  },

  /* === Umut === */
  {
    id: "umut-isik",
    category: "umut",
    title: "Küçük Işık",
    quote: "Umut, yol bulanıkken bile küçük bir ışık taşıyabilmektir.",
    source: "Günün Mektubu",
    body: "Bugün kesin cevapların olmayabilir. Yine de iyiye doğru minicik bir hamle yapabilirsin. Umut bazen büyük cümlelerle değil, temiz bir başlangıçla gelir.",
    reflection: "Bugün başlatabileceğin en küçük iyi şey ne?",
  },
  {
    id: "umut-yarin",
    category: "umut",
    title: "Yarın Payı",
    quote: "Bugün eksik kaldıysa, yarının içinde hâlâ tamamlanacak bir yer vardır.",
    source: "Günün Mektubu",
    body: "Kendini tek bir günün sonucuyla ölçme. Bazı emekler hemen görünmez; bazı cevaplar toprağın altında kök salar. Sen iyi olanı sulamaya devam et.",
    reflection: "Bugünden yarına taşıyacağın tek iyi niyeti seç.",
  },
  {
    id: "umut-tohum",
    category: "umut",
    title: "Tohum",
    quote: "Her iyi niyet, içinde bir tohum taşır.",
    source: "Günün Mektubu",
    body: "Bugün sonucu görünmese de, eken eldir seninki. Toprağın altında çalışan da vardır; sen temiz niyet ekmeye devam et. Büyümek zaman alır; yeşermek aniden gelir.",
    reflection: "Bugün sessizce başlattığın bir şeyi hatırla ve bırakma.",
  },
  {
    id: "umut-yeniden",
    category: "umut",
    title: "Yeniden",
    quote: "Her gün yeniden başlama hakkı, insana verilmiş en büyük sadakalardan biridir.",
    source: "Günün Mektubu",
    body: "Dünün seni bugüne kilitlemesi gerekmiyor. Bugün, kendine taze bir sayfa çıkaran küçük bir sabahtır. Dünü değil, bugünü yazmaya izin ver.",
    reflection: "Bir alışkanlığa bugün bir kez daha başla.",
  },
  {
    id: "umut-kibrit",
    category: "umut",
    title: "Bir Kibrit",
    quote: "Karanlık ne kadar uzun olursa olsun, bir kibrit bazen yeter.",
    source: "Günün Mektubu",
    body: "Bazı anlarda büyük çözümler yok, ama küçük bir iyi yapmak yeter. Bir cümle, bir arama, bir teşekkür, bir nefes. Küçük ışıklar da karanlığı kırar.",
    reflection: "Bugün kendine iyi gelecek küçük bir şey yap.",
  },
  {
    id: "umut-gec-degil",
    category: "umut",
    title: "Geç Değil",
    quote: "Yolun ortasında hatırlamak, hiç hatırlamamaktan büyük bir iyiliktir.",
    source: "Günün Mektubu",
    body: "Geç başladığını düşündüğün bir şeye bugün dönebilirsin. Zamanın akışı geriye gitmez, ama yönün değiştirilebilir. Her dönüş bir ilk adımdır.",
    reflection: "Bırakmış olduğun bir niyete bugün bir adım yaklaş.",
  },
  {
    id: "umut-ufuk",
    category: "umut",
    title: "Ufkun İnadı",
    quote: "Ufuk, görebildiğinden biraz daha uzaktır; ama her adımla değişir.",
    source: "Günün Mektubu",
    body: "Bugün çözüme ulaşman gerekmiyor. Sadece yönü tutmak yeter. Ufuk sana bakmaz; sen ona baktıkça varlığı artar.",
    reflection: "Bugün ufuk yönünde çok küçük bir adım at.",
  },

  /* === Şükür === */
  {
    id: "sukur-kucuk",
    category: "sukur",
    title: "Küçük Şükür",
    quote: "Büyük şükürler, küçük farkındalıklarla başlar.",
    source: "Günün Mektubu",
    body: "Bir bardak suyun, bir kapıyı açan anahtarın, bir iyi günün hatırı vardır. Onları hızlıca geçme. Hayatın çoğu detaydadır, yüzeyinde değil.",
    reflection: "Bugün fark ettiğin üç küçük iyi şeyi yaz.",
  },
  {
    id: "sukur-iste-bu",
    category: "sukur",
    title: "İşte Bu",
    quote: "Şükür, elindekiyle barışmaktır.",
    source: "Günün Mektubu",
    body: "Her şey eksik görünür ama içinde bir yeter kısım vardır. Bugün ona bir süre bakmayı dene. İstediğin değil, elindeki konuşsun.",
    reflection: "Şu an sahip olduğun bir şeye sadece teşekkür et.",
  },
  {
    id: "sukur-beden",
    category: "sukur",
    title: "Beden",
    quote: "Nefes almak, sessiz bir minnet biçimidir.",
    source: "Günün Mektubu",
    body: "Bedenin bugün çalıştıysa, bir teşekkürü hak ediyor. Basit, mütevazı, gerçek. Onu sadece sonuçları için değil, sana eşlik ettiği için sev.",
    reflection: "Bugün bedenine nazik ol: iyi otur, iyi ye, iyi uyu.",
  },
  {
    id: "sukur-tanidik-yuz",
    category: "sukur",
    title: "Tanıdık Yüz",
    quote: "Hayatında iyi olan bir yüzü unutma.",
    source: "Günün Mektubu",
    body: "Sana iyi davrananları saymak da bir namazdır. Bir mesaj, bir sesli arama, bir teşekkür, bir bağ. İnsan hatırlandıkça genişler.",
    reflection: "Bugün bir kişiye neden minnettar olduğunu söyle.",
  },
  {
    id: "sukur-dun-bugun",
    category: "sukur",
    title: "Dün ve Bugün",
    quote: "Dün seni bugüne taşıyan birçok şey vardı; çoğunu fark etmedin.",
    source: "Günün Mektubu",
    body: "Dünün görünmeyen destekleri bugünün içinde. Bazı şükürler, sonradan anlaşılır. Sonradan olsun, hiç olmasından iyidir.",
    reflection: "Geriye bakıp seni taşıyan bir şeyi hatırla.",
  },
  {
    id: "sukur-kucuk-mutluluklar",
    category: "sukur",
    title: "Küçük Mutluluklar",
    quote: "Mutluluk büyük bir adres değildir; küçük odalarda oturur.",
    source: "Günün Mektubu",
    body: "Bir sıcak çay, sabah ışığı, temiz bir ev, iyi bir uyku. Bunlar kaçırılmaz ayrıntılar. Büyük haberleri beklerken küçükleri kaçırma.",
    reflection: "Bugün küçük bir hazzın tadını acele etmeden al.",
  },
  {
    id: "sukur-yeter",
    category: "sukur",
    title: "Yetenler",
    quote: "Bir insanın en büyük zenginliği, 'yeter' diyebildiği yerdir.",
    source: "Günün Mektubu",
    body: "Daha fazlasını istemek bazen iyi, ama yetinebilmek bir olgunluktur. Bugün bir sınırı kabul etmenin huzurunu dene. Yetmeyi bilmek de bir ustalıktır.",
    reflection: "Bugün 'yeter' diyerek bir isteği bırak.",
  },
];

/* ------------------------- 2. YARDIMCILAR -------------------------------- */

const STORAGE = {
  favorites: "gunun-mektubu:favorites",
  notePrefix: "gunun-mektubu:note:",
  theme: "gunun-mektubu:theme",
  streak: "gunun-mektubu:streak",
};

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return startOfDay(result);
}

function diffInDays(a, b) {
  const ms = startOfDay(a) - startOfDay(b);
  return Math.round(ms / 86400000);
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatHumanDate(date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
  }).format(date);
}

function formatWeekday(date) {
  return new Intl.DateTimeFormat("tr-TR", { weekday: "long" }).format(date);
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isSameDay(a, b) {
  return formatDateKey(a) === formatDateKey(b);
}

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage dolu ya da kapalı olabilir */
  }
}

function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* pass */
  }
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(null, args), delay);
  };
}

/* ---------------------- Mektup seçim mantığı ----------------------------- */

function getPool(category) {
  if (category === "hepsi") return letters;
  return letters.filter((letter) => letter.category === category);
}

function getLetterForDate(date, category) {
  const pool = getPool(category);
  if (pool.length === 0) return letters[0];
  const dateKey = formatDateKey(date);
  const index = hashString(`${dateKey}:${category}`) % pool.length;
  return pool[index];
}

function getRandomLetter(exclude) {
  const available = letters.filter((l) => l.id !== exclude?.id);
  const pool = available.length > 0 ? available : letters;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ---------------------- Favori / Not kayıt ------------------------------- */

function getFavoriteItems() {
  return getStorage(STORAGE.favorites, []).map((item) => {
    if (typeof item === "string") {
      return { id: item, dateKey: null, category: null, savedAt: null };
    }
    return item;
  });
}

function getFavoriteIds() {
  return getFavoriteItems().map((item) => item.id);
}

function setFavoriteItems(items) {
  setStorage(STORAGE.favorites, items);
}

function noteKeyFor(date) {
  return `${STORAGE.notePrefix}${formatDateKey(date)}`;
}

function hasNoteFor(date) {
  const value = getStorage(noteKeyFor(date), "");
  return typeof value === "string" && value.trim().length > 0;
}

function isDateFavorited(date) {
  const dateKey = formatDateKey(date);
  return getFavoriteItems().some((item) => item.dateKey === dateKey);
}

function getAllNoteDates() {
  const result = [];
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (key && key.startsWith(STORAGE.notePrefix)) {
      const dateKey = key.slice(STORAGE.notePrefix.length);
      const value = getStorage(key, "");
      if (typeof value === "string" && value.trim().length > 0) {
        result.push({ dateKey, value: value.trim() });
      }
    }
  }
  return result.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
}

/* ------------------------- 3. TEMA YÖNETİMİ ------------------------------ */

const theme = {
  get() {
    return getStorage(STORAGE.theme, "auto");
  },

  set(value) {
    document.documentElement.setAttribute("data-theme", value);
    setStorage(STORAGE.theme, value);
    this.updateMetaColor();
  },

  toggle() {
    const current = this.get();
    const isDarkNow = this.isEffectivelyDark();
    /* auto → açıkça zıt moda geç, sonra manuelden auto'ya dön döngüsü */
    if (current === "auto") {
      this.set(isDarkNow ? "light" : "dark");
    } else if (current === "dark") {
      this.set("light");
    } else {
      this.set("dark");
    }
  },

  isEffectivelyDark() {
    const current = this.get();
    if (current === "dark") return true;
    if (current === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  },

  updateMetaColor() {
    const color = this.isEffectivelyDark() ? "#1c1814" : "#fbf4e3";
    let meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = color;
  },

  init() {
    this.set(this.get());
    /* sistem tercihi değişirse auto modda meta rengi güncellensin */
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener?.("change", () => {
      if (this.get() === "auto") this.updateMetaColor();
    });
  },
};

/* --------------------------- 4. DURUM ------------------------------------ */

const state = {
  activeDate: startOfDay(new Date()),
  category: "hepsi",
  currentLetter: null,
  favoritesFilter: "",
};

const elements = {
  archiveList: document.querySelector("#archiveList"),
  archiveRange: document.querySelector("#archiveRange"),
  categoryControl: document.querySelector("#categoryControl"),
  categoryLabel: document.querySelector("#categoryLabel"),
  copyButton: document.querySelector("#copyButton"),
  dailyNote: document.querySelector("#dailyNote"),
  dateLabel: document.querySelector("#dateLabel"),
  exportNotesButton: document.querySelector("#exportNotesButton"),
  favoriteButton: document.querySelector("#favoriteButton"),
  favoriteCount: document.querySelector("#favoriteCount"),
  favoritesList: document.querySelector("#favoritesList"),
  favoritesSearch: document.querySelector("#favoritesSearch"),
  letterBody: document.querySelector("#letterBody"),
  letterCard: document.querySelector("#letterCard"),
  letterNumber: document.querySelector("#letterNumber"),
  letterQuote: document.querySelector("#letterQuote"),
  letterReflection: document.querySelector("#letterReflection"),
  letterSource: document.querySelector("#letterSource"),
  letterTitle: document.querySelector("#letterTitle"),
  letterTotal: document.querySelector("#letterTotal"),
  noteCounter: document.querySelector("#noteCounter"),
  noteStatus: document.querySelector("#noteStatus"),
  openLetterButton: document.querySelector("#openLetterButton"),
  randomButton: document.querySelector("#randomButton"),
  shareButton: document.querySelector("#shareButton"),
  streakBadge: document.querySelector("#streakBadge"),
  streakCount: document.querySelector("#streakCount"),
  themeToggle: document.querySelector("#themeToggle"),
  toast: document.querySelector("#toast"),
  weekdayLabel: document.querySelector("#weekdayLabel"),
};

/* ---------------------- Toast bildirim ----------------------------------- */

let toastTimer = null;
function showToast(message, variant = "forest") {
  elements.toast.textContent = message;
  elements.toast.dataset.variant = variant;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 1800);
}

/* ------------------------- 5. RENDER ------------------------------------- */

function getClosedButtonLabel() {
  return isSameDay(state.activeDate, new Date()) ? "Mektubu aç" : "Arşivi aç";
}

function renderCategories() {
  elements.categoryControl.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "category-tab";
    button.type = "button";
    button.setAttribute("role", "tab");
    button.textContent = category.label;
    button.setAttribute("aria-selected", String(category.id === state.category));
    button.addEventListener("click", () => {
      state.category = category.id;
      elements.letterCard.classList.add("is-sealed");
      render();
    });
    elements.categoryControl.append(button);
  });
}

function renderLetter() {
  const letter = state.currentLetter || getLetterForDate(state.activeDate, state.category);
  state.currentLetter = letter;
  const letterIndex = letters.findIndex((item) => item.id === letter.id) + 1;

  const categoryObject = categories.find((c) => c.id === letter.category);
  elements.categoryLabel.textContent = categoryObject?.label ?? "Mektup";
  elements.dateLabel.textContent = formatHumanDate(state.activeDate);
  elements.weekdayLabel.textContent = formatWeekday(state.activeDate);
  elements.letterNumber.textContent = `No. ${String(letterIndex).padStart(3, "0")}`;
  elements.letterTotal.textContent = `/ ${letters.length}`;
  elements.letterTitle.textContent = letter.title;
  elements.letterQuote.textContent = `"${letter.quote}"`;
  elements.letterSource.textContent = letter.source;
  elements.letterBody.textContent = letter.body;
  elements.letterReflection.textContent = letter.reflection;

  const noteValue = getStorage(noteKeyFor(state.activeDate), "");
  elements.dailyNote.value = noteValue;
  elements.noteStatus.textContent = noteValue ? "Kaydedildi" : "Boş";
  elements.noteCounter.textContent = `${noteValue.length} / 360`;

  const favoriteIds = getFavoriteIds();
  const isFavorite = favoriteIds.includes(letter.id);
  elements.favoriteButton.classList.toggle("is-active", isFavorite);
  elements.favoriteButton.querySelector("span").textContent = isFavorite ? "Favoride" : "Favorile";

  elements.openLetterButton.textContent = elements.letterCard.classList.contains("is-sealed")
    ? getClosedButtonLabel()
    : "Zarfı kapat";
}

function renderArchive() {
  elements.archiveList.innerHTML = "";
  const days = 14;
  elements.archiveRange.textContent = `Son ${days} gün`;

  for (let offset = 0; offset < days; offset += 1) {
    const archiveDate = addDays(startOfDay(new Date()), -offset);
    const letter = getLetterForDate(archiveDate, state.category);

    const button = document.createElement("button");
    button.className = "archive-item";
    button.type = "button";
    button.setAttribute(
      "aria-current",
      isSameDay(archiveDate, state.activeDate) ? "date" : "false",
    );

    const main = document.createElement("span");
    main.className = "archive-item-main";
    const strong = document.createElement("strong");
    strong.textContent = formatShortDate(archiveDate);
    const span = document.createElement("span");
    span.textContent = letter.title;
    main.append(strong, span);
    button.append(main);

    const indicators = document.createElement("span");
    indicators.className = "archive-indicators";
    if (hasNoteFor(archiveDate)) {
      const dot = document.createElement("span");
      dot.className = "indicator-dot indicator-dot--note";
      dot.title = "Notun var";
      indicators.append(dot);
    }
    if (isDateFavorited(archiveDate)) {
      const dot = document.createElement("span");
      dot.className = "indicator-dot indicator-dot--favorite";
      dot.title = "Favorilerde";
      indicators.append(dot);
    }
    if (indicators.childNodes.length > 0) button.append(indicators);

    button.addEventListener("click", () => {
      state.activeDate = archiveDate;
      state.currentLetter = null;
      elements.letterCard.classList.add("is-sealed");
      render();
    });
    elements.archiveList.append(button);
  }
}

function renderFavorites() {
  const favoriteItems = getFavoriteItems();
  elements.favoriteCount.textContent = String(favoriteItems.length);
  elements.favoritesList.innerHTML = "";

  const filter = state.favoritesFilter.trim().toLowerCase();
  const enriched = favoriteItems
    .map((item) => ({ item, letter: letters.find((l) => l.id === item.id) }))
    .filter(({ letter }) => Boolean(letter))
    .filter(({ letter, item }) => {
      if (!filter) return true;
      return (
        letter.title.toLowerCase().includes(filter) ||
        letter.quote.toLowerCase().includes(filter) ||
        letter.source.toLowerCase().includes(filter) ||
        (item.category && item.category.toLowerCase().includes(filter))
      );
    });

  if (favoriteItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Henüz favori mektup yok.";
    elements.favoritesList.append(empty);
    return;
  }

  if (enriched.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Aramaya uyan favori yok.";
    elements.favoritesList.append(empty);
    return;
  }

  enriched.forEach(({ item: favorite, letter }) => {
    const row = document.createElement("div");
    row.className = "favorite-row";

    const button = document.createElement("button");
    button.className = "favorite-item";
    button.type = "button";

    const main = document.createElement("span");
    main.className = "favorite-item-main";
    const strong = document.createElement("strong");
    strong.textContent = letter.title;
    const span = document.createElement("span");
    span.textContent = letter.source;
    main.append(strong, span);
    button.append(main);

    button.addEventListener("click", () => {
      state.category = favorite.category ?? letter.category;
      state.activeDate = favorite.dateKey ? parseDateKey(favorite.dateKey) : startOfDay(new Date());
      state.currentLetter = letter; /* doğrudan bu mektubu göster */
      elements.letterCard.classList.remove("is-sealed");
      render();
    });

    const remove = document.createElement("button");
    remove.className = "favorite-remove";
    remove.type = "button";
    remove.setAttribute("aria-label", `${letter.title} favoriden çıkar`);
    remove.title = "Favoriden çıkar";
    remove.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    remove.addEventListener("click", (event) => {
      event.stopPropagation();
      const items = getFavoriteItems().filter((i) => i.id !== letter.id);
      setFavoriteItems(items);
      showToast("Favorilerden çıkarıldı", "rose");
      render();
    });

    row.append(button, remove);
    elements.favoritesList.append(row);
  });
}

function render() {
  renderCategories();
  renderLetter();
  renderArchive();
  renderFavorites();
}

/* ------------------------- 6. ETKİLEŞİMLER ------------------------------ */

function toggleFavorite() {
  if (!state.currentLetter) return;
  const items = getFavoriteItems();
  const existingIndex = items.findIndex((item) => item.id === state.currentLetter.id);

  if (existingIndex >= 0) {
    items.splice(existingIndex, 1);
    showToast("Favorilerden çıkarıldı", "rose");
  } else {
    items.unshift({
      id: state.currentLetter.id,
      dateKey: formatDateKey(state.activeDate),
      category: state.category,
      savedAt: new Date().toISOString(),
    });
    showToast("Favorilere eklendi");
  }
  setFavoriteItems(items);
  render();
}

async function shareLetter() {
  if (!state.currentLetter) return;
  const shareText = [
    "Günün Mektubu",
    state.currentLetter.title,
    "",
    `"${state.currentLetter.quote}"`,
    `— ${state.currentLetter.source}`,
  ].join("\n");

  try {
    if (navigator.share) {
      await navigator.share({ title: "Günün Mektubu", text: shareText });
      return;
    }
    await navigator.clipboard.writeText(shareText);
    showToast("Panoya kopyalandı");
  } catch {
    showToast("Paylaşılamadı", "rose");
  }
}

async function copyLetter() {
  if (!state.currentLetter) return;
  const text = [
    state.currentLetter.title,
    "",
    `"${state.currentLetter.quote}"`,
    `— ${state.currentLetter.source}`,
    "",
    state.currentLetter.body,
    "",
    state.currentLetter.reflection,
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    showToast("Kopyalandı");
  } catch {
    showToast("Kopyalanamadı", "rose");
  }
}

function pickRandom() {
  const random = getRandomLetter(state.currentLetter);
  state.category = random.category;
  state.activeDate = startOfDay(new Date());
  state.currentLetter = random;
  elements.letterCard.classList.remove("is-sealed");
  render();
  showToast("Rastgele bir mektup geldi");
}

function exportNotes() {
  const notes = getAllNoteDates();
  if (notes.length === 0) {
    showToast("Henüz not yok", "rose");
    return;
  }
  const lines = [
    "# Günün Mektubu — Notlar",
    `# Dışa aktarılma tarihi: ${formatHumanDate(new Date())}`,
    `# Toplam ${notes.length} not`,
    "",
  ];
  notes.forEach(({ dateKey, value }) => {
    const date = parseDateKey(dateKey);
    lines.push(`## ${formatHumanDate(date)}`);
    lines.push(value);
    lines.push("");
  });
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gunun-mektubu-notlar-${formatDateKey(new Date())}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`${notes.length} not dışa aktarıldı`);
}

/* ----------------------- Notlar: debounced kayıt ------------------------- */

const saveNote = debounce((value) => {
  const key = noteKeyFor(state.activeDate);
  if (value.trim()) {
    setStorage(key, value);
    elements.noteStatus.textContent = "Kaydedildi";
  } else {
    removeStorage(key);
    elements.noteStatus.textContent = "Boş";
  }
  /* takvim göstergelerini güncelle */
  renderArchive();
}, 400);

/* ------------------------- 7. SERİ (STREAK) ----------------------------- */

const streak = {
  read() {
    return getStorage(STORAGE.streak, { count: 0, lastDate: null });
  },
  write(data) {
    setStorage(STORAGE.streak, data);
  },
  update() {
    const today = formatDateKey(new Date());
    const data = this.read();
    if (data.lastDate === today) return data;
    if (!data.lastDate) {
      const fresh = { count: 1, lastDate: today };
      this.write(fresh);
      return fresh;
    }
    const last = parseDateKey(data.lastDate);
    const gap = diffInDays(new Date(), last);
    const fresh = {
      count: gap === 1 ? data.count + 1 : 1,
      lastDate: today,
    };
    this.write(fresh);
    return fresh;
  },
  render() {
    const { count } = this.read();
    elements.streakCount.textContent = String(count);
    elements.streakBadge.dataset.active = count > 0 ? "true" : "false";
  },
};

/* ------------------------- 8. KLAVYE ------------------------------------ */

function handleKeydown(event) {
  /* Form alanındayken kısayolları bozma */
  const target = event.target;
  const isTyping =
    target instanceof HTMLElement &&
    (target.tagName === "TEXTAREA" ||
      target.tagName === "INPUT" ||
      target.isContentEditable);
  if (isTyping && event.key !== "Escape") return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  switch (event.key) {
    case "ArrowLeft":
      event.preventDefault();
      state.activeDate = addDays(state.activeDate, -1);
      state.currentLetter = null;
      elements.letterCard.classList.add("is-sealed");
      render();
      break;
    case "ArrowRight": {
      event.preventDefault();
      const next = addDays(state.activeDate, 1);
      if (next > startOfDay(new Date())) {
        showToast("Yarın için henüz erken", "rose");
        return;
      }
      state.activeDate = next;
      state.currentLetter = null;
      elements.letterCard.classList.add("is-sealed");
      render();
      break;
    }
    case " ":
    case "Spacebar":
      event.preventDefault();
      toggleEnvelope();
      break;
    case "f":
    case "F":
      event.preventDefault();
      toggleFavorite();
      break;
    case "n":
    case "N":
      event.preventDefault();
      elements.dailyNote.focus();
      break;
    case "r":
    case "R":
      event.preventDefault();
      pickRandom();
      break;
    case "t":
    case "T":
      event.preventDefault();
      theme.toggle();
      break;
    case "s":
    case "S":
      event.preventDefault();
      shareLetter();
      break;
    case "c":
    case "C":
      event.preventDefault();
      copyLetter();
      break;
    case "Escape":
      if (isTyping) target.blur();
      break;
  }
}

/* ------------------------- ZARF aç/kapat -------------------------------- */

function toggleEnvelope() {
  elements.letterCard.classList.toggle("is-sealed");
  elements.openLetterButton.textContent = elements.letterCard.classList.contains("is-sealed")
    ? getClosedButtonLabel()
    : "Zarfı kapat";
}

/* ------------------------- BAŞLATMA ------------------------------------ */

function bindEvents() {
  elements.openLetterButton.addEventListener("click", toggleEnvelope);
  elements.favoriteButton.addEventListener("click", toggleFavorite);
  elements.shareButton.addEventListener("click", shareLetter);
  elements.copyButton.addEventListener("click", copyLetter);
  elements.randomButton.addEventListener("click", pickRandom);
  elements.themeToggle.addEventListener("click", () => theme.toggle());
  elements.exportNotesButton.addEventListener("click", exportNotes);

  elements.dailyNote.addEventListener("input", (event) => {
    const value = event.target.value;
    elements.noteCounter.textContent = `${value.length} / 360`;
    elements.noteStatus.textContent = value ? "Kaydediliyor…" : "Boş";
    saveNote(value);
  });

  elements.favoritesSearch.addEventListener("input", (event) => {
    state.favoritesFilter = event.target.value;
    renderFavorites();
  });

  document.addEventListener("keydown", handleKeydown);

  /* Sekme kapanırken son notu zorla kaydet */
  window.addEventListener("beforeunload", () => {
    const value = elements.dailyNote.value;
    const key = noteKeyFor(state.activeDate);
    if (value.trim()) setStorage(key, value);
    else removeStorage(key);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol === "file:") return; /* file://de SW çalışmaz */
  navigator.serviceWorker.register("sw.js").catch(() => {
    /* sessiz geç */
  });
}

function init() {
  theme.init();
  bindEvents();
  streak.update();
  streak.render();
  render();
  registerServiceWorker();
}

init();
