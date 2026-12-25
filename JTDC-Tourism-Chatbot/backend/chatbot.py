import json
import os
import re

from backend.language_rules import (
    GREETING_PHRASES,
    BOOKING_PHRASES,
    CANCELLATION_PHRASES,
    CONTACT_PHRASES,
    GENERAL_HOTEL_PHRASES,
    LIVE_AVAILABILITY_PHRASES,
    DATE_SPECIFIC_PRICE_PHRASES,
    LIVE_REFUND_PHRASES,
    WEATHER_PHRASES,
    ROUTE_PHRASES,
    contains_any,
    is_compare_request,
    detect_hotel_question_type,
    detect_language_style,
)

from backend.hotel_finder import (
    is_hotel_finder_request,
    find_matching_hotels,
)

from backend.comparison_summary import (
    build_comparison_summary,
)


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


def normalize(text):
    return (
        str(text)
        .lower()
        .strip()
        .replace("?", "")
        .replace("!", "")
    )


def get_fallback(language="english"):
    if language == "hinglish":
        return (
            "Is question ke liye mere paas current prototype mein "
            "verified JTDC information available nahi hai. "
            "Please official JTDC website check karein ya "
            "JTDC support se contact karein."
        )

    return DATA_GAPS.get(
        "unverified_information_rule", {}
    ).get(
        "fallback_message",
        (
            "I don't have verified JTDC information for that "
            "in the current prototype. Please check the official "
            "JTDC website or contact JTDC support."
        ),
    )


def find_gap(feature, default_message):
    gaps = DATA_GAPS.get("not_integrated", [])

    for gap in gaps:
        if gap.get("feature") == feature:
            return {
                "type": "not_integrated",
                "feature": feature,
                "message": gap.get("message", default_message),
            }

    return {
        "type": "not_integrated",
        "feature": feature,
        "message": default_message,
    }


def detect_data_gap(text):
    checks = [
        (
            LIVE_AVAILABILITY_PHRASES,
            "Live room availability",
            "Live room availability is not integrated into "
            "this prototype. Please check the official JTDC "
            "booking system.",
        ),
        (
            DATE_SPECIFIC_PRICE_PHRASES,
            "Date-specific room pricing",
            "The prototype can show published JTDC price "
            "ranges but cannot confirm exact rates for "
            "selected dates.",
        ),
        (
            LIVE_REFUND_PHRASES,
            "Live refund status",
            "The prototype cannot check the live status "
            "of a refund.",
        ),
        (
            WEATHER_PHRASES,
            "Live weather",
            "Live weather and forecasts are not integrated "
            "into this prototype.",
        ),
        (
            ROUTE_PHRASES,
            "Maps and route calculation",
            "Live navigation, distance and route calculation "
            "are not integrated into this prototype.",
        ),
    ]

    for phrases, feature, message in checks:
        if contains_any(text, phrases):
            return find_gap(feature, message)

    return None


def get_contact_response(language="english"):
    organization = CONTACTS.get("organization", {})

    message = (
        "Ye JTDC ke publicly listed contact details hain."
        if language == "hinglish"
        else "You can contact JTDC using the following "
             "publicly listed details."
    )

    if not organization:
        return {
            "type": "fallback",
            "message": get_fallback(language),
        }

    return {
        "type": "contact",
        "message": message,
        "data": {
            "organization": organization.get("name"),
            "phone": organization.get("support_phone"),
            "support_email": organization.get("support_email"),
            "official_email": organization.get("official_email"),
            "address": organization.get("address"),
            "website": organization.get("official_website"),
        },
    }


def get_booking_response(language="english"):
    booking = BOOKING.get("hotel_booking", {})

    if not booking:
        return {
            "type": "fallback",
            "message": get_fallback(language),
        }

    message = (
        "JTDC website par published hotel booking process "
        "neeche diya gaya hai."
        if language == "hinglish"
        else "Here is the published JTDC hotel booking process."
    )

    return {
        "type": "booking",
        "message": message,
        "steps": booking.get("steps", []),
        "payment_methods": booking.get("payment_methods", []),
        "notes": booking.get("notes", []),
    }


