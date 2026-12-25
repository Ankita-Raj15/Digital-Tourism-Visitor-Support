# Jharkhand Tourism Digital Assistant
## JTDC Tourism Assistant | Functional Prototype

**Version:** 1.0  
**Project Type:** Digital Tourism Visitor Support  
**Development Status:** Functional Local Prototype  
**Deployment Status:** Local Demonstration  
**Target Platform:** JTDC / Jharkhand Tourism Website  
**Technology:** Python, FastAPI, HTML, CSS, JavaScript  
**Database:** Verified JSON Data  
**LLM Integration:** Not Integrated  
**Current Local API Cost:** â‚¹0  

---

# 1. Project Overview

The Jharkhand Tourism Digital Assistant is a functional conversational chatbot prototype designed for possible integration into the Jharkhand Tourism Development Corporation (JTDC) digital ecosystem.

The assistant aims to simplify access to tourism-related information and visitor-support services.

Instead of navigating multiple website pages, visitors can ask questions through a conversational interface.

The prototype currently supports:

- JTDC hotel discovery
- Hotel search by name and location
- Budget-based hotel filtering
- Hotel comparison
- Published hotel price information
- Room-count information
- Verified hotel facilities
- Hotel booking guidance
- Cancellation and refund guidance
- Official JTDC contact information
- English and common Hinglish questions

The prototype is designed around a verified-information principle.

It does not generate unsupported tourism facts.

This is a functional demonstration prototype and is not connected to JTDC production systems.

---

# 2. Project Objectives

The primary objectives are:

1. Improve access to JTDC tourism information.

2. Reduce the effort required to locate hotel and booking-related information.

3. Provide a conversational interface for visitor support.

4. Enable visitors to compare verified hotel information.

5. Help visitors discover hotels using practical filters.

6. Explain published booking and cancellation procedures.

7. Provide consistent answers from controlled data sources.

8. Prevent unsupported or invented tourism information.

9. Demonstrate a reusable technical foundation for future website and mobile integrations.

10. Establish a prototype that can be reviewed and refined before production development.

---

# 3. Implemented Features

## 3.1 Explore JTDC Hotels

**Status: IMPLEMENTED**

The chatbot can retrieve JTDC hotel information stored in the verified prototype database.

Supported searches include:

- Hotel name
- District
- Location
- General hotel listing

Example questions:

```text
Show JTDC hotels
```

```text
Hotels in Deoghar
```

```text
Birsa Vihar details
```

```text
Netarhat me hotel batao
```

The chatbot displays verified information available for the matching properties.

Available fields may include:

- Hotel name
- District
- Listed room count
- Published price range
- Facilities recorded in the dataset
- Public contact number

The assistant does not invent missing hotel information.

---

## 3.2 Find a Hotel for Me

**Status: IMPLEMENTED**

This feature allows visitors to discover JTDC hotels using filters applied to the verified hotel database.

### Supported Filters

1. Location or district
2. Maximum published starting price
3. Minimum listed room count
4. Parking, where recorded
5. Lowest published starting price
6. Highest listed room count

### Example 1: Budget and Location

Visitor:

```text
Deoghar me â‚¹1500 tak hotel batao
```

The chatbot filters the stored hotel records using:

```text
Location = Deoghar

Published starting price <= â‚¹1500
```

Matching verified hotel records are displayed.

### Example 2: Lowest Published Starting Price

Visitor:

```text
Patratu me lowest price hotel dikhao
```

The chatbot identifies the matching property with the lowest published starting price in the dataset.

This is an objective comparison of stored values.

It is not a live price quotation.

### Example 3: Facility Filter

Visitor:

```text
Parking wale JTDC hotels dikhao
```

The chatbot filters properties whose stored facilities include parking.

### Example 4: No Matching Hotel

Visitor:

```text
Deoghar me â‚¹100 tak hotel batao
```

If no verified property satisfies the filters, the assistant returns a no-match message.

It does not invent a hotel or price.

### Important Budget Limitation

The budget filter uses:

```text
hotel.price_min <= visitor_budget
```

This means a property qualifies when its published starting price is within the selected budget.

It does NOT guarantee that a room can actually be booked within that budget.

For example:

```text
Published price range: â‚¹1000â€“â‚¹2000

Visitor budget: â‚¹1500
```

The property qualifies because its stored starting price is â‚¹1000.

However, actual date-specific rates and availability must be confirmed through the official JTDC system.

---

