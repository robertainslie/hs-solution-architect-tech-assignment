![][image1]

Solutions Architect: Technical Assessment 

Overview 

Hi there, 

We're excited to move you forward in the recruitment process. 

This technical assessment simulates a common Solutions Architect engagement: a client needs a proof-of-concept that demonstrates how to integrate their existing platform with HubSpot. You'll build a functional prototype, design a data model, and 

optionally incorporate AI to show the art of the possible. 

**Time expectation:** \~2 hours (with optional bonus work) 

Contents 

● Client Scenario & Use Case 

● Assignment Requirements 

● Technical Setup 

● Submission Documentation Requirements 

The Client Scenario 

You're working with **Breezy**, a smart home technology company that sells smart HVAC systems. Here's their situation: 

Business Model: 

● Sells smart thermostats via their e-commerce website ( B2C hardware sales) ● Offers a companion SaaS subscription called "Breezy Premium" for advanced features: ○ AI-powered climate optimization 

○ Energy usage analytics 

○ Remote access and scheduling 

○ Integration with other smart home devices 

● Breezy also sells B2B via a distributor model (not relevant to today’s assessment) ● Pricing: $299 for the thermostat hardware, then $9.99/month or $99/year for Breezy Premium 

● Offers a 30-day free trial of Breezy Premium features with every thermostat purchase  
![][image2]

The Problem: 

They just purchased HubSpot for their sales and marketing team, but their customer data lives in their e-commerce platform and subscription management system, not in HubSpot. 

**Their marketing and sales team needs to:** 

● See all B2C thermostat purchases and trial signups in HubSpot 

● Track which customers convert from free trial to paid subscription 

● Create targeted marketing campaigns based on hardware ownership and subscription status 

● Identify expansion opportunities (customers who own multiple thermostats) ● Access unified customer data in HubSpot where they do their marketing work 

What They've Asked You To Build: 

"We need to understand how to get our customer data into HubSpot. Can you build us a proof-of-concept that shows how we'd sync customer information from our platform into HubSpot? We want to track both hardware purchases and subscription conversions. And since everyone's talking about AI, show us one way it could help us be smarter about our customer data." 

Think of this POC as a simplified version of their admin panel that demonstrates the HubSpot integration patterns. The frontend represents what their engineering team could build into their actual platform. 

Your Assignment 

Build a proof-of-concept application that demonstrates how Breezy's platform would integrate with HubSpot. You'll be provided with a working backend server that connects to the HubSpot API \- your job is to build the frontend that simulates their platform's admin panel. 

Part 1: Build the Integration POC (Required \~1.5 hours) 

Create a front-end application that simulates Breezy's platform admin panel where their team can: 

A. Sync Customer Data to HubSpot 

**View synced contacts:** 

● Fetch contacts from HubSpot via `GET http://localhost:3001/api/contacts` ● Display in a table showing: firstname, lastname, email, jobtitle, company  
![][image3]

● This shows them what customer data is currently in HubSpot 

● Include loading states and error handling 

**Simulate customer data sync:** 

● Build a form representing when a customer purchases a thermostat and creates an account 

● Fields: firstname, lastname, email, phone (optional), address (optional) ● When submitted, this would trigger a sync to HubSpot 

● Send to `POST http://localhost:3001/api/contacts`: 

JSON 

`{` 

 `"properties": {` 

 `"firstname": "Alex",` 

 `"lastname": "Rivera",` 

 `"email": "alex@example.com",` 

 `"phone": "555-0123",` 

 `"address": "123 Main St"` 

 `}` 

`}` 

● Show success confirmation that contact was created in HubSpot 

● Refresh the list to show the new contact 

**Real-world context:** In production, this would happen automatically when customers purchase a thermostat and create an account. This POC demonstrates a visual representation of the API mechanics. 

B. Track Subscription Conversions (Deals) 

**Deal creation interface:** 

● When a Breezy customer converts from free trial to paid subscription, they want to track this as a deal in HubSpot 

● Build a form to create deals associated with contacts 

● Fields: dealname (e.g., "Premium Subscription \- Annual"), amount, dealstage ● Use "closedwon" as the stage (represents successful subscription conversion) ● Send to `POST http://localhost:3001/api/deals`:  
![][image4]

JSON 

`{` 

 `"dealProperties": {` 

 `"dealname": "Breezy Premium - Annual Subscription",` 

 `"amount": "99",` 

 `"dealstage": "closedwon"` 

 `},` 

 `"contactId": "12345"` 

`}` 

**View subscription status from HubSpot:** 

● Show deals (subscriptions) associated with each contact 

● Call `GET http://localhost:3001/contacts/{contactId}/deals` ● Display: deal name, amount, stage 

● This lets their team see who has active subscriptions and revenue per customer C.\[Optional\] Add AI-Powered Intelligence   
Integrate OpenAI, Google Gemini or Anthropic's API to add one “AI powered” intelligent feature 

