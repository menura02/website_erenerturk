---
slug: "network-dlp"
translationKey: "network-dlp"
title: "Network DLP Lab"
description: "A security lab that intercepts outbound file uploads via ICAP and routes them to a decision step. It is not a production DLP product."
weight: 30
status: "in-progress"
project_type: "lab"
role: "Design and development"
year: ""
stack: ["C#", ".NET 10", "Squid", "ICAP"]
cover: ""
links:
  live: ""
  repo: ""
  demo: ""
source: "closed"
---

This project is a security lab; it is **not a production DLP product.** The goal is to try out, end to end, how outbound file uploads can be intercepted and inspected at the proxy level, and to make the design decisions in that flow visible.

## Flow

```text
Windows client
   |
   v
Squid proxy (3128)
   |  ICAP REQMOD / RESPMOD
   v
LabIcapAdapter (.NET 10)
   |  extracts the uploaded file bytes
   v
Decision: LabDlpMock  or  loopback manual operator review panel
   |  allow / block / uninspectable / error / timeout
   v
allow  -> request is forwarded
block  -> HTTP 403 in the ICAP response
   |
   v
LabReceiver: verifies delivery via SHA-256
```

LabIcapAdapter extracts file bytes from generic multipart and raw uploads, Outlook/Graph attachments, and a Gmail pilot.

## Key design decisions

- **Provider abstraction:** Analysis goes through the `IContentAnalysisService` interface and a normalized `AnalysisRequest`, so the decision source can be swapped.
- **Verified mock responses:** A mock response is rejected if its byte count or SHA-256 does not match the content that was sent.
- **Configurable failure behavior:** Uninspectable content can be handled as fail-open or fail-closed.
- **No sensitive data in logs:** File bodies, file names, cookies and authorization headers are never logged.
- **Loopback-only control surfaces:** The operator panel and other control endpoints are reachable only from the local machine.

## Limits

- There is no real DLP engine; decisions come from the mock or manual review.
- There is no policy management.
- State is kept in memory and is not persisted.