def get_cancellation_response(language="english"):
    policy = CANCELLATION.get("cancellation_policy", {})

    if not policy:
        return {
            "type": "fallback",
            "message": get_fallback(language),
        }

    message = (
        "Ye JTDC website par published cancellation aur "
        "refund guidance hai."
        if language == "hinglish"
        else "Here is the published JTDC cancellation "
             "and refund guidance."
    )

    return {
        "type": "cancellation",
        "message": message,
        "booking_modification": policy.get(
            "booking_modification", {}
        ),
        "partial_room_cancellation": policy.get(
            "partial_room_cancellation", {}
        ),
        "full_cancellation": policy.get(
            "full_cancellation", {}
        ),
        "deductions": policy.get("deduction_policy", []),
        "refund": policy.get("refund", {}),
        "limitations": policy.get(
            "prototype_limitations", []
        ),
    }


def get_hotel_name_words(hotel):
    ignored_words = {
        "hotel",
        "hotels",
        "vihar",
        "paryatan",
        "resort",
        "deluxe",
        "jtdc",
        "lake",
        "property",
    }

    name = normalize(hotel.get("name", ""))

    words = re.findall(r"[a-z]+", name)

    return [
        word
        for word in words
        if len(word) >= 4 and word not in ignored_words
    ]


def search_hotels(message):
    hotels = HOTELS.get("hotels", [])

    if not hotels:
        return []

    text = normalize(message)

    known_locations = [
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
        "dumka",
    ]

    name_matches = []

    for hotel in hotels:
        words = get_hotel_name_words(hotel)

        distinctive_words = [
            word
            for word in words
            if word not in known_locations
        ]

        if any(
            re.search(r"\b" + re.escape(word) + r"\b", text)
            for word in distinctive_words
        ):
            name_matches.append(hotel)

    if name_matches:
        return name_matches

    requested_locations = [
        location
        for location in known_locations
        if re.search(
            r"\b" + re.escape(location) + r"\b",
            text
        )
    ]

    if requested_locations:
        location_matches = []

        for hotel in hotels:
            searchable_text = normalize(
                " ".join([
                    str(hotel.get("name", "")),
                    str(hotel.get("district", "")),
                ])
            )

            if any(
                re.search(
                    r"\b" + re.escape(location) + r"\b",
                    searchable_text
                )
                for location in requested_locations
            ):
                location_matches.append(hotel)

        return location_matches

    return []


def get_hotel_response(message, language="english"):
    hotels = search_hotels(message)

    if not hotels:
        return None

    question_type = detect_hotel_question_type(
        normalize(message)
    )

    requested_fields = []

    for field in ["rooms", "price", "contact", "facilities"]:
        if question_type.get(field):
            requested_fields.append(field)

    if not requested_fields:
        requested_fields = [
            "rooms",
            "price",
            "facilities",
            "contact",
        ]

    if language == "hinglish":
        message_text = (
            "Ye verified JTDC hotel information available hai."
            if len(hotels) == 1
            else "Aapke request ke liye ye verified "
                 "JTDC hotels available hain."
        )
    else:
        message_text = (
            "I found the following verified JTDC "
            "hotel information."
            if len(hotels) == 1
            else "I found multiple verified JTDC hotels "
                 "matching your request."
        )

    return {
        "type": "hotels",
        "message": message_text,
        "hotels": hotels,
        "requested_fields": requested_fields,
    }


def get_all_hotels_response(language="english"):
    hotels = HOTELS.get("hotels", [])

    if not hotels:
        return {
            "type": "fallback",
            "message": get_fallback(language),
        }

    message = (
        "Current prototype mein ye verified JTDC "
        "hotels available hain."
        if language == "hinglish"
        else "Here are the verified JTDC hotels currently "
             "available in the prototype."
    )

    return {
        "type": "hotels",
        "message": message,
        "hotels": hotels,
        "requested_fields": [
            "rooms",
            "price",
            "facilities",
            "contact",
        ],
    }


