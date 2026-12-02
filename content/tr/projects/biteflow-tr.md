---
slug: "biteflow"
translationKey: "biteflow"
title: "Biteflow tanıtım sitesi"
description: "Diş klinikleri ve diş laboratuvarları için vaka ve dosya yönetimi platformu Biteflow'un iki dilli tanıtım sitesi."
weight: 10
status: "live"
project_type: "client"
role: "Tanıtım sitesinin tasarımı ve geliştirilmesi"
year: ""
stack: ["Astro", "React islands", "Tailwind CSS 4", "Motion", "TypeScript"]
cover: ""
links:
  live: "https://bite-flow.com"
  repo: ""
  demo: ""
source: "closed"
---

Biteflow, diş klinikleri ve diş laboratuvarları için vaka ve dosya yönetimi platformu olarak geliştiriliyor. Ürün şu an "Yakında" aşamasında. Ben bu ürünün Türkçe ve İngilizce tanıtım sitesini geliştirdim.

## Teknik tercihler

- **Astro + React islands:** Sayfalar çoğunlukla statik üretilir, etkileşim gereken bölümler React island olarak eklenir.
- **Tailwind CSS 4, Motion ve TypeScript:** Stil, animasyon ve tip güvenliği için.
- **Dil anahtarları derleme anında zorlanır:** TR ve EN metinlerinin aynı anahtarlarla tutulmasını sağlayan bir derleme zamanı koruması var. Bir dilde eksik anahtar varsa derleme hata verir.
- **Sitemap kontrolü:** CI içinde, sitemap'teki `lastmod` tarihlerinin güncel olduğunu doğrulayan bir kontrol çalışır.

## Not

Site, MIT lisanslı Kite Astro temasından uyarlanmıştır; üzerine kendi bileşenlerimi, içerik yapısını ve iki dilli altyapıyı ekledim. Site müşteri işi olduğu için kaynak kodu kapalıdır.
