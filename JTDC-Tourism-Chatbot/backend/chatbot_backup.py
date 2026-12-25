import json
import os


# ============================================================
# PATHS AND DATA LOADING
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")


def load_json(filename):
    path = os.path.join(DATA_DIR, filename)

    try:
        with open(path, "r", encoding="utf-8") as file:
            return json.load(file)

    except (FileNotFoundError, json.JSONDecodeError):
        return {}


HOTELS = load_json("hotels.json")
BOOKING = load_json("booking.json")
CANCELLATION = load_json("cancellation.json")
CONTACTS = load_json("contacts.json")
DATA_GAPS = load_json("data_gaps.json")


# ============================================================
# BASIC HELPERS
# ============================================================

def normalize(text):
    return text.lower().strip()


def get_fallback():
    return DATA_GAPS.get(
        "unverified_information_rule",
        {}
    ).get(
        "fallback_message",
        (
            "I don't have verified JTDC information for that "
            "in the current prototype. Please check the official "
            "JTDC website or contact JTDC support."
        )
    )


# ============================================================
# CONTACT RESPONSE
# ============================================================

def get_contact_response():
    organization = CONTACTS.get("organization", {})

    return {
        "type": "contact",
        "message": (
            "You can contact JTDC using the following "
            "publicly listed details."
        ),
        "data": {
            "organization": organization.get(
                "name",
                "Jharkhand Tourism Development Corporation Ltd."
            ),
            "phone": organization.get("support_phone"),
            "support_email": organization.get("support_email"),
            "official_email": organization.get("official_email"),
            "address": organization.get("address"),
            "website": organization.get("official_website")
        }
    }


# ============================================================
# BOOKING RESPONSE
# ============================================================

def get_booking_response():
    booking = BOOKING.get("hotel_booking", {})

    if not booking:
        return {
            "type": "fallback",
            "message": get_fallback()
        }

    return {
        "type": "booking",
        "message": (
            "Here is the published JTDC hotel booking process."
        ),
        "steps": booking.get("steps", []),
        "payment_methods": booking.get(
            "payment_methods",
            []
        ),
        "notes": booking.get("notes", [])
    }


# ============================================================
# CANCELLATION RESPONSE
# ============================================================

def get_cancellation_response():
    policy = CANCELLATION.get(
        "cancellation_policy",
        {}
    )

    if not policy:
        return {
            "type": "fallback",
            "message": get_fallback()
        }

    return {
        "type": "cancellation",
        "message": (
            "Here is the published JTDC cancellation "
            "and refund guidance."
        ),
        "booking_modification": policy.get(
            "booking_modification",
            {}
        ),
        "partial_room_cancellation": policy.get(
            "partial_room_cancellation",
            {}
        ),
        "full_cancellation": policy.get(
            "full_cancellation",
            {}
        ),
        "deductions": policy.get(
            "deduction_policy",
            []
        ),
        "refund": policy.get(
            "refund",
            {}
        ),
        "limitations": policy.get(
            "prototype_limitations",
            []
        )
    }


# ============================================================
# HOTEL SEARCH
# ============================================================