def create_comparison_observations(
    hotels,
    language="english"
):
    observations = []

    priced = [
        hotel
        for hotel in hotels
        if isinstance(hotel.get("price_min"), (int, float))
        and not isinstance(hotel.get("price_min"), bool)
    ]

    if len(priced) == len(hotels) and len(priced) >= 2:
        lowest = min(
            hotel["price_min"]
            for hotel in priced
        )

        names = [
            hotel["name"]
            for hotel in priced
            if hotel["price_min"] == lowest
        ]

        if language == "hinglish":
            observations.append(
                f"{', '.join(names)} ka published starting "
                f"price â‚¹{lowest:,} hai, jo comparison "
                f"mein sabse kam hai."
            )
        else:
            observations.append(
                f"{', '.join(names)} has the lowest "
                f"published starting price at â‚¹{lowest:,}."
            )

    room_hotels = [
        hotel
        for hotel in hotels
        if isinstance(hotel.get("rooms"), int)
        and not isinstance(hotel.get("rooms"), bool)
    ]

    if len(room_hotels) == len(hotels) and len(room_hotels) >= 2:
        highest = max(
            hotel["rooms"]
            for hotel in room_hotels
        )

        names = [
            hotel["name"]
            for hotel in room_hotels
            if hotel["rooms"] == highest
        ]

        if language == "hinglish":
            observations.append(
                f"{', '.join(names)} mein {highest} "
                f"rooms listed hain."
            )
        else:
            observations.append(
                f"{', '.join(names)} has the highest "
                f"listed room count at {highest}."
            )

    return observations


def get_comparison_response(
    message,
    language="english"
):
    matched_hotels = search_hotels(message)

    if not matched_hotels:
        return {
            "type": "comparison_help",
            "message": (
                "I couldn't find verified JTDC hotels to compare. "
                "Please provide a location or two hotel names."
            ),
            "examples": [
                "Compare Patratu hotels",
                "Compare Deoghar hotels",
            ],
        }

    if len(matched_hotels) == 1:
        hotel_name = matched_hotels[0].get(
            "name", "the selected hotel"
        )

        return {
            "type": "comparison_help",
            "message": (
                f"Only {hotel_name} matched the request. "
                "Please provide another hotel name or "
                "a location with multiple JTDC properties."
            ),
            "examples": [
                "Compare Patratu hotels",
                "Compare Netarhat hotels",
            ],
        }

    if language == "hinglish":
        message_text = (
            "Neeche verified prototype data ke basis par "
            "JTDC hotels ka factual comparison diya gaya hai."
        )

        disclaimer = (
            "Published price ranges live ya date-specific "
            "rates nahi hain. Exact rate aur availability "
            "official JTDC booking system par confirm karein."
        )
    else:
        message_text = (
            "Here is a factual comparison based on "
            "the verified JTDC prototype data."
        )

        disclaimer = (
            "Published price ranges are not live or "
            "date-specific. Confirm applicable rates and "
            "availability through the official JTDC system."
        )

    summary = build_comparison_summary(matched_hotels)

    observations = create_comparison_observations(
        matched_hotels,
        language
    )

    return {
        "type": "comparison",
        "message": message_text,
        "hotels": matched_hotels,
        "fields": [
            "district",
            "rooms",
            "price",
            "facilities",
            "contact",
        ],
        "observations": observations,
        "summary": summary,
        "disclaimer": disclaimer,
    }


