// Guided JTDC Hotel Finder
// Uses verified hotel data through the existing chatbot API.

(function () {
    "use strict";

    const chatMessages = document.getElementById("chatMessages");
    const newChatButton = document.getElementById("newChatButton");
    const chatWidget = document.getElementById("chatWidget");
    const chatLauncher = document.getElementById("chatLauncher");

    const STEPS = [
        {
            key: "location",
            title: "Where would you like to stay?",
            options: [
                ["Deoghar", "Deoghar"],
                ["Patratu", "Patratu"],
                ["Netarhat", "Netarhat"],
                ["Ranchi", "Ranchi"],
                ["Any location", ""]
            ]
        },
        {
            key: "budget",
            title: "Choose your maximum published starting price",
            options: [
                ["₹1,000", 1000],
                ["₹2,000", 2000],
                ["₹3,000", 3000],
                ["No preference", null]
            ]
        },
        {
            key: "parking",
            title: "Do you need parking?",
            options: [
                ["Yes, parking required", true],
                ["No preference", false]
            ]
        }
    ];

    let currentStep = 0;
    let answers = {};
    let flowId = 0;

    function makeElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function openChat() {
        chatWidget.classList.add("open");
        chatLauncher.style.display = "none";
    }

    function addBotCard() {
        const row = makeElement(
            "div",
            "message-row bot-row"
        );

        const avatar = makeElement(
            "div",
            "small-avatar",
            "JH"
        );

        const bubble = makeElement(
            "div",
            "message bot-message guided-finder-message"
        );

        row.appendChild(avatar);
        row.appendChild(bubble);

        chatMessages.appendChild(row);

        return bubble;
    }

    function scrollToLatest() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showStep() {
        if (currentStep >= STEPS.length) {
            finishFinder();
            return;
        }

        const step = STEPS[currentStep];
        const activeFlowId = flowId;

        const bubble = addBotCard();

        bubble.appendChild(
            makeElement(
                "h3",
                "response-heading",
                step.title
            )
        );

        const options = makeElement(
            "div",
            "guided-finder-options"
        );

        step.options.forEach(([label, value]) => {
            const button = makeElement(
                "button",
                "guided-finder-option",
                label
            );

            button.type = "button";

            button.addEventListener("click", () => {
                if (activeFlowId !== flowId) {
                    return;
                }

                answers[step.key] = value;

                options.querySelectorAll("button")
                    .forEach((item) => {
                        item.disabled = true;
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

                currentStep += 1;
                showStep();
            });

            options.appendChild(button);
        });

        bubble.appendChild(options);
        scrollToLatest();
    }

    function finishFinder() {
        const parts = [];

        if (answers.location) {
            parts.push(answers.location);
        }

        if (
            answers.budget !== null &&
            answers.budget !== undefined
        ) {
            parts.push(`₹${answers.budget} tak`);
        }

        if (answers.parking) {
            parts.push("parking wale");
        }

        parts.push("JTDC hotels dikhao");

        const question = parts.join(" ");

        // Existing script.js exposes sendMessage globally.
        if (typeof window.sendMessage === "function") {
            window.sendMessage(question);
        } else {
            const bubble = addBotCard();

            bubble.appendChild(
                makeElement(
                    "p",
                    "info-note",
                    "The chatbot connection is unavailable."
                )
            );
        }
    }

    function startGuidedFinder() {
        flowId += 1;
        currentStep = 0;
        answers = {};

        openChat();
        showStep();
    }

    function resetGuidedFinder() {
        flowId += 1;
        currentStep = 0;
        answers = {};
    }

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest(
            '[data-action="guided-finder"]'
        );

        if (!trigger) {
            return;
        }

        event.preventDefault();
        startGuidedFinder();
    });

    if (newChatButton) {
        newChatButton.addEventListener(
            "click",
            resetGuidedFinder
        );
    }

    window.startGuidedFinder = startGuidedFinder;
})();