**Optional Requirements:** 

● Should call OpenAI, Gemini or Anthropic API 

○ Gemini has a free tier for personal use 

● Should process customer/subscription data being synced 

● Display insights or enhancements in your UI 

● Include basic error handling 

Part 2: Design the HubSpot Data Model (Required \- 30-45 minutes) 

In your README, include a **"HubSpot Data Architecture"** section where you design how Breezy should structure their HubSpot instance to support their business. 

A. Create an Entity Relationship Diagram (ERD) 

Design the HubSpot object model for Breezy by creating an ERD diagram. Include the ERD image in your README. Your ERD should show: 

● **Object architecture (key objects and associations)** 

**● Common recommended properties** 

**● An explanation of why you made these decisions**  
**![][image5]**

Technical Setup 

Provided to You: 

You'll receive a starter repository containing: 

● Working Express.js backend server (`server.js`) 

● Pre-configured endpoints for HubSpot API integration 

● Package dependencies and configuration 

***Note: Once cloned, you are welcome to edit this server to fit your needs. Please include the server code in your final repository*** 

**Backend endpoints available:** 

● `GET /api/contacts` \- Fetch contacts from HubSpot 

● `POST /api/contacts` \- Create a contact in HubSpot 

● `GET /api/deals` \- Fetch deals from HubSpot 

● `POST /api/deals` \- Create a deal in HubSpot with contact association ● `GET /api/contacts/:contactId/deals` \- Get deals for a specific contact from HubSpot 

Your Setup Steps: 

**1\. Clone the starter repository:** 

`https://github.com/robertainslie/hs-solution-architect-tech-assignment` 

**2\. Install dependencies:** 

Shell 

`npm install` 

**3\. Configure HubSpot access:** 

● Sign up for a free HubSpot account or use an existing HubSpot portal (this represents Breezy's HubSpot portal) 

● Go to Development Settings → Legacy Apps → Create Legacy App → Private (one portal) ● Create a new app with scopes (you may add other scopes in you want): `crm.objects.contacts.read`, `crm.objects.contacts.write`, 

`crm.objects.deals.read`, `crm.objects.deals.write` 

● Copy your access token  
![][image6]

● Create `.env` file (copy from `.env.example`) 

● Add: `HUBSPOT_ACCESS_TOKEN=your_token_here` 

**4\. Get AI API access:** 

● **OpenAI:** https://platform.openai.com/api-keys (\~$0.50 for testing) 

● **Anthropic:** https://console.anthropic.com/ (free tier available) 

● **Gemini:** Instructions available 

● Add to `.env`: `OPENAI_API_KEY=` or `ANTHROPIC_API_KEY=` 

**5\. Start the backend:** 

Shell 

`npm start //(or npm run dev)` 

Should see: "Server running on http://localhost:3001" 

**6\. Build your frontend:** 

● Use any framework (React, Vue, vanilla JS, etc.) 

● Create in `/public` folder or separate directory. You may need to figure out how to configure running your front-end and back-end simultaneously 

● Your front-end should make requests to `http://localhost:3001/api/*` 

Technical Guidelines: 

● **Framework:** Use whatever you're most comfortable with 

● **Styling:** Not evaluated \- basic CSS is fine (this is a POC/admin panel, not customer-facing) ● **AI Tools:** You are **expected and encouraged** to use AI assistants (Gemini, ChatGPT, Claude, GitHub Copilot) 

● **Code Quality:** Focus on working functionality over perfection 

● **Error Handling:** Basic is fine, but should handle common integration failures 

Submission Requirements 

1\. Code Repository 

● Push code to GitHub (public or private repo)  
![][image7]

● If private, share access with GitHub user: `robertainslie /` 

`https://github.com/mallard612 / https://github.com/eoinieh` ● Include your frontend code and server code 

● **Do NOT commit `.env` file** 

2\. Include a **README file** that includes: 

**A. Setup Instructions** 

● How to run your application locally 

● Any dependencies or prerequisites 

● Expected environment variables 

● How to test the integration flow 

**B. Project Overview** 

● Brief explanation of what your POC demonstrates 

**C. AI Usage Documentation** 

● Which AI tools did you use? 

● What tasks did you use AI for? 

● What did you learn? What was challenging? 

● How did AI help (or not help)? 

**D. HubSpot Data Architecture** 

● Your complete answer to Part 2: 

○ Entity Relationship Diagram (ERD) 

○ Deal Pipeline Architecture 

**E. \[Optional\] AI Feature Explanation** 

● Describe your AI-powered feature 

● Why did you choose this feature? 

● How does it make the integration smarter? 

● When would you use AI vs traditional rules/logic? 

**F. Design Decisions** 

● Technical choices you made and why 

● Assumptions you made about Breezy's platform 

● What you'd improve with more time 

● What you'd ask the client before building production version 

What Success Looks Like 

**We're NOT looking for:** 

● Perfect, production-ready code 

● Beautiful UI design 

● Complete error handling for every edge case  
![][image8]

● Expert-level HubSpot knowledge coming in 

**We ARE looking for:** 

● Working POC that demonstrates integration patterns 

● Understanding of how to structure data in HubSpot 

● Thoughtful approach to sync strategy 

● Effective use of AI tools to learn and build 

● Clear communication of technical decisions 

● Consultative thinking about client needs 

**Remember:** This POC demonstrates the integration mechanics to Breezy's team. In production, their engineers would build these patterns into their actual platform. Your job is to show them how it works and recommend the best data architecture. 

Questions? 

If anything is unclear or you run into issues with the starter repository, reach out to Robert Ainslie (rainslie@hubspot.com). We want to see your problem-solving skills, not watch you struggle with setup issues. 

For all options below: Please be prepared to discuss if and where generative AI (i.e. ChatGPT, Claude) was used in helping you prepare. 

**Good luck\! We're excited to see how you'd help Breezy integrate with HubSpot.**

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image4]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image6]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image7]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>