def get_hotel_finder_response(
    message,
    language="english"
):
    hotels = HOTELS.get("hotels", [])

    if not hotels:
        return {
            "type": "fallback",
            "message": get_fallback(language),
        }

    matched_hotels, criteria = find_matching_hotels(
        message,
        hotels
    )

    if not matched_hotels:
        return {
            "type": "hotel_finder_help",
            "message": (
                "No verified JTDC hotel matched the selected "
                "filters. Please try a different location "
                "or budget."
            ),
            "criteria": criteria,
            "examples": [
                "Deoghar me â‚¹1500 tak hotel batao",
                "Patratu me lowest price hotel dikhao",
                "Parking wale hotels dikhao",
            ],
        }

    sort_mode = criteria.get("sort_mode", "default")

    if sort_mode == "lowest_price":
        valid_prices = [
            hotel["price_min"]
            for hotel in matched_hotels
            if isinstance(hotel.get("price_min"), (int, float))
            and not isinstance(hotel.get("price_min"), bool)
        ]

        if valid_prices:
            lowest = min(valid_prices)

            matched_hotels = [
                hotel
                for hotel in matched_hotels
                if hotel.get("price_min") == lowest
            ]
        else:
            matched_hotels = []

    elif sort_mode == "highest_rooms":
        valid_counts = [
            hotel["rooms"]
            for hotel in matched_hotels
            if isinstance(hotel.get("rooms"), int)
            and not isinstance(hotel.get("rooms"), bool)
        ]

        if valid_counts:
            highest = max(valid_counts)

            matched_hotels = [
                hotel
                for hotel in matched_hotels
                if hotel.get("rooms") == highest
            ]
        else:
            matched_hotels = []

    if not matched_hotels:
        return {
            "type": "hotel_finder_help",
            "message": (
                "The requested comparison field is not "
                "available for the matching properties."
            ),
            "criteria": criteria,
            "examples": [
                "Deoghar me â‚¹1500 tak hotel batao",
                "Compare Patratu hotels",
            ],
        }

    message_text = (
        "Aapke selected filters ke basis par ye "
        "verified JTDC hotel records match hue hain."
        if language == "hinglish"
        else "These verified JTDC hotel records match "
             "the selected filters."
    )

    summary_parts = []

    locations = criteria.get("locations", [])
    budget = criteria.get("maximum_budget")
    minimum_rooms = criteria.get("minimum_rooms")
    facilities = criteria.get("facilities", [])

    if locations:
        summary_parts.append(
            "Location: " +
            ", ".join(location.title() for location in locations)
        )

    if budget is not None:
        summary_parts.append(
            f"Maximum published starting price: â‚¹{budget:,}"
        )

    if minimum_rooms is not None:
        summary_parts.append(
            f"Minimum rooms: {minimum_rooms}"
        )

    if facilities:
        summary_parts.append(
            "Facilities: " +
            ", ".join(facility.title() for facility in facilities)
        )

    if sort_mode == "lowest_price":
        summary_parts.append(
            "Lowest published starting price"
        )

    if sort_mode == "highest_rooms":
        summary_parts.append(
            "Highest listed room count"
        )

    if budget is not None or sort_mode == "lowest_price":
        disclaimer = (
            "Results use stored published starting prices. "
            "These are not live quotations or guaranteed "
            "rates for selected dates."
        )
    else:
        disclaimer = (
            "Results are based on fields stored in the "
            "verified prototype dataset. Live availability "
            "and date-specific rates are not integrated."
        )

    return {
        "type": "hotel_finder",
        "message": message_text,
        "hotels": matched_hotels,
        "criteria": criteria,
        "criteria_summary": summary_parts,
        "disclaimer": disclaimer,
    }


def get_response(user_message):
    if not isinstance(user_message, str) or not user_message.strip():
        return {
            "type": "error",
            "message": "Please type a question so I can help.",
        }

    text = normalize(user_message)
    language = detect_language_style(text)

    if text in GREETING_PHRASES:
        message = (
            "Johar! Welcome to the JTDC Tourism Assistant "
            "prototype. I can help with verified hotel "
            "information, hotel discovery, hotel comparison, "
            "booking guidance, cancellation/refund guidance "
            "and JTDC contact information."
        )

        return {
            "type": "welcome",
            "message": message,
            "suggestions": [
                "Show JTDC hotels",
                "Compare Patratu hotels",
                "Deoghar me â‚¹1500 tak hotel batao",
                "How do I book a hotel?",
                "What is the cancellation policy?",
                "Contact JTDC",
            ],
        }

    gap_response = detect_data_gap(text)

    if gap_response:
        return gap_response

    if contains_any(text, CANCELLATION_PHRASES):
        return get_cancellation_response(language)

    if is_compare_request(text):
        return get_comparison_response(text, language)

    if is_hotel_finder_request(text):
        return get_hotel_finder_response(text, language)

    if contains_any(text, GENERAL_HOTEL_PHRASES):
        return get_all_hotels_response(language)

    hotel_response = get_hotel_response(text, language)

    if hotel_response:
        return hotel_response

    if contains_any(text, CONTACT_PHRASES):
        return get_contact_response(language)

    if contains_any(text, BOOKING_PHRASES):
        return get_booking_response(language)

    if (
        "hotel" in text
        or "hotels" in text
        or "stay" in text
    ):
        return {
            "type": "fallback",
            "message": (
                "I couldn't find a verified JTDC hotel "
                "matching that request. Please try a hotel "
                "name or district."
            ),
        }

    return {
        "type": "fallback",
        "message": get_fallback(language),
    }
