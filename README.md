# Breezy HubSpot Integration POC

This is a proof-of-concept (POC) application meant to demonstrate how **Breezy** (Smart Home Technology) can integrate their e-commerce and subscription platform with HubSpot.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14+)
- HubSpot Portal (Free or Paid) with a Private App Token
- OpenAI API Key

### Installation

1.  **Clone the Repository**
    ```bash
    git clone <repository-url>
    cd hs-solution-architect-tech-assignment
    ```

2.  **Backend Setup**
    - Install dependencies:
      ```bash
      npm install
      ```
    - Create `.env` file based on `.env.example`:
      ```
      HUBSPOT_ACCESS_TOKEN=your_hubspot_token
      OPENAI_API_KEY=your_openai_key
      ```
    - Start the backend server:
      ```bash
      npm run dev
      ```
      (Server runs on `http://localhost:3001` and watches for changes)

3.  **Frontend Setup**
    - Open a new terminal and navigate to `client`:
      ```bash
      cd client
      ```
    - Install dependencies:
      ```bash
      npm install
      ```
    - Start the frontend development server:
      ```bash
      npm run dev
      ```
      (Frontend typically runs on `http://localhost:5173`)

### How to Test
1.  Navigate to the Frontend URL.
2.  **Customers**: Go to the "Customers" tab. Click "New Customer" to simulate a Thermostat purchase. Verify the data appears in the list (pulled from HubSpot).
3.  **Subscriptions**: Select a customer in the "Subscriptions" tab. Click "Add Subscription" to simulate an upgrade to "Breezy Premium".
4.  **AI Assistant**: Go to the "Intelligence" tab. Select a customer and a context (e.g., "Welcome Email") to generate a personalized email draft using GPT-3.5.

## 📋 Project Overview

This POC simulates the **Breezy Admin Panel** used by support and sales teams. It demonstrates:
- **Bi-directional Sync**: Creating Contacts and Deals in HubSpot via standard APIs.
- **Data Association**: Automatically associating new Subscription Deals with existing Contacts.
- **AI Enhancement**: Using customer data context to generate personalized communication, reducing manual effort for the marketing team.

## 🧠 AI Usage Documentation

### Tools Used
- **Google Gemini (via Antigravity)**: Used for planning, code generation (React components, API logic), and debugging npm/environment issues.
- **OpenAI API (GPT-3.5 Turbo)**: Integrated into the application logic to power the "AI Assistant" feature.

### Application of AI
- **Code Generation**: Scaffolding the entire React + Vite + Tailwind project structure.
- **Data Modeling**: generating the ERD structure and logic explanations.
- **Feature Logic**: The "AI Assistant" in the app takes structured JSON data (Customer Name, Product) and turns it into natural language emails.

### Insights
- AI allowed for rapid prototyping of the UI, creating a "Premium" look with glassmorphism and gradients in minutes rather than hours.
- Integrating the OpenAI SDK on the backend (proxied from frontend) effectively secures the API key while keeping the frontend simple.

## 🏗️ HubSpot Data Architecture

### Entity Relationship Diagram (ERD)

The recommended data model for Breezy leverages HubSpot's standard objects to represent their hybrid Hardware + SaaS business model.

```mermaid
erDiagram
    CONTACT ||--o{ DEAL : "has subscription"
    CONTACT {
        string firstname
        string lastname
        string email
        string phone
        string address
        string lifecyclestage "Lead -> Customer"
    }
    DEAL {
        string dealname "Breezy Premium - Annual/Monthly"
        currency amount
        string dealstage "Checkout -> Active -> Churn"
        date closedate
        string pipeline "Breezy Subscriptions"
    }
```

### Logical Design
1.  **Contacts (Customers)**:
    - Represents the individual homeowner.
    - **Properties**: Standard fields + Custom properties like `hardware_id` or `thermostat_installation_date` could be added to track the physical device.
    - **Why**: The person is the central entity. Hardware ownership is an attribute of the person (or could be a Custom Object "Device" in Enterprise tiers, but Contact Properties suffice for a simple POC).

2.  **Deals (Subscriptions)**:
    - Represents the recurring revenue "Breezy Premium" subscription.
    - **Why**: Subscriptions have a monetary value, a start date, and a "stage" (Active, Past Due, Cancelled). Is it best modeled as a Deal to track revenue in standard HubSpot reports.
    - **Pipeline**: A specific "Subscriptions" pipeline is recommended to separate these from B2B wholesale deals.

3.  **Custom Objects (Future Consideration)**:
    - If a customer owns *many* devices (20+ for a commercial client), a "Device" custom object associated with the Contact would be better than simple properties.

## 💡 Design Decisions

- **Tech Stack**: React (Vite) + Tailwind CSS. Chosen for speed of development and ability to create a high-fidelity "modern tech company" aesthetic.
- **Backend Proxy**: The Express server acts as a secure proxy. Frontend never calls HubSpot or OpenAI directly, preventing CORS issues and credential leakage.
- **Single Page App (SPA)**: Provides a smooth, "app-like" experience appropriate for an admin tool.