def search_hotels(message):
    """
    Search verified hotel records.

    Priority:
    1. Specific/distinctive hotel name
    2. District/location
    3. No match

    Generic words such as 'Vihar' are deliberately ignored
    when identifying an individual property.
    """

    hotels = HOTELS.get("hotels", [])

    if not hotels:
        return []

    text = normalize(message)

    ignored_words = {
        "hotel",
        "hotels",
        "vihar",
        "paryatan",
        "resort",
        "deluxe",
        "jtdc",
        "lake"
    }

    # --------------------------------------------------------
    # PRIORITY 1:
    # DISTINCTIVE HOTEL NAME MATCH
    #
    # Example:
    # "Birsa Vihar price" -> Birsa Vihar only
    # --------------------------------------------------------

    specific_matches = []

    for hotel in hotels:
        name = normalize(
            str(hotel.get("name", ""))
        )

        name_words = (
            name
            .replace(",", " ")
            .replace("-", " ")
            .split()
        )

        distinctive_words = [
            word
            for word in name_words
            if len(word) >= 4
            and word not in ignored_words
        ]

        if any(
            word in text
            for word in distinctive_words
        ):
            specific_matches.append(hotel)

    if specific_matches:
        return specific_matches

    # --------------------------------------------------------
    # PRIORITY 2:
    # DISTRICT / LOCATION MATCH
    #
    # Example:
    # "Hotels in Deoghar"
    # --------------------------------------------------------

    district_matches = []

    for hotel in hotels:
        district = normalize(
            str(hotel.get("district", ""))
        )

        if district and district in text:
            district_matches.append(hotel)

    if district_matches:
        return district_matches

    # --------------------------------------------------------
    # Additional location aliases based ONLY on hotel names
    # already stored in verified data.
    # This does not create new tourism facts.
    # --------------------------------------------------------

    location_alias_matches = []

    known_location_words = [
        "patratu",
        "netarhat",
        "betla",
        "basukinath",
        "bagodar",
        "deoghar",
        "ranchi",
        "khunti",
        "dhanbad",
        "giridih",
        "latehar",
        "ramgarh",
        "dumka"
    ]

    requested_locations = [
        location
        for location in known_location_words
        if location in text
    ]

    if requested_locations:
        for hotel in hotels:
            hotel_text = normalize(
                " ".join([
                    str(hotel.get("name", "")),
                    str(hotel.get("district", ""))
                ])
            )

            if any(
                location in hotel_text
                for location in requested_locations
            ):
                location_alias_matches.append(hotel)

    if location_alias_matches:
        return location_alias_matches

    return []


# ============================================================
# HOTEL RESPONSE
# ============================================================

def get_hotel_response(message):
    matches = search_hotels(message)

    if not matches:
        return None

    if len(matches) == 1:
        response_message = (
            "I found the following verified JTDC "
            "hotel information."
        )

    else:
        response_message = (
            "I found multiple verified JTDC hotels "
            "matching your request."
        )

    return {
        "type": "hotels",
        "message": response_message,
        "hotels": matches
    }


# ============================================================
# DATA GAP / UNSUPPORTED LIVE FEATURES
# ============================================================

def detect_data_gap(message):
    text = normalize(message)

    gap_keywords = {

        "Live room availability": [
            "available today",
            "availability",
            "room available",
            "rooms available",
            "available tonight",
            "room tonight",
            "vacancy",
            "vacant room"
        ],

        "Date-specific room pricing": [
            "today price",
            "today rate",
            "exact price",
            "price today",
            "rate today",
            "price tonight",
            "rate tonight"
        ],

        "Online payment": [
            "pay here",
            "make payment",
            "payment here",
            "pay through chatbot",
            "pay in chatbot"
        ],

        "Live refund status": [
            "refund status",
            "where is my refund",
            "refund received",
            "refund pending"
        ],

        "Live events": [
            "event today",
            "events today",
            "current event",
            "current events",
            "upcoming event",
            "upcoming events"
        ],

        "Current tour packages and prices": [
            "tour package price",
            "current package",
            "current tour package",
            "package availability"
        ],

        "Vehicle booking and current vehicle tariffs": [
            "book vehicle",
            "vehicle booking",
            "current vehicle rate",
            "current vehicle tariff"
        ],

        "Live weather": [
            "weather",
            "temperature",
            "rain today",
            "forecast"
        ],

        "Maps and route calculation": [
            "distance",
            "route",
            "how far",
            "directions",
            "travel time"
        ],

        "CRM and support ticket creation": [
            "create ticket",
            "raise ticket",
            "support ticket"
        ],

        "Live agent transfer": [
            "live agent",
            "connect me to agent",
            "transfer to agent"
        ],

        "WhatsApp integration": [
            "whatsapp"
        ],

        "OTP handling": [
            "give otp",
            "my otp",
            "enter otp",
            "share otp"
        ]
    }

    gaps = DATA_GAPS.get(
        "not_integrated",
        []
    )

    for feature, keywords in gap_keywords.items():

        if any(
            keyword in text
            for keyword in keywords
        ):

            for gap in gaps:

                if gap.get("feature") == feature:

                    return {
                        "type": "not_integrated",
                        "feature": feature,
                        "message": gap.get(
                            "message",
                            get_fallback()
                        )
                    }

    return None