## 3.3 Compare JTDC Hotels

**Status: IMPLEMENTED**

Visitors can compare multiple verified JTDC properties.

### Comparison Fields

- Hotel name
- District
- Listed room count
- Published price range
- Verified facilities
- Stored public contact information

### Example Questions

```text
Patratu ke hotels compare karo
```

```text
Compare Deoghar hotels
```

```text
Compare Netarhat hotels
```

```text
Compare Sarovar Vihar and Paryatan Vihar Patratu
```

### Comparison Output

The assistant displays structured hotel comparison cards.

It can also provide factual observations such as:

- Lowest published starting price
- Highest listed room count

These observations are calculated from stored data.

The chatbot does not automatically declare a hotel to be the best property.

### Comparison Limitations

The comparison does not include:

- Live room availability
- Date-specific tariffs
- Real-time offers
- Guest ratings
- Unverified hotel facilities
- Subjective hotel rankings

The published price ranges are not guaranteed booking rates.

---

## 3.4 Question-Specific Hotel Answers

**Status: IMPLEMENTED**

The chatbot identifies which hotel information the visitor is requesting.

### Room Count

```text
Birsa Vihar me kitne rooms hai?
```

The assistant returns the listed room count.

### Published Price

```text
Birsa Vihar ka price batao
```

The assistant returns the stored published price range.

### Multiple Fields

```text
Birsa Vihar ka price aur rooms batao
```

The assistant displays both fields.

### General Hotel Information

```text
Birsa Vihar details
```

The assistant displays the available verified hotel information.

This reduces unnecessary information in responses.

---

## 3.5 Hotel Booking Guidance

**Status: IMPLEMENTED**

The assistant explains the published JTDC hotel
booking procedure.

Example questions:

```text
How do I book a hotel?
```

```text
booking kaise kare?
```

The booking guidance covers:

1. Creating an account or signing in.
2. Opening the hotel section.
3. Selecting a hotel.
4. Selecting booking dates.
5. Checking room availability.
6. Selecting an available room.
7. Entering booking information.
8. Completing payment through the official system.
9. Downloading the booking confirmation.
10. Carrying the required confirmation and ID.

The prototype also provides an official JTDC website redirection link.

### Limitation

The chatbot does not:

- Create bookings
- Reserve rooms
- Process payments
- Generate booking confirmations
- Access individual booking records

All booking transactions remain within the official JTDC booking system.

---

## 3.6 Cancellation and Refund Guidance

**Status: IMPLEMENTED**

The assistant explains the cancellation and refund policy stored from the publicly available JTDC website.

Example questions:

```text
What is the cancellation policy?
```

```text
refund kitne din me aayega?
```

### Published Cancellation Deductions

| Cancellation Window | Deduction |
|---|---:|
| 15 or more days before check-in | 20% |
| 7â€“14 days before check-in | 30% |
| 2â€“6 days before check-in | 50% |
| Less than 2 days before check-in | 100% |

### Refund Information

The published policy states that eligible refunds are processed to the original payment method.

The typical processing period is 7â€“10 working days, subject to the bank or payment gateway.

### Additional Guidance

The assistant can provide information about:

- Booking modification
- Partial-room cancellation
- Full cancellation
- Applicable restrictions
- Refund processing

### Limitation

The chatbot does not:

- Cancel an actual booking
- Modify an actual booking
- Calculate an authorized final refund
- Initiate a refund
- Check live refund status

It provides published policy guidance only.

---

## 3.7 JTDC Contact Information

**Status: IMPLEMENTED**

The assistant displays publicly listed JTDC contact information included in the prototype.

Supported information includes:

- Organization name
- Official office address
- Public support telephone number
- Official email
- Support email
- Official website

Example questions:

```text
Contact JTDC
```

```text
JTDC ka number batao
```

### Limitation

The chatbot does not currently connect visitors to a live JTDC representative.

It also does not create customer-support tickets.

---

## 3.8 English and Hinglish Support

**Status: IMPLEMENTED**

The chatbot recognizes selected English and
common Hinglish phrases.

Examples:

```text
How do I book a hotel?
```

```text
booking kaise kare?
```

```text
refund kab milega?
```

```text
Deoghar me hotel batao
```

```text
Patratu ke hotels compare karo
```

```text
Birsa Vihar ka price batao
```

The current language engine uses predefined intent-detection rules.

### Language Limitations

The prototype does not currently provide:

