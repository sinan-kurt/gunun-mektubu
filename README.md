# Günün Mektubu

Her gün değişen kısa mektup deneyimi. Statik çalışır — sunucu ya da kurulum gerektirmez.

## Çalıştırma

`index.html` dosyasını tarayıcıda açmak yeterlidir.

İsteğe bağlı olarak çevrimdışı desteği (Service Worker) için dosyaları basit bir HTTP sunucusundan sunmak gerekir:

```bash
# Python 3 ile
python3 -m http.server 8000
# sonra tarayıcıda http://localhost:8000 adresine git
```

`file://` üzerinden açıldığında uygulama tamamen çalışır; yalnızca Service Worker devre dışı kalır.

## Özellikler

- **37 mektup, 6 kategori** — *Hepsi, Ayet, Özlü söz, Sükunet, Umut, Şükür*.
- **Gün + kategori başına sabit seçim** — aynı tarih ve aynı kategori her zaman aynı mektubu gösterir (hash tabanlı, deterministik).
- **Rastgele mektub**u — serendipite için `R` tuşu ya da zar butonu.
- **14 günlük arşiv** — o günde notun varsa yeşil, favorin varsa gül rengi bir nokta görürsün.
- **Not defteri** — tarih başına not, yazarken otomatik kaydedilir (debounced, 400 ms).
- **Favoriler** — arama, listeden tek tıkla silme, kaydedildiği tarih ve kategori ile geri dönme.
- **Seri (streak)** — peş peşe kaç gün mektup açtığın topbar'da gösterilir.
- **Dışa aktarma** — tüm notlar tek bir `.txt` dosyası olarak indirilebilir (Markdown başlıklı).
- **Aydınlık / karanlık / otomatik tema** — `T` tuşu veya ay-güneş butonu. Sistem tercihi otomatik algılanır.
- **Klavye kısayolları** — aşağıya bak.
- **PWA** — ana ekrana kurulabilir, çevrimdışı çalışır.
- **Paylaş** — `navigator.share` destekleniyorsa OS menüsü, yoksa panoya kopyalar.
- **Erişilebilirlik** — `prefers-reduced-motion`, ARIA etiketleri, odak yönetimi, klavye gezintisi.

## Klavye kısayolları

| Tuş | Eylem |
|-----|-------|
| `←` `→` | Önceki / sonraki gün |
| `Boşluk` | Mektubu aç / kapat |
| `F` | Favorile |
| `N` | Nota odaklan |
| `R` | Rastgele mektup |
| `T` | Temayı değiştir |
| `S` | Paylaş |
| `C` | Metni kopyala |
| `Esc` | Not alanından çık |

Bir metin alanında yazarken kısayollar pasifleşir (Esc hariç).

## Dosya yapısı

```
gunun-mektubu/
├── index.html       # işaret ve yapı
├── styles.css       # tema sistemi, tipografi, animasyonlar
├── app.js           # içerik havuzu + mantık (tek dosya, build-free)
├── manifest.json    # PWA manifesti
├── sw.js            # Service Worker (çevrimdışı)
└── README.md        # bu dosya
```

## Depolama

Tüm veriler tarayıcının `localStorage` alanında tutulur. İsteyen dışa aktarabilir; silen her şeyi siler.

| Anahtar | İçerik |
|---------|--------|
| `gunun-mektubu:favorites` | `[{ id, dateKey, category, savedAt }]` |
| `gunun-mektubu:note:YYYY-MM-DD` | Günün notu (string) |
| `gunun-mektubu:theme` | `"light" \| "dark" \| "auto"` |
| `gunun-mektubu:streak` | `{ count, lastDate }` |

## İçerik ekleme

`app.js` dosyasındaki `letters` dizisine yeni bir nesne eklemek yeterli:

```js
{
  id: "benzersiz-id",      // kararlı olmalı; değiştirince favori bağları kopar
  category: "sukur",       // categories dizisindeki bir id
  title: "Başlık",         // 1–3 kelime
  quote: "Ana alıntı.",    // tek cümle
  source: "Kaynak",        // örn. "Günün Mektubu" ya da "Kur'an, Sure x:y"
  body: "Gövde metni...",  // 2–3 cümlelik bir mini-deneme
  reflection: "Bugünün küçük niyeti.", // tek satır öneri
}
```

Kategori eklemek için `categories` dizisine bir satır yeter.

## Tasarım notları

Tipografi: **Fraunces** (başlıklar, OPSZ ve SOFT axisleriyle organik), **EB Garamond** (gövde) ve **Caveat** (el yazısı hitap ve imza). Renk paleti "mum mührü + zeytin + altın" üçlüsü — her iki temada da aynı karakter korunur; karanlık mod "lambanın altında okuma" hissi verir, açık mod ise "sabah ışığında okunan bir mektup".

## Lisans

Koda herhangi bir lisans eklenmemiştir; kişisel kullanım içindir.