# ============================================================
# MAIN CHATBOT RESPONSE
# ============================================================

def get_response(user_message):

    if not user_message:
        return {
            "type": "error",
            "message": (
                "Please type a question so I can help."
            )
        }

    if not user_message.strip():
        return {
            "type": "error",
            "message": (
                "Please type a question so I can help."
            )
        }

    text = normalize(user_message)


    # ========================================================
    # 1. GREETINGS
    # ========================================================

    greeting_words = [
        "hello",
        "hi",
        "hey",
        "namaste",
        "johar"
    ]

    if text in greeting_words:

        return {
            "type": "welcome",

            "message": (
                "Johar! Welcome to the JTDC Tourism Assistant "
                "prototype. I can help with verified JTDC hotel "
                "information, booking guidance, cancellation and "
                "refund guidance, and official JTDC contact "
                "information."
            ),

            "suggestions": [
                "Show JTDC hotels",
                "How do I book a hotel?",
                "What is the cancellation policy?",
                "Contact JTDC"
            ]
        }


    # ========================================================
    # 2. UNSUPPORTED / LIVE DATA
    # Check before normal answers.
    # ========================================================

    gap_response = detect_data_gap(text)

    if gap_response:
        return gap_response


    # ========================================================
    # 3. CANCELLATION / REFUND
    # ========================================================

    cancellation_keywords = [
        "cancel",
        "cancellation",
        "refund",
        "modify booking",
        "booking modification",
        "room cancellation"
    ]

    if any(
        keyword in text
        for keyword in cancellation_keywords
    ):
        return get_cancellation_response()


    # ========================================================
    # 4. CONTACT / SUPPORT
    # ========================================================

    contact_keywords = [
        "contact",
        "phone",
        "email",
        "support",
        "helpdesk",
        "call jtdc",
        "jtdc number",
        "contact number"
    ]

    if any(
        keyword in text
        for keyword in contact_keywords
    ):
        return get_contact_response()


    # ========================================================
    # 5. HOTEL-SPECIFIC OR LOCATION SEARCH
    #
    # IMPORTANT:
    # Do this BEFORE generic booking handling.
    #
    # Example:
    # "Birsa Vihar price"
    # -> Birsa Vihar hotel result
    #
    # Not:
    # -> All hotels
    # ========================================================

    hotel_response = get_hotel_response(text)

    if hotel_response:
        return hotel_response


    # ========================================================
    # 6. BOOKING GUIDANCE
    # ========================================================

    booking_keywords = [
        "book hotel",
        "book a hotel",
        "booking",
        "book room",
        "book a room",
        "how to book",
        "how do i book",
        "how can i book",
        "hotel booking",
        "room booking",
        "booking process",
        "payment method",
        "payment methods"
    ]

    if any(
        keyword in text
        for keyword in booking_keywords
    ):
        return get_booking_response()


    # ========================================================
    # 7. GENERAL HOTEL LIST
    # ========================================================

    general_hotel_queries = [
        "show jtdc hotels",
        "show hotels",
        "list hotels",
        "list jtdc hotels",
        "all hotels",
        "all jtdc hotels",
        "jtdc hotels"
    ]

    if any(
        query in text
        for query in general_hotel_queries
    ):

        hotels = HOTELS.get(
            "hotels",
            []
        )

        if hotels:

            return {
                "type": "hotels",

                "message": (
                    "Here are the verified JTDC hotels "
                    "currently available in the prototype."
                ),

                "hotels": hotels
            }

        return {
            "type": "fallback",

            "message": (
                "The verified hotel database has not "
                "yet been populated in this prototype."
            )
        }


    # ========================================================
    # 8. GENERIC HOTEL QUESTION WITH NO VERIFIED MATCH
    # ========================================================

    if (
        "hotel" in text
        or "hotels" in text
        or "stay" in text
    ):

        return {
            "type": "fallback",

            "message": (
                "I couldn't find a verified JTDC hotel matching "
                "that request in the current prototype. Please "
                "try the hotel name or district, or check the "
                "official JTDC website."
            )
        }


    # ========================================================
    # 9. NO VERIFIED ANSWER
    # ========================================================

    return {
        "type": "fallback",
        "message": get_fallback()
    }