- Full Hindi-script understanding
- Unlimited natural-language understanding
- Automatic translation of all content
- Regional-language support
- Voice-based interaction

These may be considered for future development.

---

## 3.9 Verified-Information Safeguards

**Status: IMPLEMENTED**

The chatbot follows a strict verified-data principle.

Tourism information is retrieved from the controlled prototype dataset.

If information is unavailable or not integrated, the assistant provides an appropriate limitation message.

### Example

Visitor:

```text
Aaj Patratu me room available hai?
```

Assistant:

```text
Live room availability is not integrated into
this prototype.

Please check the official JTDC booking system.
```

### Information the Assistant Must Not Invent

- Live room availability
- Date-specific room tariffs
- Booking confirmations
- Payment status
- Refund status
- Hotel facilities not in the database
- Current events
- Current weather
- Unsupported destination details
- Unsupported tour-package information

This principle must remain in place during future AI or API integration.

---

## 3.10 Website Chat Interface

**Status: IMPLEMENTED**

The prototype includes:

- Floating chatbot launcher
- Responsive chat window
- Welcome message
- Suggested questions
- Quick-action buttons
- Structured hotel cards
- Hotel Finder cards
- Hotel comparison cards
- Booking guidance display
- Cancellation and refund display
- Contact information display
- Typing indicator
- New Chat / Reset
- Close and reopen functionality
- Official JTDC website links
- Prototype limitation messages

The chatbot is demonstrated within a sample tourism website interface.

The sample landing page is not the official JTDC production website.

---

# 4. Current Chatbot Menu

The welcome interface contains:

1. Explore JTDC Hotels
2. Compare Hotels
3. Find a Hotel for Me
4. Hotel Booking
5. Cancellation & Refund
6. Contact JTDC

Visitors can use these buttons or enter questions in the message box.

---

# 5. Technology Stack

## Frontend

- HTML5
- CSS3
- JavaScript

## Backend

- Python
- FastAPI
- Uvicorn

## Data Storage

- JSON files

## Language Processing

- Rule-based intent detection
- English keyword recognition
- Common Hinglish phrase recognition

## Development Environment

- Visual Studio Code
- Python virtual environment
- Windows PowerShell
- Local browser

## AI/LLM Status

No LLM is currently integrated.

The prototype does not use:

- OpenAI API
- Azure OpenAI API
- Ollama
- Paid generative AI services

The current chatbot uses a controlled rule-based conversational engine.

---

# 6. Project Architecture

```text
Visitor
   |
   v
Website Chat Widget
HTML + CSS + JavaScript
   |
   v
FastAPI Backend
   |
   v
Intent Detection
   |
   +----------------------+
   |                      |
   v                      v
Hotel Search         Booking / Refund /
Hotel Finder         Contact Guidance
Hotel Comparison
   |                      |
   +-----------+----------+
               |
               v
      Verified JSON Data
               |
               v
      Structured Response
               |
               v
        Chatbot Interface
```

The frontend and backend are separate components.

This architecture can be adapted for future deployment across approved digital platforms.

---

# 7. Project Folder Structure