[image8]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAA4CAYAAABdeLCuAAAEgklEQVR4Xu2YfUxbVRTAHwVa1iLQtBQpwkiBrV+jUKy0aztE+ShsFGiZvE6HU7JNAssArVCIimZ+xGVZsiVqjP6hS8BsLkYTZ9xMjDFzGqPxIxKJSjb1D5luTDeXbbZ93tO+zuehblUhrzTvl/zCH+/cyzn3vZ5736MoAQEBAQEBgeTFqlZIJpzGar9NqwM1ebI0HLPsSKmiHltXqQWZMd93RCbm5ZHut+tXFkhxfCLAaoD3mSvUT9WbNj3qXNMA6pQ5Ihy76ORKMimS/FGQW1DM9zc3jOAxifB4XaUFZAK+c+xcYfCXIc+hkpz/tE6Jo5JKKPLP5lgXFDW9rXUKj0mE+WHvqyCeDwrz12rNOH5RScmirvf4BUe7v9l1q0kPZogS7xvnH+g6AuL5oKiATe/A8YsOp1HMogT+iPwN0L+BR331PpUsCw+Py+tdTi9Ixoe4c4YC9GfmArkYxy8ZbEu3+606E7jn9mpjOEBPc5IKfT/Qvt9WpBSDeDwX5QpJxI+2NPmjY+mfwN6qMjmOXVJSsqh4tJQVZp8Z9k6BTLQtwyN0Ahy0rC7B8ZiX3VYfW9QsqFXk4BB+KM2VRfzkXtcOkuAlzp2bO9hpd0GzAeORtEXFEItE1HMui40keZI10kxmtm94BDQoc9MhrkKeLXrYYbCCP+xwv8QWdRY87HVs3mRYqcwknRTknZQsKsZdxtJ8kOxDb3EeReaCf+ORw15n8+WROz5k2GMR9/pf0ufJpr4LdBbnS/D8vFKpykuf3rZ+Au4Wa5wCru2l0e5jTZrCJT4M/kvkWWLqxN2N20GccFT6CnGGOBcVX/cxPw96XpBnZVJgUpCSRUErPz3Y+QrISTR8Zsg7CfaaNIXKFWLKolaIwMl2m5tZeHgOBtbqq0A8Py90rCrKJe9MFyOySZIGcqyqQC4CcTzw4vpaOxM9E149F05vbd0N4lheGLfr16JVZ55pvrkNx3FRkEc2diqJjfn9fu87oCwjsivwS0oWtbexugkX1V9Tcc3fBmy5Pw64D4JXx4173gNVsiRoFg/adNW4qNe8zi04jotekZNG3s++jsiOOTfseRNMilNGXYlKQlr16ajRBIOj9IxndXEeiOOlmenUu3fethUvxPGexlEQx/NCShaVnpZGzfa7nwa5SZIm8BV4oM3a2aUtVu+0rDKA3/Zt2M0sPFJd6DNXFIF4fl6An8AbG9e5QOafD7BkP6LDUfE1X/jTXtdQ0pza4S4dcNucJDH4YBn7aBmMk3gcI4WGTva7n9TkyfDU/JEyRWkVN4h61pRqwEOd9maS4K+xRENjvi+fbblFd2qgfQ9p1/MR4xQTDNAfT3XYW8F8Kc+vU23lavmVke4PcKKhgO9zcGet9kaIgzvYWqaWgg85DM7nWyz0/qaadrDPXF5eLs/GU/PH8Z6GcVwQWfmLY3ajGsTxy4KULOqLXtff9iK2qHnnTUoJiOOXBRNOI3xvP8spKnyq3/1EVoaIApclsDXeY9KoJztqaHCfQ19Xync7/r+kZFECAgICAgIC1+dPkM2XSDPXkBQAAAAASUVORK5CYII=>