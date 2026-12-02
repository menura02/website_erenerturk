---
slug: "network-dlp"
translationKey: "network-dlp"
title: "Network DLP Laboratuvarı"
description: "Ağ üzerinden giden dosya yüklemelerini ICAP ile yakalayıp karar mekanizmasına bağlayan, üretim ürünü olmayan bir güvenlik laboratuvarı."
weight: 30
status: "in-progress"
project_type: "lab"
role: "Tasarım ve geliştirme"
year: ""
stack: ["C#", ".NET 10", "Squid", "ICAP"]
cover: ""
links:
  live: ""
  repo: ""
  demo: ""
source: "closed"
---

Bu proje bir güvenlik laboratuvarıdır; **üretimde kullanılacak bir DLP ürünü değildir.** Amaç, ağdan çıkan dosya yüklemelerinin proxy seviyesinde nasıl yakalanıp denetlenebileceğini uçtan uca denemek ve bu akıştaki tasarım kararlarını görünür kılmaktır.

## Akış

```text
Windows istemci
   |
   v
Squid proxy (3128)
   |  ICAP REQMOD / RESPMOD
   v
LabIcapAdapter (.NET 10)
   |  yüklenen dosya baytlarını çıkarır
   v
Karar: LabDlpMock  veya  loopback manuel operatör paneli
   |  allow / block / uninspectable / error / timeout
   v
allow  -> istek hedefe iletilir
block  -> ICAP yanıtında HTTP 403
   |
   v
LabReceiver: teslimatı SHA-256 ile doğrular
```

LabIcapAdapter şu yüklemelerden dosya baytlarını çıkarır: genel multipart ve ham (raw) yüklemeler, Outlook/Graph ekleri ve bir Gmail pilotu.

## Önemli tasarım kararları

- **Sağlayıcı soyutlaması:** Analiz, `IContentAnalysisService` arayüzü ve normalize edilmiş bir `AnalysisRequest` üzerinden yapılır; karar kaynağı değiştirilebilir.
- **Doğrulanan sahte yanıt:** Mock'un cevabındaki bayt sayısı veya SHA-256 gönderilen içerikle uyuşmuyorsa yanıt reddedilir.
- **Yapılandırılabilir hata davranışı:** İncelenemeyen (uninspectable) içerik için fail-open veya fail-closed seçilebilir.
- **Günlüklerde hassas veri yok:** Dosya içeriği, dosya adları, çerezler ve yetkilendirme başlıkları loglanmaz.
- **Kontrol yüzeyleri yalnızca loopback:** Operatör paneli ve benzeri kontrol uçları sadece yerel makineden erişilebilir.

## Sınırlar

- Gerçek bir DLP motoru yok; kararlar mock veya manuel inceleme ile verilir.
- Politika yönetimi yok.
- Durum bellekte tutulur, kalıcı değildir.
