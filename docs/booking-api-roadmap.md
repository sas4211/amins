# Enterprise Scheduling Engine API Roadmap & Webhook Specifications
**Version:** 1.0.0 (Production Blueprint)  
**Security Level:** Restricted / Internal Architecture Only  

## 1. System Architecture Overview
This document defines the RESTful API endpoints and webhook delivery patterns connecting the frontend client booking interface, the internal conversational AI layer, and enterprise back-end scheduling databases (e.g., Salesforce Scheduler, HubSpot CRM, or Cal.com Engine).

```mermaid
sequenceDiagram
    autonumber
    Client Panel->>API Gateway: GET /api/v1/booking/slots?service={id}&tz=UTC
    API Gateway-->>Client Panel: 200 OK (Array of available ISO-8601 timestamps)
    Client Panel->>API Gateway: POST /api/v1/booking/create (Payload + Telemetry)
    API Gateway->>Database: Commit Transaction & Lock Slot
    API Gateway-->>Client Panel: 201 Created (Secure Booking UUID)
    API Gateway->>Webhook Dispatcher: Fire Event: booking.confirmed
    Webhook Dispatcher->>WhatsApp Gateway: Broadcast Confirmation Payload
```

---

## 2. Core API Endpoints

### A. Fetch Available Time Slots
*   **Endpoint:** `GET /api/v1/booking/slots`
*   **Headers:** `Content-Type: application/json`, `X-API-Key: {{CLIENT_PUBLIC_KEY}}`
*   **Query Parameters:**
    *   `service_type` (string, required): e.g., `ai-workflows`, `website-engineering`, `advanced-seo`
    *   `timezone` (string, required): e.g., `America/New_York` (IANA format)

#### Expected 200 OK Response:
```json
{
  "status": "success",
  "data": {
    "service_type": "ai-workflows",
    "timezone": "America/New_York",
    "available_slots": [
      "2026-06-01T14:00:00Z",
      "2026-06-01T15:30:00Z",
      "2026-06-02T09:00:00Z"
    ]
  }
}
```

### B. Create Enterprise Reservation
*   **Endpoint:** `POST /api/v1/booking/create`
*   **Headers:** `Content-Type: application/json`

#### Request Payload:
```json
{
  "client_metadata": {
    "company_name": "Acme Global Corp",
    "contact_name": "Sarah Jenkins",
    "email": "s.jenkins@acmeglobal.com",
    "phone": "+15550198"
  },
  "booking_details": {
    "service_id": "srv_ai_workflow_098",
    "selected_slot": "2026-06-01T14:00:00Z",
    "estimated_budget_range": "50k-100k"
  },
  "telemetry": {
    "source_url": "https://AMINS.com",
    "utm_source": "linkedin",
    "device_type": "desktop"
  }
}
```

#### Expected 201 Created Response:
```json
{
  "status": "created",
  "booking_id": "bk_uuid_9981a7b2-3c89-4e11-bf32-bc7100e451ff",
  "created_at": "2026-05-22T08:35:12Z",
  "message": "Reservation locked successfully."
}
```

---

## 3. Webhook Integrations (WhatsApp Automation)

When a booking changes state, the system fires asynchronous webhook notifications. 

### Event: `booking.confirmed`
*   **Method:** `POST`
*   **Target:** `https://AMINS.com`

#### Webhook Payload Transmitted to Messaging Gateway:
```json
{
  "event": "booking.confirmed",
  "delivery_id": "wh_dlv_7721516",
  "timestamp": "2026-05-22T08:35:13Z",
  "payload": {
    "recipient_phone": "+15550198",
    "template_namespace": "AMINS_enterprise_v1",
    "template_name": "booking_confirmation_hero",
    "template_variables": [
      {"name": "client_name", "value": "Sarah Jenkins"},
      {"name": "service_name", "value": "Cognitive AI Automation Assessment"},
      {"name": "formatted_date", "value": "Monday, June 1, 2026, at 2:00 PM EST"}
    ]
  }
}
```



