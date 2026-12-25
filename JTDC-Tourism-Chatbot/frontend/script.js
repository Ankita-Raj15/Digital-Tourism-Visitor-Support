"use strict";

// JTDC Tourism Assistant
// Frontend API and response rendering

// YAHAN APNA RENDER URL LIKHEIN (YOUR-APP ko badlein)
const API_URL = "https://https://digital-tourism-visitor-support.onrender.com/api/chat";

const chatLauncher = document.getElementById("chatLauncher");
const chatWidget = document.getElementById("chatWidget");
const closeChat = document.getElementById("closeChat");
const newChatButton = document.getElementById("newChatButton");

const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");
const typingIndicator = document.getElementById("typingIndicator");
const sendButton = document.getElementById("sendButton");

const navHome = document.getElementById("navHome");
const navDestinations = document.getElementById("navDestinations");
const navHotels = document.getElementById("navHotels");
const navCompare = document.getElementById("navCompare");
const navExperiences = document.getElementById("navExperiences");
const navContact = document.getElementById("navContact");
const exploreJharkhand = document.getElementById("exploreJharkhand");

const initialChatHTML = chatMessages.innerHTML;

let chatSession = 0;
let requestPending = false;


// ---------------------------------------------------------
// OPEN AND CLOSE CHAT
// ---------------------------------------------------------

function openAssistant() {
    chatWidget.classList.add("open");
    chatLauncher.style.display = "none";

    setTimeout(() => {
        messageInput.focus();
    }, 150);
}


function closeAssistant() {
    chatWidget.classList.remove("open");
    chatLauncher.style.display = "flex";
}


chatLauncher.addEventListener("click", openAssistant);
closeChat.addEventListener("click", closeAssistant);


// ---------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------

navHome.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


navHotels.addEventListener("click", (event) => {
    event.preventDefault();
    openAssistant();
    sendMessage("Show JTDC hotels");
});


navCompare.addEventListener("click", (event) => {
    event.preventDefault();
    openAssistant();
    sendMessage("Compare Patratu hotels");
});


navContact.addEventListener("click", (event) => {
    event.preventDefault();
    openAssistant();
    sendMessage("Contact JTDC");
});


navDestinations.addEventListener("click", (event) => {
    event.preventDefault();
    openAssistant();

    addBotMessage(
        "Detailed verified destination information is not " +
        "available in the current prototype. This feature " +
        "requires approved JTDC destination data."
    );
});


navExperiences.addEventListener("click", (event) => {
    event.preventDefault();
    openAssistant();

    addBotMessage(
        "Detailed verified tourism experience information " +
        "is not available in the current prototype."
    );
});


exploreJharkhand.addEventListener("click", () => {
    openAssistant();

    addBotMessage(
        "Johar! I can help with verified JTDC hotels, " +
        "hotel discovery, comparison, booking guidance, " +
        "cancellation/refund information and JTDC contacts."
    );
});


// ---------------------------------------------------------
// QUICK ACTIONS
// ---------------------------------------------------------

function attachQuestionButtons() {
    document.querySelectorAll("[data-question]").forEach((button) => {
        if (button.dataset.listenerAttached === "true") {
            return;
        }

        button.dataset.listenerAttached = "true";

        button.addEventListener("click", () => {
            const question = button.getAttribute("data-question");

            if (question) {
                openAssistant();
                sendMessage(question);
            }
        });
    });
}


attachQuestionButtons();


// ---------------------------------------------------------
// MESSAGE SUBMISSION
// ---------------------------------------------------------

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (!message || requestPending) {
        return;
    }

    messageInput.value = "";
    sendMessage(message);
});


// ---------------------------------------------------------
// RESET CHAT
// ---------------------------------------------------------

newChatButton.addEventListener("click", resetChat);


function resetChat() {
    chatSession += 1;

    chatMessages.innerHTML = initialChatHTML;

    messageInput.value = "";
    messageInput.disabled = false;
    sendButton.disabled = false;

    requestPending = false;

    showTyping(false);
    attachQuestionButtons();

    messageInput.focus();
    scrollToBottom();
}


// ---------------------------------------------------------
// SEND MESSAGE
// ---------------------------------------------------------