```text
JTDC-Tourism-Chatbot/
|
|-- backend/
|   |
|   |-- main.py
|   |-- chatbot.py
|   |-- language_rules.py
|   |-- hotel_finder.py
|   |
|   `-- data/
|       |-- hotels.json
|       |-- booking.json
|       |-- cancellation.json
|       |-- contacts.json
|       `-- data_gaps.json
|
|-- frontend/
|   |
|   |-- index.html
|   |-- style.css
|   |-- script.js
|   |
|   `-- assets/
|       `-- images/
|
|-- requirements.txt
|-- README.md
|
`-- .venv/
```

Backup files may also be present in the development folder.

Backup files are not required for normal prototype execution.

---

# 8. Data Sources

The prototype database was prepared using:

1. Publicly available information from the official Jharkhand Tourism Development Corporation website.

2. JTDC hotel information supplied during prototype development.

3. Publicly visible hotel-listing information, including published price ranges.

4. Published JTDC booking and cancellation guidance.

### Data Priority

Where multiple sources contain conflicting hotel information, the current public JTDC website information is preferred for the visitor-facing prototype.

Supplementary information is used only when supported by the supplied material.

### Important

The prototype is not automatically synchronized with the JTDC website.

Published information stored in JSON may become outdated and must be reviewed before production use.

---

# 9. Verified Hotel Database

The current prototype contains records for 12 JTDC properties.

These include:

1. Birsa Vihar, Ranchi
2. Paryatan Vihar, Khunti
3. Prabhat Vihar Deluxe, Netarhat
4. Paryatan Vihar, Netarhat
5. Sarovar Vihar, Patratu Lake Resort
6. Paryatan Vihar Patratu
7. Van Vihar, Betla
8. Natraj Vihar, Deoghar
9. Baidyanath Vihar, Deoghar
10. Ratan Vihar, Dhanbad
11. Basuki Vihar, Basukinath
12. Margiya Suvidha Kendra Bagodar, Giridih

The hotel records are stored in:

```text
backend/data/hotels.json
```

The database contains only the fields available in the collected prototype information.

---

# 10. Installation Requirements

The following software is required:

- Python 3
- A web browser
- Visual Studio Code or another code editor

The current prototype does not require Node.js.

A paid API subscription is not required.

---

# 11. Local Setup Instructions

## Step 1: Open Project Folder

Open:

```text
JTDC-Tourism-Chatbot
```

in Visual Studio Code.

## Step 2: Open Terminal

Open:

```text
Terminal > New Terminal
```

## Step 3: Check Python

```powershell
python --version
```

## Step 4: Create Virtual Environment

If the virtual environment does not already exist:

```powershell
python -m venv .venv
```

## Step 5: Activate Virtual Environment

```powershell
.venv\Scripts\Activate.ps1
```

The terminal should display:

```text
(.venv)
```

## Step 6: Install Dependencies

```powershell
pip install -r requirements.txt
```

---

# 12. Start Backend

From the project root:

```powershell
uvicorn backend.main:app --reload
```

Backend address:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

Keep this terminal running.

---

# 13. Start Frontend

Open a second terminal.

From the project root:

```powershell
python -m http.server 5500 --directory frontend
```

Frontend address:

```text
http://127.0.0.1:5500/
```

Open this address in a web browser.

Both servers must remain running during the local demonstration.

---

# 14. API Information

The backend provides a chat endpoint:

```text
POST /api/chat
```

Example request:

```json
{
  "message": "Birsa Vihar ka price batao"
}
```

The API returns a structured response.

Supported response categories include:

```text
welcome
hotels
hotel_finder
hotel_finder_help
comparison
comparison_help
booking
cancellation
contact
not_integrated
fallback
error
```

The frontend uses the response type to display the appropriate message or card.

---

# 15. Recommended Client Demonstration

## Demo 1: Hotel Information

Ask:

```text
Birsa Vihar me kitne rooms hai aur kya price hai?
```

Demonstrates:

- Hotel identification
- Verified database retrieval
- Question-specific information

## Demo 2: Location-Based Discovery

Ask:

```text
Hotels in Deoghar
```

Demonstrates:

- Location recognition
- Matching hotel records

## Demo 3: Hotel Finder

Ask:

```text
Deoghar me â‚¹1500 tak hotel batao
```

Demonstrates:

- Budget filtering
- Location filtering
- Published price information
- Multiple matching hotel results

## Demo 4: Hotel Comparison

Ask:

```text
Patratu ke hotels compare karo
```

Demonstrates:

- Multiple-property comparison
- Published price comparison
- Listed room-count comparison
- Factual observations

## Demo 5: Booking Guidance

Ask:

```text
booking kaise kare?
```

Demonstrates:

- Common Hinglish recognition
- Published booking procedure
- Official booking redirection

## Demo 6: Cancellation Guidance

Ask:

```text
refund kitne din me aayega?
```

Demonstrates:

- Refund-policy retrieval
- Published processing guidance

## Demo 7: Accuracy Safeguard

Ask:

```text
Aaj Patratu me room available hai?
```

Demonstrates:

- Live-data limitation handling
- No unsupported availability claims

## Demo 8: Reset

Click:

```text
New Chat
```

Demonstrates:

- Conversation reset
- Welcome-screen restoration
- Quick-action restoration

---

# 16. Current Prototype Limitations

The following capabilities are not integrated.

## 16.1 Hotel Booking

- Live room availability
- Date-specific tariffs
- Real-time room inventory
- Booking creation
- Booking confirmation generation
- Booking history
- Booking modification transactions
- Actual booking cancellation

## 16.2 Payments

- Payment gateway
- Debit/credit card processing
- UPI payment processing
- Payment-status verification
- Refund initiation
- Live refund tracking

## 16.3 User Accounts

- JTDC account login
- Account registration
- OTP verification
- User profile management
- Booking-history access

## 16.4 Tourism Content

- Complete destination database
- Attraction opening hours
- Attraction entry fees
- Destination closures
- Complete tour-package catalogue
- Current package pricing
- Real-time events
- Complete tourism-experience database
- Verified itinerary planning

## 16.5 External Services

- Live weather
- Maps integration
- Route calculation
- Distance calculation
- Travel-time calculation
- Vehicle booking
- Current vehicle tariffs

## 16.6 Customer Support

- CRM integration
- Support-ticket creation
- Ticket tracking
- Live-agent transfer
- Complaint workflow integration

## 16.7 Additional Channels

- WhatsApp integration
- Mobile-app integration
- Kiosk deployment
- Voice assistant
- Social-media integration

## 16.8 AI Integration

- Hosted LLM
- Local LLM
- Generative itinerary planning
- Retrieval-augmented generation using an LLM

These are future development opportunities.

The prototype does not simulate them as completed production features.

---

# 17. Data Gaps and Integration Requirements

There is an important distinction between:

1. Information or services available on JTDC platforms but not integrated into the chatbot.

2. Information that is not available in the verified prototype dataset.

### Available in JTDC Systems but Not Integrated

Examples:

- Hotel booking
- Availability checks
- Date-specific booking rates
- Payment processing
- Booking confirmation
- Account and OTP processes

These require approved technical integration.

### Not Available in the Current Prototype Dataset

Examples:

- Complete verified destination information
- Current event calendar
- Complete tour-package details
- Current vehicle tariffs
- Detailed attraction operating information

These require approved and current source data.

The file:

```text
backend/data/data_gaps.json
```

stores several current prototype limitations.

---

# 18. Future Development Roadmap

## Phase 1: Content Expansion

Potential additions:

- Approved destination database
- Detailed hotel information
- Official photographs
- Tourism events
- Tour packages
- Attraction information
- Additional verified FAQs

## Phase 2: Production Integration

Potential integrations:

- JTDC hotel availability API
- Booking system
- Date-specific tariff API
- Booking-status API
- Secure payment redirection
- Customer-support system

## Phase 3: Advanced Tourism Assistance

Potential capabilities:

- Verified itinerary planner
- Multilingual language model
- Hindi-script support
- Regional-language support
- Maps integration
- Weather information
- Mobile application integration
- WhatsApp integration

All future features depend on data availability, technical feasibility and JTDC approval.

---

# 19. Future LLM Integration

The current chatbot is rule-based.

An approved language model could later improve:

- Natural-language understanding
- Hindi/Hinglish flexibility
- Typo handling
- Conversational responses
- Complex visitor questions

However, the language model must not become the authoritative source of tourism facts.

Recommended future architecture:

```text
Visitor Question
       |
       v
