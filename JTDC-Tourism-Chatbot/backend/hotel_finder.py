import re


BUDGET_MARKERS = [
    "under",
    "below",
    "within",
    "maximum",
    "max",
    "budget",
    "tak",
    "andar",
    "ke andar",
    "se kam",
]


LOWEST_PRICE_PHRASES = [
    "lowest price",
    "lowest starting price",
    "cheapest",
    "lowest rate",
    "sabse sasta",
    "sasta hotel",
    "kam price",
    "lowest published starting price",
]


HIGHEST_ROOM_PHRASES = [
    "most rooms",
    "highest rooms",
    "maximum rooms",
    "largest room count",
    "sabse jyada rooms",
    "sabse zyada rooms",
    "maximum room",
]


PARKING_PHRASES = [
    "parking",
    "parking available",
    "parking wala",
    "parking wale",
    "parking chahiye",
]


FINDER_PHRASES = [
    "find a hotel",
    "find hotel",
    "hotel finder",
    "suggest hotel",
    "show hotel under",
    "hotels under",
    "hotel under",
    "hotel within",
    "budget hotel",
    "hotel batao",
    "hotels batao",
    "hotel dikhao",
    "hotels dikhao",
    "hotel chahiye",
    "stay chahiye",
    "tak hotel",
    "tak ke hotel",
    "ke andar hotel",
    "se kam hotel",
    "lowest price hotel",
    "lowest starting price",
    "cheapest hotel",
    "sabse sasta hotel",
    "parking wala hotel",
    "parking wale hotel",
]


def normalize(text):
    return (
        str(text)
        .lower()
        .strip()
        .replace(",", "")
    )


def contains_any(text, phrases):
    return any(
        phrase in text
        for phrase in phrases
    )


def is_hotel_finder_request(text):
    normalized_text = normalize(text)

    if contains_any(
        normalized_text,
        FINDER_PHRASES
    ):
        return True

    if extract_budget(normalized_text) is not None:
        return True

    if contains_any(
        normalized_text,
        LOWEST_PRICE_PHRASES
    ):
        return True

    if contains_any(
        normalized_text,
        HIGHEST_ROOM_PHRASES
    ):
        return True

    return False


def extract_budget(text):
    normalized_text = normalize(text)

    currency_patterns = [
        r"â‚¹\s*(\d{3,6})",
        r"rs\.?\s*(\d{3,6})",
        r"inr\s*(\d{3,6})",
        r"rupees?\s*(\d{3,6})",
    ]

    for pattern in currency_patterns:
        match = re.search(
            pattern,
            normalized_text
        )

        if match:
            return int(
                match.group(1)
            )

    general_number_pattern = (
        r"\b(\d{3,6})\b"
    )

    number_matches = re.findall(
        general_number_pattern,
        normalized_text
    )

    if not number_matches:
        return None

    if contains_any(
        normalized_text,
        BUDGET_MARKERS
    ):
        return int(
            number_matches[0]
        )

    return None


def extract_minimum_rooms(text):
    normalized_text = normalize(text)

    room_patterns = [
        r"at least\s*(\d+)\s*rooms?",
        r"minimum\s*(\d+)\s*rooms?",
        r"more than\s*(\d+)\s*rooms?",
        r"(\d+)\s*ya usse jyada rooms?",
        r"(\d+)\s*ya usse zyada rooms?",
        r"kam se kam\s*(\d+)\s*rooms?",
    ]

    for pattern in room_patterns:
        match = re.search(
            pattern,
            normalized_text
        )

        if match:
            return int(
                match.group(1)
            )

    return None


def extract_requested_facilities(text):
    normalized_text = normalize(text)

    facilities = []

    if contains_any(
        normalized_text,
        PARKING_PHRASES
    ):
        facilities.append(
            "parking"
        )

    return facilities