async function sendMessage(message) {
    if (requestPending) {
        return;
    }

    const sessionAtStart = chatSession;

    requestPending = true;

    addUserMessage(message);
    showTyping(true);

    messageInput.disabled = true;
    sendButton.disabled = true;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error(
                `Server returned ${response.status}`
            );
        }

        const data = await response.json();

        // Ignore an old response after New Chat.
        if (sessionAtStart !== chatSession) {
            return;
        }

        showTyping(false);
        renderBotResponse(data);

    } catch (error) {
        console.error("Chatbot error:", error);

        if (sessionAtStart !== chatSession) {
            return;
        }

        showTyping(false);

        addBotMessage(
            "Unable to connect to the assistant right now. " +
            "Please try again in a minute."
        );

    } finally {
        if (sessionAtStart === chatSession) {
            requestPending = false;

            messageInput.disabled = false;
            sendButton.disabled = false;

            messageInput.focus();
            scrollToBottom();
        }
    }
}


// Explicit access for Guided Finder.
window.sendMessage = sendMessage;
window.openAssistant = openAssistant;


// ---------------------------------------------------------
// MESSAGE HELPERS
// ---------------------------------------------------------

function addUserMessage(text) {
    const row = document.createElement("div");
    row.className = "message-row user-row";

    const bubble = document.createElement("div");
    bubble.className = "message user-message";
    bubble.textContent = text;

    row.appendChild(bubble);
    chatMessages.appendChild(row);

    scrollToBottom();
}


function createBotRow() {
    const row = document.createElement("div");
    row.className = "message-row bot-row";

    const avatar = document.createElement("div");
    avatar.className = "small-avatar";
    avatar.textContent = "JH";

    const bubble = document.createElement("div");
    bubble.className = "message bot-message";

    row.appendChild(avatar);
    row.appendChild(bubble);

    return row;
}


function addBotMessage(text) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addParagraph(bubble, text);

    chatMessages.appendChild(row);
    scrollToBottom();
}


function addParagraph(parent, text) {
    if (!text) {
        return;
    }

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    parent.appendChild(paragraph);
}


function addHeading(parent, text) {
    const heading = document.createElement("h3");
    heading.className = "response-heading";
    heading.textContent = text;

    parent.appendChild(heading);
}


function addSubheading(parent, text) {
    const heading = document.createElement("h4");
    heading.className = "response-subheading";
    heading.textContent = text;

    parent.appendChild(heading);
}


function createButton(text, question) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "response-button";
    button.textContent = text;

    button.addEventListener("click", () => {
        sendMessage(question);
    });

    return button;
}


function addOfficialWebsiteButton(parent) {
    const link = document.createElement("a");

    link.href = "https://jtdcl.jharkhand.gov.in/";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "official-link";

    link.textContent = "Continue on Official JTDC Website ↗";

    parent.appendChild(link);
}


function formatNumber(number) {
    return new Intl.NumberFormat("en-IN").format(number);
}


function showTyping(show) {
    typingIndicator.classList.toggle("hidden", !show);
}


function scrollToBottom() {
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 50);
}


// ---------------------------------------------------------
// RESPONSE ROUTER
// ---------------------------------------------------------

function renderBotResponse(data) {
    if (!data || !data.type) {
        addBotMessage("I could not process that response.");
        return;
    }

    switch (data.type) {
        case "welcome":
            renderWelcome(data);
            break;

        case "hotels":
            renderHotels(data);
            break;

        case "hotel_finder":
            renderHotelFinder(data);
            break;

        case "hotel_finder_help":
            renderHelp(data, "Find a Hotel");
            break;

        case "comparison":
            renderComparison(data);
            break;

        case "comparison_help":
            renderHelp(data, "Compare Hotels");
            break;

        case "booking":
            renderBooking(data);
            break;

        case "cancellation":
            renderCancellation(data);
            break;

        case "contact":
            renderContact(data);
            break;

        case "not_integrated":
            renderNotIntegrated(data);
            break;

        case "fallback":
        case "error":
            addBotMessage(data.message);
            break;

        default:
            addBotMessage(
                data.message ||
                "I don't have verified JTDC information for that."
            );
    }
}


// ---------------------------------------------------------
// WELCOME
// ---------------------------------------------------------

