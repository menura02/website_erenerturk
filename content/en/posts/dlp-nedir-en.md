---
slug: "what-is-dlp"
translationKey: "dlp-nedir"
title: "What Is DLP (Data Loss Prevention)?"
date: 2026-12-02T11:32:00+03:00
draft: false
description: "How DLP works, where it applies, what it protects and where it falls short, with an example policy and Türkiye/U.S./EU regulations."
categories: ["Cybersecurity"]
tags: ["DLP", "data security", "cybersecurity"]
images: ["images/og/what-is-dlp-en.png"]
projeler: ["network-dlp"]
---

What can an organization do if an employee accidentally sends customer information to the wrong person or tries to move a confidential file to a personal account? **DLP** helps organizations identify and manage these kinds of sensitive-data activities according to their policies.

DLP stands for *Data Loss Prevention*. DLP solutions monitor how information is used and help enforce policies for defined sensitive-data types, reducing the risk of unauthorized sharing or transfer.

## Key takeaways

- DLP applies policies to activities that match an organization's defined sensitive-data criteria; it is not a data-discovery or inventory system.
- Policies can log events, warn users, request approval, or block specific actions.
- DLP can be applied across endpoints, storage, cloud services, network gateways, and email.
- DLP cannot prevent every data leak. Effective use depends on accurate classification, well-designed policies, and regular review.

## Why does DLP matter?

Sensitive information may include customer records, financial data, intellectual property, or employee information. It can be exposed accidentally or deliberately. DLP helps reduce these risks by improving visibility into how information is used and applying rules consistently.

## What data can DLP help protect?

Organizations define sensitive information based on their operations and risks. DLP policies may cover:

- **Personal information:** Data that identifies a person directly or, when combined with other data, indirectly.
- **Financial and health information:** Payment details, financial records, or health-related information.
- **Confidential business information:** Trade secrets, product designs, source code, or unpublished business documents.

DLP uses organization-defined labels, rules, or content indicators to recognize this information. Finding where that data lives in the first place is the job of data discovery and DSPM tools.

## Common causes of data leakage

Data leaks often result from a combination of human error, weak controls, and technical issues. Common causes include:

- **Human error:** Sending a file to the wrong recipient or making a sharing link available to too many people.
- **Misconfiguration and excessive access:** Leaving storage exposed or giving employees more access than they need.
- **Unapproved applications:** Sharing sensitive information through services that the organization does not manage, including pasting sensitive text or uploading files to public generative AI chat services.
- **Malicious insider activity:** An authorized person copying, sharing, or transferring information without permission.
- **Account compromise:** Unauthorized access to organizational information using stolen credentials.
- **Third-party incidents:** A security incident at a service provider that processes data for the organization.
- **Lost devices or media:** Losing a device or portable storage that contains inadequately protected information.

DLP can flag situations that match defined rules and, depending on its configuration, trigger actions such as warning, review, or blocking.

## Where can DLP be applied?

DLP solutions are commonly grouped by where information is stored or used. These categories vary by product and are not mutually exclusive.

- **Endpoint DLP:** Applies controls to file activity on computers and other user devices, such as copying files to removable storage or sharing them between applications.
- **Storage DLP:** Applies policy controls to content and access activity in file servers and data stores.
- **Cloud DLP:** Evaluates information stored or shared in cloud services and helps identify inappropriate access or sharing.
- **Network DLP:** Monitors outbound network traffic at gateways or proxies—such as web uploads and file transfers—to inspect content against policy rules before it leaves the organization. Because most outbound traffic is TLS-encrypted, network DLP generally needs TLS inspection (interception with a trusted proxy certificate) to see content; without it, only metadata such as destination and size is visible.
- **Email DLP:** Checks email content and attachments against policies to help prevent sensitive information from reaching inappropriate recipients.

## At what stages can data be protected?

Depending on the product and its scope, DLP policies can apply to data in different states:

- **Data at rest:** Information stored on a computer, file server, or cloud storage.
- **Data in use:** Information opened, edited, copied, or printed by a user or application.
- **Data in transit:** Information being sent between an application, user, or service.

Not every solution covers all of these states equally. Organizations need to define which systems and activities are in scope.

{{< diagram "images/dlp/dlp-coverage-layers.svg" "Diagram mapping DLP layers to data states" >}}

## How does DLP work?

A DLP workflow can be described in three stages:

1. **Match:** Content or an activity is compared with predefined sensitive-data indicators and classification rules. Common techniques include:
   - **Pattern matching:** regular expressions and keywords, often paired with validators such as a Luhn check for card numbers to cut false positives.
   - **Labels and metadata:** sensitivity labels or file properties applied by users or tools.
   - **Fingerprints and exact data matching (EDM):** comparing content with known documents or records.
   - **OCR and machine-learning classifiers:** recognizing text inside images and document types that rules miss.
2. **Protect:** A policy determines how the information may be used. The system can log the event, warn the user, request approval, or block the action.
3. **Review and respond:** Events are forwarded to a SIEM or SOAR platform where applicable, and the security team triages policy matches and decides whether further action is needed.

{{< diagram "images/dlp/dlp-workflow.svg" "DLP workflow: match, protect, review and respond" >}}

