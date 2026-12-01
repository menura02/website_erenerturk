# Değişiklik Günlüğü

Bu dosya [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) biçimini izler ve site [Anlamsal Sürümleme](https://semver.org/lang/tr/) (SemVer) kullanır.

Sürüm numarası MAJOR.MINOR.PATCH biçimindedir: MAJOR = site yapısı veya URL değişikliği (mevcut bağlantıları bozar), MINOR = yeni bölüm, özellik veya sayfa, PATCH = hata düzeltmesi, metin düzeltmesi, stil ayarı. Tek başına blog yazıları sürüm artışı gerektirmez.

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