function renderWelcome(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addParagraph(bubble, data.message);

    if (Array.isArray(data.suggestions)) {
        const actions = document.createElement("div");
        actions.className = "response-actions";

        data.suggestions.forEach((suggestion) => {
            actions.appendChild(
                createButton(suggestion, suggestion)
            );
        });

        bubble.appendChild(actions);
    }

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// HOTEL CARD HELPERS
// ---------------------------------------------------------

function addHotelDetailRow(parent, label, value, valueClass = "") {
    const row = document.createElement("div");
    row.className = "hotel-detail-row";

    const labelElement = document.createElement("span");
    labelElement.textContent = label;

    const valueElement = document.createElement("strong");
    valueElement.textContent = value;

    if (valueClass) {
        valueElement.classList.add(valueClass);
    }

    row.appendChild(labelElement);
    row.appendChild(valueElement);

    parent.appendChild(row);
}


function createHotelCard(hotel, requestedFields) {
    const card = document.createElement("div");
    card.className = "hotel-card";

    const title = document.createElement("h4");
    title.textContent = hotel.name || "JTDC Hotel";

    card.appendChild(title);

    if (hotel.district) {
        const location = document.createElement("p");
        location.className = "hotel-location";
        location.textContent = `📍 ${hotel.district}`;

        card.appendChild(location);
    }

    if (
        requestedFields.includes("rooms") &&
        hotel.rooms !== undefined &&
        hotel.rooms !== null
    ) {
        addHotelDetailRow(
            card,
            "Rooms",
            String(hotel.rooms)
        );
    }

    if (
        requestedFields.includes("price") &&
        hotel.price_min != null &&
        hotel.price_max != null
    ) {
        addHotelDetailRow(
            card,
            "Published price range",
            `₹${formatNumber(hotel.price_min)}–₹${formatNumber(hotel.price_max)}`,
            "hotel-price"
        );

        if (hotel.price_note) {
            const note = document.createElement("p");
            note.className = "price-note";
            note.textContent = hotel.price_note;

            card.appendChild(note);
        }
    }

    if (
        requestedFields.includes("facilities") &&
        Array.isArray(hotel.facilities) &&
        hotel.facilities.length
    ) {
        const facilities = document.createElement("p");
        facilities.className = "hotel-facilities";

        facilities.textContent =
            "Facilities: " + hotel.facilities.join(" • ");

        card.appendChild(facilities);
    }

    if (requestedFields.includes("contact") && hotel.phone) {
        const phone = document.createElement("p");
        phone.className = "hotel-phone";
        phone.textContent = `Contact: ${hotel.phone}`;

        card.appendChild(phone);
    }

    return card;
}


// ---------------------------------------------------------
// HOTEL SEARCH
// ---------------------------------------------------------

function renderHotels(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "JTDC Hotels");
    addParagraph(bubble, data.message);

    const hotels = data.hotels || [];

    const fields = data.requested_fields || [
        "rooms",
        "price",
        "facilities",
        "contact"
    ];

    const container = document.createElement("div");
    container.className = "hotel-container";

    hotels.forEach((hotel) => {
        container.appendChild(
            createHotelCard(hotel, fields)
        );
    });

    if (!hotels.length) {
        addParagraph(bubble, "No verified hotel data was returned.");
    } else {
        bubble.appendChild(container);
    }

    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// HOTEL FINDER
// ---------------------------------------------------------

function renderHotelFinder(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "Find a JTDC Hotel");
    addParagraph(bubble, data.message);

    if (
        Array.isArray(data.criteria_summary) &&
        data.criteria_summary.length
    ) {
        const criteriaBox = document.createElement("div");
        criteriaBox.className = "finder-criteria";

        const heading = document.createElement("h4");
        heading.textContent = "Your filters";

        criteriaBox.appendChild(heading);

        data.criteria_summary.forEach((criterion) => {
            const badge = document.createElement("span");
            badge.className = "finder-filter-badge";
            badge.textContent = criterion;

            criteriaBox.appendChild(badge);
        });

        bubble.appendChild(criteriaBox);
    }

    const container = document.createElement("div");
    container.className = "hotel-container";

    (data.hotels || []).forEach((hotel) => {
        const card = createHotelCard(
            hotel,
            ["rooms", "price", "facilities", "contact"]
        );

        card.classList.add("finder-hotel-card");
        container.appendChild(card);
    });

    bubble.appendChild(container);

    if (data.disclaimer) {
        const note = document.createElement("div");
        note.className = "finder-disclaimer";
        note.textContent = data.disclaimer;

        bubble.appendChild(note);
    }

    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// COMPARISON FIELD
// ---------------------------------------------------------

function addComparisonField(parent, label, value, valueClass = "") {
    const field = document.createElement("div");
    field.className = "comparison-field";

    const labelElement = document.createElement("span");
    labelElement.className = "comparison-label";
    labelElement.textContent = label;

    const valueElement = document.createElement("strong");
    valueElement.className = "comparison-value";
    valueElement.textContent = value;

    if (valueClass) {
        valueElement.classList.add(valueClass);
    }

    field.appendChild(labelElement);
    field.appendChild(valueElement);

    parent.appendChild(field);
}


// ---------------------------------------------------------
// SMART COMPARISON SUMMARY
// ---------------------------------------------------------

function renderComparisonSummary(parent, summary) {
    if (!Array.isArray(summary) || !summary.length) {
        return false;
    }

    const section = document.createElement("section");
    section.className = "smart-comparison-summary";

    const heading = document.createElement("h4");
    heading.className = "smart-summary-heading";
    heading.textContent = "Comparison Highlights";

    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "smart-summary-grid";

    const icons = {
        "Lowest published starting price": "₹",
        "Starting-price difference": "−",
        "Listed room count": "▦",
        "Highest listed room count": "▦",
        "Common recorded facilities": "◆"
    };

    summary.forEach((insight) => {
        const card = document.createElement("div");
        card.className = "smart-summary-card";

        const title = document.createElement("div");
        title.className = "smart-summary-title";

        const icon = icons[insight.title] || "✓";

        title.textContent = `${icon} ${insight.title}`;

        const value = document.createElement("strong");
        value.className = "smart-summary-value";
        value.textContent = insight.value || "";

        const detail = document.createElement("p");
        detail.className = "smart-summary-detail";
        detail.textContent = insight.detail || "";

        card.appendChild(title);
        card.appendChild(value);
        card.appendChild(detail);

        grid.appendChild(card);
    });

    section.appendChild(grid);
    parent.appendChild(section);

    return true;
}


// ---------------------------------------------------------
// HOTEL COMPARISON
// ---------------------------------------------------------

function renderComparison(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "Compare JTDC Hotels");
    addParagraph(bubble, data.message);

    const hotels = data.hotels || [];

    if (hotels.length < 2) {
        addParagraph(
            bubble,
            "At least two verified hotels are required for comparison."
        );

        chatMessages.appendChild(row);
        return;
    }

    const scroll = document.createElement("div");
    scroll.className = "comparison-scroll";

    const grid = document.createElement("div");
    grid.className = "comparison-grid";

    hotels.forEach((hotel) => {
        const card = document.createElement("article");
        card.className = "comparison-card";

        const title = document.createElement("h4");
        title.textContent = hotel.name || "JTDC Hotel";

        card.appendChild(title);

        if (hotel.district) {
            const location = document.createElement("p");
            location.className = "comparison-location";
            location.textContent = `📍 ${hotel.district}`;

            card.appendChild(location);
        }

        addComparisonField(
            card,
            "Rooms",
            hotel.rooms != null
                ? String(hotel.rooms)
                : "Not available"
        );

        const price =
            hotel.price_min != null && hotel.price_max != null
                ? `₹${formatNumber(hotel.price_min)}–₹${formatNumber(hotel.price_max)}`
                : "Not available";

        addComparisonField(
            card,
            "Published price range",
            price,
            "comparison-price"
        );

        const facilities =
            Array.isArray(hotel.facilities) && hotel.facilities.length
                ? hotel.facilities.join(" • ")
                : "Not available";

        addComparisonField(card, "Facilities", facilities);

        addComparisonField(
            card,
            "Contact",
            hotel.phone || "Not available"
        );

        grid.appendChild(card);
    });

    scroll.appendChild(grid);
    bubble.appendChild(scroll);

    // New summary takes priority.
    // Old observations remain as a fallback only.
    const summaryDisplayed = renderComparisonSummary(
        bubble,
        data.summary
    );

    if (
        !summaryDisplayed &&
        Array.isArray(data.observations) &&
        data.observations.length
    ) {
        const observationBox = document.createElement("div");
        observationBox.className = "comparison-observations";

        const heading = document.createElement("h4");
        heading.textContent = "Factual observations";

        observationBox.appendChild(heading);

        const list = document.createElement("ul");

        data.observations.forEach((observation) => {
            const item = document.createElement("li");
            item.textContent = observation;
            list.appendChild(item);
        });

        observationBox.appendChild(list);
        bubble.appendChild(observationBox);
    }

    if (data.disclaimer) {
        const disclaimer = document.createElement("div");
        disclaimer.className = "comparison-disclaimer";
        disclaimer.textContent = data.disclaimer;

        bubble.appendChild(disclaimer);
    }

    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// HELP RESPONSES
// ---------------------------------------------------------

function renderHelp(data, title) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    const badge = document.createElement("span");
    badge.className =
        title === "Find a Hotel"
            ? "finder-badge"
            : "comparison-badge";

    badge.textContent = title;
    bubble.appendChild(badge);

    addParagraph(bubble, data.message);

    if (Array.isArray(data.examples) && data.examples.length) {
        addSubheading(bubble, "Try an example");

        const actions = document.createElement("div");
        actions.className = "response-actions";

        data.examples.forEach((example) => {
            actions.appendChild(createButton(example, example));
        });

        bubble.appendChild(actions);
    }

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// BOOKING
// ---------------------------------------------------------

function renderBooking(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "Hotel Booking");
    addParagraph(bubble, data.message);

    if (Array.isArray(data.steps) && data.steps.length) {
        const list = document.createElement("ol");
        list.className = "response-list";

        data.steps.forEach((step) => {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        bubble.appendChild(list);
    }

    if (
        Array.isArray(data.payment_methods) &&
        data.payment_methods.length
    ) {
        addSubheading(bubble, "Published payment methods");

        addParagraph(
            bubble,
            data.payment_methods.join(" • ")
        );
    }

    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// CANCELLATION
// ---------------------------------------------------------

function renderCancellation(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "Cancellation & Refund");
    addParagraph(bubble, data.message);

    if (Array.isArray(data.deductions) && data.deductions.length) {
        addSubheading(bubble, "Cancellation deductions");

        const box = document.createElement("div");
        box.className = "policy-box";

        data.deductions.forEach((item) => {
            const policyRow = document.createElement("div");
            policyRow.className = "policy-row";

            const windowText = document.createElement("span");
            windowText.textContent = item.cancellation_window;

            const deduction = document.createElement("strong");
            deduction.textContent = `${item.deduction_percent}%`;

            policyRow.appendChild(windowText);
            policyRow.appendChild(deduction);

            box.appendChild(policyRow);
        });

        bubble.appendChild(box);
    }

    if (data.refund) {
        addSubheading(bubble, "Refund");

        if (data.refund.method) {
            addParagraph(
                bubble,
                `Method: ${data.refund.method}`
            );
        }

        if (data.refund.typical_processing_time) {
            addParagraph(
                bubble,
                "Typical processing time: " +
                data.refund.typical_processing_time
            );
        }
    }

    const note = document.createElement("div");
    note.className = "info-note";

    note.textContent =
        "This prototype provides policy guidance only. " +
        "It cannot cancel or modify a booking.";

    bubble.appendChild(note);

    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// CONTACT
// ---------------------------------------------------------

function addContactItem(parent, label, value) {
    const item = document.createElement("div");
    item.className = "contact-item";

    const labelElement = document.createElement("span");
    labelElement.className = "contact-label";
    labelElement.textContent = label;

    const valueElement = document.createElement("span");
    valueElement.textContent = value;

    item.appendChild(labelElement);
    item.appendChild(valueElement);

    parent.appendChild(item);
}


function renderContact(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    addHeading(bubble, "Contact JTDC");
    addParagraph(bubble, data.message);

    const contact = data.data || {};

    const card = document.createElement("div");
    card.className = "contact-card";

    if (contact.phone) {
        addContactItem(card, "Phone", contact.phone);
    }

    if (contact.support_email) {
        addContactItem(
            card,
            "Support Email",
            contact.support_email
        );
    }

    if (contact.official_email) {
        addContactItem(
            card,
            "Official Email",
            contact.official_email
        );
    }

    if (contact.address) {
        addContactItem(card, "Office", contact.address);
    }

    bubble.appendChild(card);

    if (contact.website) {
        const link = document.createElement("a");

        link.href = contact.website;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "official-link";
        link.textContent = "Visit Official JTDC Website ↗";

        bubble.appendChild(link);
    }

    chatMessages.appendChild(row);
    scrollToBottom();
}


// ---------------------------------------------------------
// UNSUPPORTED DATA
// ---------------------------------------------------------

function renderNotIntegrated(data) {
    const row = createBotRow();
    const bubble = row.querySelector(".message");

    const badge = document.createElement("span");
    badge.className = "prototype-badge";
    badge.textContent = "Prototype limitation";

    bubble.appendChild(badge);

    addParagraph(bubble, data.message);
    addOfficialWebsiteButton(bubble);

    chatMessages.appendChild(row);
    scrollToBottom();
}