Intent Detection
       |
       v
Verified JTDC Data Retrieval
       |
       v
Approved Language Model
       |
       v
Grounded Response
       |
       v
Visitor
```

The language model should use approved retrieved information.

Unsupported information should continue to produce a clear limitation response.

---

# 20. Production Deployment Requirements

Before public deployment, the project requires:

- JTDC approval
- Approved production hosting
- Security assessment
- Privacy assessment
- Accessibility testing
- Approved content governance
- API authentication
- HTTPS
- Domain-restricted CORS
- Rate limiting
- Error monitoring
- Audit logging
- Production database or CMS
- Content-update workflow
- User acceptance testing
- Operational support ownership

The current development configuration is not a production security configuration.

---

# 21. Multi-Platform Deployment Potential

The architecture separates the frontend from the backend.

This allows future adaptation for:

- JTDC website
- Jharkhand Tourism website
- Approved tourism portals
- Mobile applications
- Information kiosks
- WhatsApp Business Platform
- Other approved digital channels

Additional development and integration would be required for each channel.

The current prototype is demonstrated as a locally hosted website chatbot.

---

# 22. Privacy and Safety

The prototype should not request:

- Passwords
- OTPs
- UPI PINs
- Card PINs
- CVV numbers
- Unnecessary identity documents

Sensitive booking and payment operations should remain within approved secure systems.

Before public deployment, data collection, retention, consent and deletion procedures must be reviewed and approved.

---

# 23. Prototype Feature Status

| Feature | Status |
|---|---|
| Website Chat Interface | Implemented |
| Floating Chat Widget | Implemented |
| Responsive UI | Implemented |
| Hotel Search | Implemented |
| Location-Based Hotel Search | Implemented |
| Question-Specific Hotel Answers | Implemented |
| Published Hotel Price Ranges | Implemented |
| Hotel Finder | Implemented |
| Budget Filtering | Implemented |
| Parking Filtering | Implemented |
| Lowest Starting-Price Selection | Implemented |
| Hotel Comparison | Implemented |
| Factual Comparison Observations | Implemented |
| Booking Guidance | Implemented |
| Cancellation Guidance | Implemented |
| Refund Guidance | Implemented |
| JTDC Contact Information | Implemented |
| English Queries | Implemented |
| Common Hinglish Queries | Implemented |
| New Chat / Reset | Implemented |
| Official Website Redirection | Implemented |
| Unsupported-Data Fallback | Implemented |
| Live Room Availability | Not Integrated |
| Live Date-Specific Pricing | Not Integrated |
| Actual Hotel Booking | Not Integrated |
| Payment Processing | Not Integrated |
| Login / OTP | Not Integrated |
| Live Refund Tracking | Not Integrated |
| Complete Trip Planner | Not Integrated |
| Maps / Weather | Not Integrated |
| CRM / Live Agent | Not Integrated |
| WhatsApp | Not Integrated |
| LLM | Not Integrated |
| Production Deployment | Not Completed |

---

# 24. Final Project Status

**Project:** Jharkhand Tourism Digital Assistant

**Version:** V1 Functional Demonstration Prototype

### Completed

- Local chatbot frontend
- FastAPI backend
- Verified JSON-based information retrieval
- Hotel search
- Hotel Finder
- Hotel comparison
- Booking guidance
- Cancellation/refund guidance
- Contact information
- Common English/Hinglish intent recognition
- Structured response cards
- New Chat/Reset
- Prototype limitation handling

### Not Completed

- JTDC production integration
- Live booking and payment
- Full destination and itinerary services
- LLM integration
- Production hosting
- Production security approval

### Current Positioning

The project is a functional local prototype intended for stakeholder demonstration, feedback and technical evaluation.

It should not be presented as a fully deployed or production-ready JTDC chatbot.

---

# 25. Disclaimer

This project is a demonstration prototype designed for possible use within the JTDC digital ecosystem.

The chatbot is not currently connected to JTDC's live booking, inventory, payment, refund or customer-support systems.

Published hotel information is stored locally and is not automatically updated.

Actual prices, room availability and booking conditions must be confirmed through the official JTDC platform.

No unsupported tourism information should be presented as a verified fact.

Production deployment requires formal approval, technical integration, security testing and operational readiness.

---

# 26. Final Prototype Enhancements

## Guided Hotel Finder

**Status: Implemented**

The assistant provides a guided hotel-discovery flow.

Visitors can select:

- Preferred location
- Maximum published starting price
- Parking requirement

The selections are passed to the existing
verified hotel-filtering system.

Results are based on stored JTDC hotel data.

Live room availability and date-specific
booking prices are not integrated.

## Hotel Photo Cards

**Status: Implemented**

The prototype displays hotel photographs
extracted from the supplied JTDC hotel
evaluation presentation.

Photographs are mapped to individual
hotel records.

Hotel photographs are displayed in:

- Hotel search results
- Hotel Finder results
- Hotel comparison cards

Missing photographs are not replaced
with unrelated or AI-generated images.

Demonstration use of photographs is
subject to the relevant permissions.

## Optional Answer Feedback

**Status: Implemented**

Visitors can provide optional feedback
using thumbs-up and thumbs-down buttons.

Feedback is stored locally in the browser.

The prototype does not currently send
feedback to JTDC servers or analytics systems.

## Smart Hotel Comparison Summary

**Status: Implemented**

The comparison module provides factual
insights calculated from verified hotel records.

These include:

- Lowest published starting price
- Published starting-price difference
- Listed room-count comparison
- Common recorded facilities

The assistant does not generate subjective
hotel rankings or claim that published
prices are live.

## Final Demonstration Status

The current prototype supports:

- Hotel search
- Hotel filtering
- Guided hotel discovery
- Hotel comparison
- Smart comparison insights
- Hotel photographs
- Booking guidance
- Cancellation and refund guidance
- JTDC contact information
- Common English/Hinglish queries
- Optional answer feedback
- New Chat / Reset
- Verified-information safeguards

The prototype is functional locally.

Production deployment and live JTDC
system integrations remain future work.
