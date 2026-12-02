# Değişiklik Günlüğü

Bu dosya [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) biçimini izler ve site [Anlamsal Sürümleme](https://semver.org/lang/tr/) (SemVer) kullanır.

Sürüm numarası MAJOR.MINOR.PATCH biçimindedir: MAJOR = site yapısı veya URL değişikliği (mevcut bağlantıları bozar), MINOR = yeni bölüm, özellik veya sayfa, PATCH = hata düzeltmesi, metin düzeltmesi, stil ayarı. Tek başına blog yazıları sürüm artışı gerektirmez.

## [1.4.0] - 2026-12-02

### Eklendi
- `diagram` kısa kodu: `static/` altındaki SVG'yi sayfaya satır içi ekler, açık/koyu temaya uyar; isteğe bağlı ikinci parametre erişilebilir etiket (`aria-label`) olur.
- "DLP Nedir?" yazısına (TR ve EN) kapsam katmanları, iş akışı ve devreye alma aşamaları diyagramları; Türkçe yazı için Türkçe diyagramlar.
- DLP yazısına ağ DLP'si, eşleştirme yöntemleri örnekleri ve önce denetim (yalnızca kayıt) modunda devreye alma notu.
- Yazı sayfalarında başlığın altında okuma süresi ve yayın tarihi şablondan otomatik gösterilir; içerik sonradan değiştiyse "Son güncelleme" tarihi de eklenir (Git geçmişinden).
- "DLP Nedir?" yazısı için sosyal medya paylaşım görselleri (`static/images/og/`, 1200×630); paylaşımlarda büyük önizleme kartı çıkar.
- DLP yazısı Network DLP Lab projesine bağlandı (`projeler: ["network-dlp"]` ve "Teoriden laboratuvara" bölümü); proje sayfasında da ilgili yazı olarak listelenir.
- DLP yazısına TLS incelemesi, üretken yapay zekâ araçları, EDM / Luhn doğrulama / OCR / ML sınıflandırıcılar, SIEM/SOAR, fail-open / fail-closed ve "DLP, CASB ve DSPM farkı" SSS maddesi eklendi.

### Değiştirildi
- İçerik dosyaları `-tr` / `-en` sonekleriyle yeniden adlandırıldı; sayfalar dile özgü adresler (slug) kullanır, çeviriler `translationKey` ile bağlıdır (ör. `/tr/iletisim/`, `/tr/bulten/`, `/en/thank-you/`, İngilizce proje adresleri).
- Bülten formu: açıklama kısaltıldı ("Get notified about new posts." / "Yeni yazılardan haberdar ol."), varsayılan "Signup for news and special offers!" yazısı kaldırıldı; e-posta alanında örnek adres gösterilir (`you@example.com` / `adiniz@example.com`), soluk renkte.
- DLP yazısının mevzuat bölümü iki dilde de Türkiye (KVKK), ABD (CCPA/CPRA, HIPAA, eyalet bildirim kanunları, SEC) ve AB (GDPR, NIS2) alt başlıklarına ayrıldı; bildirim süreleri ve kaynak bağlantıları eşitlendi.
- DLP yazısının başlığı arama için "What Is DLP (Data Loss Prevention)?" / "DLP (Veri Kaybını Önleme) Nedir?" oldu; açıklamalar yenilendi, tekrar eden cümleler ve gereksiz temkinli ifadeler azaltıldı; EN ve TR sürümler eşitlendi.
- Diyagramlar dar ekranlarda en az 720 px genişlikte kalır ve kendi içinde yatay kaydırılır; telefonda yazılar okunur.
- İçindekiler tablosunda etkin başlık kaydırma konumuna göre işaretlenir; başlığa atlarken üst menünün altında kalmaz.
- `.gitignore` Hugo'ya göre sadeleştirildi; `.hugo_build.lock` artık izlenmiyor.

### Düzeltildi
- İçerik dosyaları dile göre yeniden adlandırılınca değişen 8 eski adres (5 İngilizce proje sayfası, `/en/thanks/`, `/tr/contact/`, `/tr/newsletter/`) yeni adreslerine yönlendirilir; kökteki eski `/contact/` ve `/newsletter/` yönlendirmeleri doğrudan `/tr/iletisim/` ve `/tr/bulten/` sayfalarına gider.
- Numaralı listenin içindeki madde işaretli alt listeler de numaralı görünüyordu (tema kuralı); artık madde işaretiyle gösterilir.
- Yazının başına elle yazılan, zamanla eskiyen okuma süresi / tarih satırı kaldırıldı.
- Yazı sayfalarında başlık görünmüyordu; artık yazının başında `h1` olarak gösteriliyor.
- Türkçe DLP yazısındaki olmayan dosyalara işaret eden iki kırık görsel kaldırıldı.

### Kaldırıldı
- Kullanılmayan `clock.jpg`, `pottery.jpg` ve `thanks.jpg` görselleri.

## [1.3.0] - 2026-12-02

### Eklendi
- Yayında yazı yokken yazılar sayfasında "Çok yakında / Coming soon" mesajı.
- Ubuntu terminal istemi biçiminde logo: `eren@erturk:~$` (Ubuntu Sans Mono, yeşil `$`). Menüdeki "Eren Ertürk" yazısının yerini alır; açık temada koyu (`static/logo.svg`), koyu temada açık renk (`static/logo-dark.svg`) sürüm gösterilir.

### Değiştirildi
- Ana sayfadaki "Neler Yapıyorum" kutuları güncel projelere göre yeniden yazıldı; emojiler yerine terminal yolu etiketleri (`~/web`, `~/security`, `~/tools`).
- Favicon "ee_" monogramından `~/` işaretine geçti (`~` ve terminal yeşili `/`); 16 px'te daha belirgin. Açık temada açık, koyu temada koyu renkli: `favicon.svg` sistem temasına göre değişir; `favicon.ico` (16/32/48 px) ve `apple-touch-icon.png` açık sürümdür.
- Tarayıcı arayüz rengi (`theme-color`) açık/koyu sistem temasına göre ayarlanır.
- `design/favicon.pen`: logo ve favicon taslak panoları eklendi.

## [1.2.0] - 2026-12-01

### Eklendi
- Siteye özel favicon: Ubuntu Sans Mono ile “ee_” monogramı (terminal imleci). `favicon.svg` karanlık modda renklerini tersine çevirir; `favicon.ico` (16/32/48 px) ve `apple-touch-icon.png` (180 px) eklendi.
- Favicon tasarım kaynağı `design/favicon.pen`.

### Değiştirildi
- Temanın varsayılan `favicon.ico` dosyası yeni ikonla değiştirildi.

## [1.1.1] - 2026-12-01

### Değiştirildi
- Proje kartlarında kullanılan teknolojiler sağ alta, proje türü sol alta taşındı.

### Düzeltildi
- Karanlık modda "Canlı" durum yazısı artık ana metin renginde.
- Proje kartlarının iç boşlukları artırıldı.

## [1.1.0] - 2026-12-01

### Eklendi
- Projeler bölümü: her proje için ayrı sayfa, durum (canlı, geliştiriliyor, yakında, arşiv) ve tür (ürün, müşteri işi, açık kaynak, laboratuvar) etiketleri.
- Arşivlenen projeler için "Önceki projeler" alanı.
- Yazıları projelere bağlayan `projeler` taksonomisi.
- Proje arşetipi (`archetypes/projects.md`).
- 5 taslak yazı iskeleti.

### Değiştirildi
- Projeler sayfası tek elle yazılmış sayfadan bölüme (section) taşındı.
- Proje listesi sade kart tasarımına geçirildi: başlık, durum, kısa açıklama ve tek satır meta bilgi.
- Hugo'da ayrılmış olan `kind` alan adı `project_type` olarak yeniden adlandırıldı.

## [1.0.0] - 2026-11-30

İlk kayıtlı sürüm (temel durum).

### Eklendi
- Hugo ve monochrome teması ile kurulmuş iki dilli (TR/EN) site; varsayılan dil İngilizce, Türkçe sayfalar `/tr/` altında ve eski URL'lerden yönlendirmeli.
- Blog ve yeni yazı ekleme rehberi.
- MailerLite ile bülten aboneliği.
- Spam korumalı (honeypot) iletişim formları ve teşekkür sayfaları.
- GitHub Pages ile yayın ve `erenerturk.tech` özel alan adı.
- Cloudflare Web Analytics.