The outcome depends on what the product can access and how it is configured. Encryption, unsupported file formats, or incomplete configuration can limit inspection. That is why the behavior for content that cannot be inspected, either fail-open (allow it) or fail-closed (block it), should be decided in advance.

## Example DLP policy

This example should be adapted to an organization's own data classifications and processes:

| Policy element | Example |
| --- | --- |
| Protected information | An Excel file containing employee salary data and classified as sensitive |
| Trigger | An attempt to share the file with someone outside the HR team |
| Action | Block the transfer or require approval from an authorized person |
| Logging | Record the matched rule, action taken, and event details needed for review |

### Example scenario

An employee tries to send an Excel file containing salary information to someone outside the HR team. DLP applies rules that match the file's sensitive classification and evaluate whether the recipient belongs to HR. Depending on the organization's policy, the transfer may be blocked or routed for approval, and the event may be logged for review. This depends on the file being classified appropriately and the policy having access to the relevant recipient information.

## Advantages and limitations of DLP systems

**Advantages**

- Helps apply rules for sensitive information consistently across users and applications.
- Can reduce accidental sharing; warnings and approval steps can help users make informed decisions.
- Event records can support policy reviews and improve security processes.

**Limitations**

- Overly broad rules flag or block legitimate activity, so policies need ongoing tuning.
- Incomplete classification, unsupported file formats, and out-of-scope applications leave some risks undetected.
- Deployment, integration, and policy maintenance require time and resources.
- Monitoring user activity needs to be designed carefully to respect privacy and avoid unnecessary disruption.

In practice, organizations often roll out new policies in log-only (audit) mode first to measure false positives and refine rules before enabling warnings or blocking actions.

{{< diagram "images/dlp/dlp-rollout-phases.svg" "DLP policy rollout phases: audit, warn and coach, enforce" >}}

DLP reduces risk, but it cannot close every path to data leakage. It should be considered alongside access controls, encryption, backups, and incident response.

## From theory to a lab

To see the network layer in practice, I built the [Network DLP Lab]({{< relref "projects/network-dlp-en.md" >}}), which intercepts outbound file uploads at a Squid proxy via ICAP and passes them to a decision service. It illustrates where network DLP sits in the traffic path and why the TLS inspection point matters. It is a lab for learning and experimentation, not a production DLP product.

## Regulations and organizational responsibility

### Türkiye

The **Personal Data Protection Law No. 6698 (KVKK)** applies to anyone who processes personal data of individuals in Türkiye. It requires data controllers to take the technical and administrative measures needed to keep personal data secure. If personal data is obtained unlawfully, the data controller must notify the Personal Data Protection Board and the affected individuals; under Board Decision 2019/10, the Board must be notified without delay and within 72 hours at the latest after the breach is discovered. Since June 2024, transfers of personal data abroad have been governed by amended rules that rely on adequacy decisions or appropriate safeguards such as standard contracts, which matters when DLP policies cover cloud services hosted outside Türkiye. Administrative fines are set by the law and revalued every year.

### United States

The United States has no single general privacy law; obligations come from a mix of federal, state, and sector-specific rules. The **CCPA, as amended by the CPRA**, applies to businesses that meet its thresholds and handle California residents' personal information, and requires reasonable security. **HIPAA** applies to covered entities and business associates handling protected health information: its Security Rule requires safeguards, and its Breach Notification Rule requires notifying affected individuals without unreasonable delay and no later than 60 days after discovery. Every state also has its own breach-notification law, and public companies must disclose material cybersecurity incidents to the SEC within four business days of determining materiality.

### European Union

The **GDPR** applies to organizations established in the EU and, in certain cases, to organizations outside the EU that offer goods or services to people in the EU or monitor their behavior. It requires appropriate security measures. A reportable personal data breach must be notified to the supervisory authority within 72 hours of becoming aware of it, unless it is unlikely to create a risk to individuals; affected individuals must be informed without undue delay when the risk is high. Certain infringements can lead to fines of up to €20 million or 4% of worldwide annual turnover, whichever is higher. For essential and important entities, the **NIS2 Directive** adds incident reporting duties: an early warning within 24 hours and a notification within 72 hours.

DLP can support these security obligations, but it does not establish compliance on its own. Which rules apply, and what the consequences of an incident are, depend on the organization's activities, the data involved, and the circumstances. This section is general information, not legal advice. Sources: [KVKK (Law No. 6698)](https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf), [KVKK data breach notification](https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi), [California Attorney General's CCPA guidance](https://oag.ca.gov/privacy/ccpa), [U.S. HHS HIPAA resources](https://www.hhs.gov/hipaa/for-professionals/index.html), [official GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [NIS2 Directive](https://eur-lex.europa.eu/eli/dir/2022/2555/oj).

## Frequently asked questions

### Does DLP prevent every data leak?

No. DLP enforces policies only for information and activities within its configured scope. Out-of-scope applications, unrecognized content, and misconfigured policies limit protection, so DLP should be part of a broader data-security program.

### Does DLP replace encryption?

No. Encryption protects information from being read by unauthorized people. DLP governs how information may be used or shared. They address different risks and can be used together.

### How is DLP different from CASB and DSPM?

CASB (often delivered as part of SSE) controls access and activity in cloud applications and frequently provides DLP inline or through APIs. DSPM discovers and classifies data and assesses its security posture at rest. DLP enforces policies on how data moves and is used. The three are complementary and are often sold together.
