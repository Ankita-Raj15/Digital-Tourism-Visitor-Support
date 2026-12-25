// JTDC Tourism Assistant
// Optional answer feedback
// Local browser storage only

(function () {
    "use strict";

    const STORAGE_KEY = "jtdc_prototype_feedback_v1";

    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) {
        return;
    }

    let feedbackCounter = 0;

    function readFeedback() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.warn("Feedback storage unavailable:", error);
            return {};
        }
    }

    function saveFeedback(feedback) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(feedback)
            );
        } catch (error) {
            console.warn("Unable to save feedback:", error);
        }
    }

    function createFeedbackBar(messageRow) {
        if (messageRow.dataset.feedbackAttached === "true") {
            return;
        }

        const bubble = messageRow.querySelector(".bot-message");

        if (!bubble) {
            return;
        }

        messageRow.dataset.feedbackAttached = "true";

        feedbackCounter += 1;

        const feedbackId =
            "answer-" + Date.now() + "-" + feedbackCounter;

        const feedbackBar = document.createElement("div");
        feedbackBar.className = "answer-feedback";

        const label = document.createElement("span");
        label.className = "feedback-label";
        label.textContent = "Helpful?";

        const positiveButton = document.createElement("button");
        positiveButton.type = "button";
        positiveButton.className = "feedback-button";
        positiveButton.textContent = "👍";
        positiveButton.setAttribute(
            "aria-label",
            "Mark this answer as helpful"
        );

        const negativeButton = document.createElement("button");
        negativeButton.type = "button";
        negativeButton.className = "feedback-button";
        negativeButton.textContent = "👎";
        negativeButton.setAttribute(
            "aria-label",
            "Mark this answer as not helpful"
        );

        const status = document.createElement("span");
        status.className = "feedback-status";
        status.setAttribute("aria-live", "polite");

        function updateSelection(rating) {
            positiveButton.classList.toggle(
                "selected",
                rating === "positive"
            );

            negativeButton.classList.toggle(
                "selected",
                rating === "negative"
            );

            status.textContent = rating
                ? "Thanks for your feedback!"
                : "";
        }

        function recordFeedback(rating) {
            const feedback = readFeedback();

            feedback[feedbackId] = {
                rating: rating,
                timestamp: new Date().toISOString()
            };

            saveFeedback(feedback);
            updateSelection(rating);
        }

        positiveButton.addEventListener("click", function () {
            recordFeedback("positive");
        });

        negativeButton.addEventListener("click", function () {
            recordFeedback("negative");
        });

        feedbackBar.appendChild(label);
        feedbackBar.appendChild(positiveButton);
        feedbackBar.appendChild(negativeButton);
        feedbackBar.appendChild(status);

        bubble.appendChild(feedbackBar);
    }

    function attachFeedbackToAnswers() {
        const botRows = chatMessages.querySelectorAll(
            ".message-row.bot-row"
        );

        botRows.forEach(function (row) {
            // Do not attach feedback to the initial greeting.
            if (row.closest("#initialChatContent")) {
                return;
            }

            createFeedbackBar(row);
        });
    }

    // Watch for new chatbot responses.
    const observer = new MutationObserver(function () {
        attachFeedbackToAnswers();
    });

    observer.observe(chatMessages, {
        childList: true,
        subtree: true
    });

    attachFeedbackToAnswers();
})();
