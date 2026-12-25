// ============================================================
// JTDC TOURISM ASSISTANT
// FRONTEND JAVASCRIPT
// ============================================================


// ============================================================
// API CONFIGURATION
// ============================================================

const API_URL =
    "http://127.0.0.1:8000/api/chat";


// ============================================================
// DOM ELEMENTS
// ============================================================

const chatLauncher =
    document.getElementById("chatLauncher");

const chatWidget =
    document.getElementById("chatWidget");

const closeChat =
    document.getElementById("closeChat");

const chatForm =
    document.getElementById("chatForm");

const messageInput =
    document.getElementById("messageInput");

const chatMessages =
    document.getElementById("chatMessages");

const typingIndicator =
    document.getElementById("typingIndicator");

const sendButton =
    document.getElementById("sendButton");


// Website navigation

const navHome =
    document.getElementById("navHome");

const navDestinations =
    document.getElementById("navDestinations");

const navHotels =
    document.getElementById("navHotels");

const navExperiences =
    document.getElementById("navExperiences");

const navContact =
    document.getElementById("navContact");

const exploreJharkhand =
    document.getElementById("exploreJharkhand");


// ============================================================
// OPEN CHAT
// ============================================================

function openAssistant() {

    chatWidget.classList.add("open");

    chatLauncher.style.display =
        "none";


    setTimeout(() => {

        messageInput.focus();

    }, 150);
}


// ============================================================
// CLOSE CHAT
// ============================================================

function closeAssistant() {

    chatWidget.classList.remove(
        "open"
    );

    chatLauncher.style.display =
        "flex";
}


// ============================================================
// CHAT LAUNCHER EVENTS
// ============================================================

chatLauncher.addEventListener(
    "click",
    openAssistant
);


closeChat.addEventListener(
    "click",
    closeAssistant
);


// ============================================================
// WEBSITE NAVIGATION
// ============================================================


// HOME

navHome.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);


// HOTELS

navHotels.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openAssistant();

        sendMessage(
            "Show JTDC hotels"
        );
    }
);


// CONTACT

navContact.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openAssistant();

        sendMessage(
            "Contact JTDC"
        );
    }
);


// DESTINATIONS

navDestinations.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openAssistant();

        addBotMessage(
            "Detailed verified destination information is not " +
            "available in the current prototype. This feature " +
            "can be expanded when approved JTDC destination " +
            "data is integrated."
        );
    }
);


// EXPERIENCES

navExperiences.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        openAssistant();

        addBotMessage(
            "Detailed verified tourism experience information " +
            "is not available in the current prototype. " +
            "This feature can be expanded when approved JTDC " +
            "experience data is integrated."
        );
    }
);


// EXPLORE JHARKHAND

exploreJharkhand.addEventListener(
    "click",
    () => {

        openAssistant();

        addBotMessage(
            "Johar! I can currently help you explore verified " +
            "JTDC hotels, hotel booking guidance, cancellation " +
            "and refund information, and official JTDC contact " +
            "information."
        );
    }
);


// ============================================================
// QUICK ACTION BUTTONS
// ============================================================

document
    .querySelectorAll("[data-question]")
    .forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const question =
                    button.getAttribute(
                        "data-question"
                    );

                if (question) {

                    openAssistant();

                    sendMessage(question);
                }
            }
        );
    });


// ============================================================
// CHAT FORM
// ============================================================

chatForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const message =
            messageInput.value.trim();

        if (!message) {
            return;
        }

        messageInput.value = "";

        sendMessage(message);
    }
);


// ============================================================
// SEND MESSAGE TO FASTAPI
// ============================================================

async function sendMessage(message) {

    addUserMessage(message);

    showTyping(true);

    messageInput.disabled = true;
    sendButton.disabled = true;

    scrollToBottom();


    try {

        const response =
            await fetch(
                API_URL,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        message: message
                    })
                }
            );


        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );
        }


        const data =
            await response.json();


        showTyping(false);

        renderBotResponse(data);

    }

    catch (error) {

        console.error(
            "Chatbot error:",
            error
        );


        showTyping(false);


        addBotMessage(
            "Iâ€™m unable to connect to the local JTDC " +
            "Tourism Assistant right now. Please make " +
            "sure the FastAPI backend is running."
        );
    }

    finally {

        messageInput.disabled = false;

        sendButton.disabled = false;


        messageInput.focus();

        scrollToBottom();
    }
}


