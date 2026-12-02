---
slug: "what-is-icap"
translationKey: "network-dlp"
title: "What is ICAP? Capturing file uploads with Squid; fail-open vs fail-closed"
date: 2026-12-01T10:00:00+03:00
draft: true
description: "Draft: an intro to ICAP, capturing file uploads with Squid, and what choosing fail-open or fail-closed means."
categories: []
tags: []
projeler: ["network-dlp"]
image: ""
---

## What is ICAP?

What do REQMOD and RESPMOD mean? Explain the relationship between the proxy and the ICAP server in plain terms.

## Capturing uploads with Squid

Show how Squid is configured for ICAP (a config excerpt) and the flow of a single upload.

## Extracting the uploaded file

Describe the difficulties of pulling file bytes out of multipart and raw uploads.

## Fail-open vs fail-closed

What should happen when content cannot be inspected or an error occurs? Lay out the pros and cons of each.

## What not to log

Why file bodies, names, cookies and authorization headers stay out of the logs.

## Limits

Be explicit that this is a lab and not a real DLP product.