def extract_locations(text, hotels):
    normalized_text = normalize(text)

    verified_locations = set()

    for hotel in hotels:
        district = normalize(
            hotel.get(
                "district",
                ""
            )
        )

        if district:
            verified_locations.add(
                district
            )

        name_words = normalize(
            hotel.get(
                "name",
                ""
            )
        ).replace(
            ",",
            " "
        ).split()

        ignored_name_words = {
            "hotel",
            "vihar",
            "paryatan",
            "resort",
            "deluxe",
            "sarovar",
            "prabhat",
            "birsa",
            "natraj",
            "baidyanath",
            "ratan",
            "basuki",
            "margiya",
            "suvidha",
            "kendra",
            "van",
        }

        for word in name_words:
            if (
                len(word) >= 4
                and word not in ignored_name_words
            ):
                verified_locations.add(
                    word
                )

    return [
        location
        for location in verified_locations
        if location in normalized_text
    ]


def hotel_matches_locations(
    hotel,
    requested_locations
):
    if not requested_locations:
        return True

    hotel_text = normalize(
        " ".join(
            [
                str(
                    hotel.get(
                        "name",
                        ""
                    )
                ),
                str(
                    hotel.get(
                        "district",
                        ""
                    )
                ),
            ]
        )
    )

    return any(
        location in hotel_text
        for location in requested_locations
    )


def hotel_matches_budget(
    hotel,
    maximum_budget
):
    if maximum_budget is None:
        return True

    price_min = hotel.get(
        "price_min"
    )

    if price_min is None:
        return False

    return (
        price_min <= maximum_budget
    )


def hotel_matches_minimum_rooms(
    hotel,
    minimum_rooms
):
    if minimum_rooms is None:
        return True

    rooms = hotel.get(
        "rooms"
    )

    if rooms is None:
        return False

    return rooms >= minimum_rooms


def hotel_matches_facilities(
    hotel,
    requested_facilities
):
    if not requested_facilities:
        return True

    stored_facilities = [
        normalize(facility)
        for facility in hotel.get(
            "facilities",
            []
        )
    ]

    for requested in requested_facilities:
        if not any(
            requested in stored
            for stored in stored_facilities
        ):
            return False

    return True


def find_matching_hotels(
    message,
    hotels
):
    normalized_message = normalize(
        message
    )

    budget = extract_budget(
        normalized_message
    )

    minimum_rooms = extract_minimum_rooms(
        normalized_message
    )

    requested_facilities = (
        extract_requested_facilities(
            normalized_message
        )
    )

    requested_locations = (
        extract_locations(
            normalized_message,
            hotels
        )
    )

    matches = []

    for hotel in hotels:
        if not hotel_matches_locations(
            hotel,
            requested_locations
        ):
            continue

        if not hotel_matches_budget(
            hotel,
            budget
        ):
            continue

        if not hotel_matches_minimum_rooms(
            hotel,
            minimum_rooms
        ):
            continue

        if not hotel_matches_facilities(
            hotel,
            requested_facilities
        ):
            continue

        matches.append(
            hotel
        )

    sort_mode = "default"

    if contains_any(
        normalized_message,
        LOWEST_PRICE_PHRASES
    ):
        sort_mode = "lowest_price"

        matches.sort(
            key=lambda hotel: (
                hotel.get(
                    "price_min"
                )
                if hotel.get(
                    "price_min"
                ) is not None
                else float("inf")
            )
        )

    elif contains_any(
        normalized_message,
        HIGHEST_ROOM_PHRASES
    ):
        sort_mode = "highest_rooms"

        matches.sort(
            key=lambda hotel: (
                hotel.get(
                    "rooms"
                )
                if hotel.get(
                    "rooms"
                ) is not None
                else -1
            ),
            reverse=True
        )

    criteria = {
        "locations": requested_locations,
        "maximum_budget": budget,
        "minimum_rooms": minimum_rooms,
        "facilities": requested_facilities,
        "sort_mode": sort_mode,
    }

    return matches, criteria