// ============================================================
// USER MESSAGE
// ============================================================

function addUserMessage(text) {

    const row =
        document.createElement("div");


    row.className =
        "message-row user-row";


    const message =
        document.createElement("div");


    message.className =
        "message user-message";


    message.textContent =
        text;


    row.appendChild(message);

    chatMessages.appendChild(row);


    scrollToBottom();
}


// ============================================================
// SIMPLE BOT MESSAGE
// ============================================================

function addBotMessage(text) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    const paragraph =
        document.createElement("p");


    paragraph.textContent =
        text;


    bubble.appendChild(
        paragraph
    );


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// CREATE BOT ROW
// ============================================================

function createBotRow() {

    const row =
        document.createElement("div");


    row.className =
        "message-row bot-row";


    const avatar =
        document.createElement("div");


    avatar.className =
        "small-avatar";


    avatar.textContent =
        "JH";


    const message =
        document.createElement("div");


    message.className =
        "message bot-message";


    row.appendChild(avatar);

    row.appendChild(message);


    return row;
}


// ============================================================
// RESPONSE ROUTER
// ============================================================

function renderBotResponse(data) {

    if (!data || !data.type) {

        addBotMessage(
            "I could not process that response."
        );

        return;
    }


    switch (data.type) {

        case "welcome":

            renderWelcome(data);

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


        case "hotels":

            renderHotels(data);

            break;


        case "not_integrated":

            renderNotIntegrated(data);

            break;


        case "fallback":

            addBotMessage(
                data.message
            );

            break;


        case "error":

            addBotMessage(
                data.message
            );

            break;


        default:

            addBotMessage(
                data.message ||
                "I don't have verified JTDC information for that."
            );
    }
}


// ============================================================
// WELCOME RESPONSE
// ============================================================

function renderWelcome(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    addParagraph(
        bubble,
        data.message
    );


    if (
        data.suggestions &&
        data.suggestions.length
    ) {

        const suggestions =
            document.createElement("div");


        suggestions.className =
            "response-actions";


        data.suggestions.forEach(
            (suggestion) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "response-button";


                button.textContent =
                    suggestion;


                button.addEventListener(
                    "click",
                    () => {

                        sendMessage(
                            suggestion
                        );
                    }
                );


                suggestions.appendChild(
                    button
                );
            }
        );


        bubble.appendChild(
            suggestions
        );
    }


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// BOOKING RESPONSE
// ============================================================

