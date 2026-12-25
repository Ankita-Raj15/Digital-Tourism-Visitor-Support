# JTDC Hotel Comparison Summary
# Uses only existing verified hotel records.


def get_valid_number(hotel, field):
    value = hotel.get(field)

    if isinstance(value, bool):
        return None

    if isinstance(value, (int, float)):
        return value

    return None


def build_comparison_summary(hotels):
    if len(hotels) < 2:
        return []

    insights = []

    # Lowest published starting price
    priced_hotels = [
        hotel for hotel in hotels
        if get_valid_number(hotel, "price_min") is not None
    ]

    if len(priced_hotels) == len(hotels):
        lowest_price = min(
            hotel["price_min"] for hotel in priced_hotels
        )

        lowest_hotels = [
            hotel["name"]
            for hotel in priced_hotels
            if hotel["price_min"] == lowest_price
        ]

        insights.append({
            "title": "Lowest published starting price",
            "value": ", ".join(lowest_hotels),
            "detail": f"Starting from â‚¹{lowest_price:,}"
        })

        # Starting-price difference
        highest_price = max(
            hotel["price_min"] for hotel in priced_hotels
        )

        difference = highest_price - lowest_price

        if difference > 0:
            insights.append({
                "title": "Starting-price difference",
                "value": f"â‚¹{difference:,}",
                "detail": (
                    "Difference between the highest and lowest "
                    "published starting prices in this comparison."
                )
            })

    # Listed room counts
    room_hotels = [
        hotel for hotel in hotels
        if get_valid_number(hotel, "rooms") is not None
    ]

    if len(room_hotels) == len(hotels):
        room_counts = [
            hotel["rooms"] for hotel in room_hotels
        ]

        if len(set(room_counts)) == 1:
            insights.append({
                "title": "Listed room count",
                "value": f"{room_counts[0]} rooms each",
                "detail": (
                    "All compared properties have the same "
                    "listed room count."
                )
            })
        else:
            highest_rooms = max(room_counts)

            names = [
                hotel["name"]
                for hotel in room_hotels
                if hotel["rooms"] == highest_rooms
            ]

            insights.append({
                "title": "Highest listed room count",
                "value": ", ".join(names),
                "detail": f"{highest_rooms} listed rooms"
            })

    # Common recorded facilities
    facility_sets = []

    for hotel in hotels:
        facilities = hotel.get("facilities", [])

        if not isinstance(facilities, list):
            facility_sets = []
            break

        facility_sets.append({
            str(facility).strip().lower()
            for facility in facilities
            if str(facility).strip()
        })

    if facility_sets:
        common = set.intersection(*facility_sets)

        if common:
            insights.append({
                "title": "Common recorded facilities",
                "value": ", ".join(
                    sorted(item.title() for item in common)
                ),
                "detail": (
                    "Facilities recorded for every compared "
                    "property in the prototype dataset."
                )
            })

    return insights
