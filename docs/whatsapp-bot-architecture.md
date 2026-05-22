# Omnichannel WhatsApp Bot Architecture
**Enterprise Communications Engineering Specification**

This architecture document details the integration protocols, conversational workflows, and fallback engineering patterns for the **AMINS** custom WhatsApp Business API Gateway.

---

## 1. System Topology

The WhatsApp bot functions as an automated communication handler that processes client responses, triggers notifications, and escalates active leads to human corporate specialists.

```
                  ┌──────────────────────────────────────────────┐
                  │              WhatsApp Network                │
                  └──────────────────────┬───────────────────────┘
                                         │
                        HTTPS Webhooks   ▼   HTTPS Send API
                  ┌──────────────────────┴───────────────────────┐
                  │             AMINS API Gateway            │
                  └──────────────┬───────────────────────▲───────┘
                                 │                       │
         Routing Engine          ▼                       │ Response Data
  ┌──────────────────────────────┴──────┐                │
  │     NLP / Keyword Router            │ ───────────────┘
  │     (Autonomous Parsing Engine)     │
  └──────────────┬──────────────────────┘
                 │
                 ▼ Escalation Trigger
  ┌─────────────────────────────────────┐
  │     Human Corporate Specialist      │
  │     (WhatsApp Business Account)     │
  └─────────────────────────────────────┘
```

---

## 2. API Gateway & Session Handshake

### 2.1 Webhook Payload Intake
Our systems subscribe to WhatsApp Cloud API webhooks (`messages` node). The gateway processes incoming JSON packets securely:

* **Endpoint**: `POST /api/v1/webhook/whatsapp`
* **Incoming Payload Structure**:
  ```json
  {
    "object": "whatsapp_business_account",
    "entry": [
      {
        "id": "WABA_ID_098172",
        "changes": [
          {
            "value": {
              "messaging_product": "whatsapp",
              "metadata": {
                "display_phone_number": "18005550199",
                "phone_number_id": "PN_ID_998811"
              },
              "contacts": [
                {
                  "profile": {
                    "name": "Sarah Jenkins"
                  },
                  "wa_id": "15552345678"
                }
              ],
              "messages": [
                {
                  "from": "15552345678",
                  "id": "wamid.HBgLMTU1NTIzNDU2NzgVAgASGBQzQjE2QzVDRjRDNTg=",
                  "timestamp": "1779436471",
                  "text": {
                    "body": "I would like to scale our enterprise workflows with your AI agents."
                  },
                  "type": "text"
                }
              ]
            },
            "field": "messages"
          }
        ]
      }
    ]
  }
  ```

---

## 3. Conversational Logic Tree & Fallbacks

The NLP router parses inbound strings against key patterns. If a threshold is matched, it triggers structured card notifications:

### 3.1 Routing Decision Vector
* **Keywords parsed**: `["scale", "engineer", "seo", "automation", "price", "book"]`
* **Trigger condition**:
  * If context aligns with consultation queries &rarr; Auto-respond with direct booking vectors.
  * If explicit human handoff is requested (e.g. `"representative"`, `"human"`, `"agent"`) &rarr; Trigger Specialist Escalation.

### 3.2 Automated Outbound Notification Card Template
Authorized templates are pushed via WhatsApp to confirm calendar reservations:

```json
{
  "messaging_product": "whatsapp",
  "to": "15552345678",
  "type": "template",
  "template": {
    "name": "booking_confirmation_enterprise",
    "language": {
      "code": "en_US"
    },
    "components": [
      {
        "type": "header",
        "parameters": [
          {
            "type": "text",
            "text": "Sarah Jenkins"
          }
        ]
      },
      {
        "type": "body",
        "parameters": [
          {
            "type": "text",
            "text": "AI Workflows Architecture Consultation"
          },
          {
            "type": "text",
            "text": "May 25, 2026 at 10:00 AM UTC"
          }
        ]
      }
    ]
  }
}
```

---

## 4. Fallback Escalation Protocol
When a client clicks **"Route to WhatsApp Specialist"** in our slide-out chat component, a custom WhatsApp handshake protocol launches:

1. **Pre-populated Parameters**:
   * Target Phone Number: `+18005550199` (Enterprise Line).
   * Encrypted Payload Context: Contextually tracks the page the client initiated the transfer from (e.g. `website-engineering` or `advanced-seo`).
2. **Specialist Handshake**:
   * The request triggers an instantaneous lead alert within the corporate dashboard.
   * If automated agents cannot resolve a client query within 3 interaction loops, session control is immediately marked `ESC_PENDING` and assigned to a live senior engineer, preserving full chat transcripts.

---

## 5. Privacy, Security & GDPR Compliance

1. **End-to-End Encryption (E2EE)**: All transmissions between the AMINS Core API Gateway and the client are encrypted using AES-256 protocols.
2. **Data Retention Rules**:
   * Personal Identifiable Information (PII) is tokenized and stored separately from interaction transcripts.
   * Transcripts are retained for 30 days post-consultation and then securely purged unless explicit consent is signed.
3. **mTLS Validation**: The callback webhook validates incoming traffic certificates to ensure requests originate strictly from registered WhatsApp networks, blocking malicious spoofing.