function renderBooking(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    addHeading(
        bubble,
        "Hotel Booking"
    );


    addParagraph(
        bubble,
        data.message
    );


    if (
        data.steps &&
        data.steps.length
    ) {

        const list =
            document.createElement("ol");


        list.className =
            "response-list";


        data.steps.forEach(
            (step) => {

                const item =
                    document.createElement(
                        "li"
                    );


                item.textContent =
                    step;


                list.appendChild(
                    item
                );
            }
        );


        bubble.appendChild(
            list
        );
    }


    if (
        data.payment_methods &&
        data.payment_methods.length
    ) {

        addSubheading(
            bubble,
            "Published payment methods"
        );


        addParagraph(
            bubble,
            data.payment_methods.join(
                " â€¢ "
            )
        );
    }


    addOfficialWebsiteButton(
        bubble
    );


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// CANCELLATION RESPONSE
// ============================================================

function renderCancellation(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    addHeading(
        bubble,
        "Cancellation & Refund"
    );


    addParagraph(
        bubble,
        data.message
    );


    if (
        data.deductions &&
        data.deductions.length
    ) {

        addSubheading(
            bubble,
            "Cancellation deductions"
        );


        const policyBox =
            document.createElement(
                "div"
            );


        policyBox.className =
            "policy-box";


        data.deductions.forEach(
            (item) => {

                const policyRow =
                    document.createElement(
                        "div"
                    );


                policyRow.className =
                    "policy-row";


                const windowText =
                    document.createElement(
                        "span"
                    );


                windowText.textContent =
                    item.cancellation_window;


                const deduction =
                    document.createElement(
                        "strong"
                    );


                deduction.textContent =
                    `${item.deduction_percent}%`;


                policyRow.appendChild(
                    windowText
                );


                policyRow.appendChild(
                    deduction
                );


                policyBox.appendChild(
                    policyRow
                );
            }
        );


        bubble.appendChild(
            policyBox
        );
    }


    if (data.refund) {

        addSubheading(
            bubble,
            "Refund"
        );


        if (data.refund.method) {

            addParagraph(
                bubble,
                `Method: ${data.refund.method}`
            );
        }


        if (
            data.refund
                .typical_processing_time
        ) {

            addParagraph(
                bubble,
                "Typical processing time: " +
                data.refund
                    .typical_processing_time
            );
        }
    }


    const note =
        document.createElement("div");


    note.className =
        "info-note";


    note.textContent =
        "This prototype provides policy guidance only. " +
        "It cannot cancel or modify a booking.";


    bubble.appendChild(note);


    addOfficialWebsiteButton(
        bubble
    );


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// CONTACT RESPONSE
// ============================================================

function renderContact(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    addHeading(
        bubble,
        "Contact JTDC"
    );


    addParagraph(
        bubble,
        data.message
    );


    const contact =
        data.data || {};


    const contactCard =
        document.createElement(
            "div"
        );


    contactCard.className =
        "contact-card";


    if (contact.phone) {

        addContactItem(
            contactCard,
            "Phone",
            contact.phone
        );
    }


    if (contact.support_email) {

        addContactItem(
            contactCard,
            "Support Email",
            contact.support_email
        );
    }


    if (contact.official_email) {

        addContactItem(
            contactCard,
            "Official Email",
            contact.official_email
        );
    }


    if (contact.address) {

        addContactItem(
            contactCard,
            "Office",
            contact.address
        );
    }


    bubble.appendChild(
        contactCard
    );


    if (contact.website) {

        const link =
            document.createElement(
                "a"
            );


        link.href =
            contact.website;


        link.target =
            "_blank";


        link.rel =
            "noopener noreferrer";


        link.className =
            "official-link";


        link.textContent =
            "Visit Official JTDC Website â†—";


        bubble.appendChild(
            link
        );
    }


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// HOTEL RESPONSE
// ============================================================

function renderHotels(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    addHeading(
        bubble,
        "JTDC Hotels"
    );


    addParagraph(
        bubble,
        data.message
    );


    const hotels =
        data.hotels || [];


    if (!hotels.length) {

        addParagraph(
            bubble,
            "No verified hotel data was returned."
        );


        chatMessages.appendChild(
            row
        );


        scrollToBottom();

        return;
    }


    const hotelContainer =
        document.createElement(
            "div"
        );


    hotelContainer.className =
        "hotel-container";


    hotels.forEach(
        (hotel) => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "hotel-card";


            const title =
                document.createElement(
                    "h4"
                );


            title.textContent =
                hotel.name ||
                "JTDC Hotel";


            card.appendChild(
                title
            );


            if (hotel.district) {

                const district =
                    document.createElement(
                        "p"
                    );


                district.className =
                    "hotel-location";


                district.textContent =
                    `ðŸ“ ${hotel.district}`;


                card.appendChild(
                    district
                );
            }


            const meta =
                document.createElement(
                    "div"
                );


            meta.className =
                "hotel-meta";


            if (
                hotel.rooms !==
                undefined
            ) {

                const rooms =
                    document.createElement(
                        "span"
                    );


                rooms.textContent =
                    `${hotel.rooms} rooms`;


                meta.appendChild(
                    rooms
                );
            }


            if (
                hotel.price_min !==
                    undefined &&
                hotel.price_max !==
                    undefined
            ) {

                const price =
                    document.createElement(
                        "span"
                    );


                price.className =
                    "hotel-price";


                price.textContent =
                    `â‚¹${formatNumber(
                        hotel.price_min
                    )}â€“â‚¹${formatNumber(
                        hotel.price_max
                    )}`;


                meta.appendChild(
                    price
                );
            }


            card.appendChild(
                meta
            );


            if (
                hotel.facilities &&
                hotel.facilities.length
            ) {

                const facilities =
                    document.createElement(
                        "p"
                    );


                facilities.className =
                    "hotel-facilities";


                facilities.textContent =
                    hotel.facilities.join(
                        " â€¢ "
                    );


                card.appendChild(
                    facilities
                );
            }


            if (hotel.phone) {

                const phone =
                    document.createElement(
                        "p"
                    );


                phone.className =
                    "hotel-phone";


                phone.textContent =
                    `Contact: ${hotel.phone}`;


                card.appendChild(
                    phone
                );
            }


            if (hotel.price_note) {

                const note =
                    document.createElement(
                        "p"
                    );


                note.className =
                    "price-note";


                note.textContent =
                    hotel.price_note;


                card.appendChild(
                    note
                );
            }


            hotelContainer.appendChild(
                card
            );
        }
    );


    bubble.appendChild(
        hotelContainer
    );


    addOfficialWebsiteButton(
        bubble
    );


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// NOT-INTEGRATED RESPONSE
// ============================================================

function renderNotIntegrated(data) {

    const row =
        createBotRow();


    const bubble =
        row.querySelector(
            ".message"
        );


    const badge =
        document.createElement(
            "span"
        );


    badge.className =
        "prototype-badge";


    badge.textContent =
        "Prototype limitation";


    bubble.appendChild(
        badge
    );


    addParagraph(
        bubble,
        data.message
    );


    addOfficialWebsiteButton(
        bubble
    );


    chatMessages.appendChild(
        row
    );


    scrollToBottom();
}


// ============================================================
// HELPER: HEADING
// ============================================================

function addHeading(
    parent,
    text
) {

    const heading =
        document.createElement(
            "h3"
        );


    heading.className =
        "response-heading";


    heading.textContent =
        text;


    parent.appendChild(
        heading
    );
}


// ============================================================
// HELPER: SUBHEADING
// ============================================================

function addSubheading(
    parent,
    text
) {

    const heading =
        document.createElement(
            "h4"
        );


    heading.className =
        "response-subheading";


    heading.textContent =
        text;


    parent.appendChild(
        heading
    );
}


// ============================================================
// HELPER: PARAGRAPH
// ============================================================

function addParagraph(
    parent,
    text
) {

    if (!text) {
        return;
    }


    const paragraph =
        document.createElement(
            "p"
        );


    paragraph.textContent =
        text;


    parent.appendChild(
        paragraph
    );
}


// ============================================================
// HELPER: CONTACT ITEM
// ============================================================

function addContactItem(
    parent,
    label,
    value
) {

    const item =
        document.createElement(
            "div"
        );


    item.className =
        "contact-item";


    const labelElement =
        document.createElement(
            "span"
        );


    labelElement.className =
        "contact-label";


    labelElement.textContent =
        label;


    const valueElement =
        document.createElement(
            "span"
        );


    valueElement.textContent =
        value;


    item.appendChild(
        labelElement
    );


    item.appendChild(
        valueElement
    );


    parent.appendChild(
        item
    );
}


// ============================================================
// HELPER: OFFICIAL JTDC WEBSITE BUTTON
// ============================================================

function addOfficialWebsiteButton(
    parent
) {

    const link =
        document.createElement(
            "a"
        );


    link.href =
        "https://jtdcl.jharkhand.gov.in/";


    link.target =
        "_blank";


    link.rel =
        "noopener noreferrer";


    link.className =
        "official-link";


    link.textContent =
        "Continue on Official JTDC Website â†—";


    parent.appendChild(
        link
    );
}


// ============================================================
// HELPER: FORMAT NUMBER
// ============================================================

function formatNumber(number) {

    return new Intl.NumberFormat(
        "en-IN"
    ).format(number);
}


// ============================================================
// TYPING INDICATOR
// ============================================================

function showTyping(show) {

    if (show) {

        typingIndicator.classList.remove(
            "hidden"
        );

    } else {

        typingIndicator.classList.add(
            "hidden"
        );
    }
}


// ============================================================
// AUTO SCROLL
// ============================================================

function scrollToBottom() {

    setTimeout(
        () => {

            chatMessages.scrollTop =
                chatMessages.scrollHeight;
        },
        50
    );
}
