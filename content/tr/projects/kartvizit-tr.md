---
slug: "kartvizit"
translationKey: "kartvizit"
title: "Kartvizit"
description: "QR kodu okutunca profil sayfasını açan, kişiyi telefona kaydettiren ve ziyaretçinin kendi bilgilerini bırakmasını sağlayan dijital kartvizit."
weight: 40
status: "in-progress"
project_type: "product"
role: "Tasarım ve geliştirme"
year: ""
stack: ["Cloudflare Workers", "Supabase"]
cover: ""
links:
  live: ""
  repo: ""
  demo: ""
source: "closed"
---

Kartvizit, basılı kartvizitin yerini almayı hedefleyen bir dijital kartvizit. QR kod okutulduğunda profil sayfası açılır.

## Ne yapar

- Profil sayfasını gösterir.
- Kişiyi telefonun rehberine kaydettirir (`.vcf` dosyası, Android için intent ile).
- Ziyaretçinin kendi iletişim bilgilerini bırakmasına izin verir.

Web tarafı bir Cloudflare Worker üzerinde çalışır, veriler Supabase'de tutulur. Proje geliştirme aşamasındadır.
