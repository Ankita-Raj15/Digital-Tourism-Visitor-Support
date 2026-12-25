# JTDC Tourism Assistant
# English and Hinglish language rules


GREETING_PHRASES = [
    "hello",
    "hi",
    "hey",
    "namaste",
    "namaskar",
    "johar",
    "hello jtdc",
    "hi jtdc",
]


BOOKING_PHRASES = [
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
    "payment methods",
    "booking kaise kare",
    "booking kaise karu",
    "booking kaise karna hai",
    "hotel book kaise kare",
    "hotel kaise book kare",
    "hotel book karna hai",
    "room book kaise kare",
    "room kaise book kare",
    "room book karna hai",
    "booking process batao",
    "booking ka process",
    "payment kaise hoga",
    "payment kaise kare",
    "kamra book karna hai",
    "kamra kaise book kare",
    "kamra book kaise hoga",
]


CANCELLATION_PHRASES = [
    "cancel",
    "cancellation",
    "cancellation policy",
    "cancellation charges",
    "refund",
    "refund policy",
    "modify booking",
    "booking modification",
    "room cancellation",
    "booking cancel kaise kare",
    "booking cancel karna hai",
    "hotel booking cancel",
    "room cancel kaise kare",
    "room cancel karna hai",
    "cancellation charge kya hai",
    "cancellation charges kya hai",
    "refund kaise milega",
    "refund kab milega",
    "refund kitne din me",
    "refund kitne din mein",
    "refund kab tak",
    "paisa refund",
    "paise refund",
    "booking change karna hai",
    "booking modify karna hai",
    "kamra cancel karna hai",
    "paise kab wapas milenge",
    "paisa kab wapas milega",
]


CONTACT_PHRASES = [
    "contact",
    "phone",
    "email",
    "support",
    "helpdesk",
    "call jtdc",
    "jtdc number",
    "contact number",
    "support number",
    "jtdc ka number",
    "jtdc number batao",
    "jtdc ka number batao",
    "contact kaise kare",
    "jtdc se contact kaise kare",
    "support email batao",
    "email batao",
    "helpdesk number batao",
    "phone number batao",
    "jtdc ko call",
    "jtdc se baat",
    "jtdc office contact",
]


GENERAL_HOTEL_PHRASES = [
    "show jtdc hotels",
    "show hotels",
    "list hotels",
    "list jtdc hotels",
    "all hotels",
    "all jtdc hotels",
    "jtdc hotels",
    "jtdc hotels dikhao",
    "saare hotel dikhao",
    "sab hotel dikhao",
    "saare jtdc hotel",
    "sab jtdc hotel",
    "jtdc ke hotels",
    "hotel list batao",
    "hotel list dikhao",
]


COMPARE_PHRASES = [
    "compare",
    "comparison",
    "versus",
    " vs ",
    "difference between",
    "compare hotels",
    "compare hotel",
    "hotels compare",
    "hotel compare",
    "compare karo",
    "compare kare",
    "compare karna",
    "tulna karo",
    "comparison batao",
    "antar batao",
    "difference batao",
    "kaun sa sasta",
    "kaunsa sasta",
    "which is cheaper",
]


PRICE_PHRASES = [
    "price",
    "prices",
    "rate",
    "rates",
    "cost",
    "tariff",
    "kitna",
    "kitne ka",
    "kitne ki",
    "price kya hai",
    "rate kya hai",
    "price batao",
    "rate batao",
    "kitna price",
    "kitna rate",
    "room price",
    "room rate",
]


ROOM_COUNT_PHRASES = [
    "how many rooms",
    "number of rooms",
    "rooms",
    "room count",
    "kitne rooms",
    "kitna room",
    "kitne room",
    "rooms kitne",
    "room kitne",
    "kitne kamre",
    "kamre kitne",
]


HOTEL_CONTACT_PHRASES = [
    "hotel phone",
    "hotel contact",
    "hotel number",
    "phone number",
    "contact number",
    "number batao",
    "hotel ka number",
    "hotel ka phone",
    "contact batao",
]


FACILITY_PHRASES = [
    "facility",
    "facilities",
    "amenities",
    "parking",
    "wash room",
    "washroom",
    "kya facility",
    "kya facilities",
    "parking hai",
    "facilities kya hai",
]


LIVE_AVAILABILITY_PHRASES = [
    "available today",
    "availability",
    "room available",
    "rooms available",
    "available tonight",
    "room tonight",
    "vacancy",
    "vacant room",
    "aaj room available",
    "aaj room milega",
    "room khali hai",
    "kamra khali hai",
    "aaj kamra milega",
]


DATE_SPECIFIC_PRICE_PHRASES = [
    "today price",
    "today rate",
    "exact price",
    "price today",
    "rate today",
    "price tonight",
    "rate tonight",
    "aaj ka price",
    "aaj ka rate",
    "kal ka price",
    "kal ka rate",
    "exact rate",
]


LIVE_REFUND_PHRASES = [
    "refund status",
    "where is my refund",
    "refund received",
    "refund pending",
    "mera refund kaha hai",
    "mera refund kahan hai",
    "refund aaya",
    "refund pending hai",
]


WEATHER_PHRASES = [
    "weather",
    "temperature",
    "rain today",
    "forecast",
    "mausam",
    "aaj mausam",
    "barish",
    "temperature kya hai",
]


ROUTE_PHRASES = [
    "distance",
    "route",
    "how far",
    "directions",
    "travel time",
    "kitna dur",
    "kitni dur",
    "kitni door",
    "kitna door",
    "rasta batao",
    "kaise pahuche",
    "kaise pahunche",
]


def contains_any(text, phrases):
    """
    Return True if any configured phrase occurs
    in the normalized visitor message.
    """

    return any(
        phrase in text
        for phrase in phrases
    )


def is_compare_request(text):
    """
    Return True when the visitor is asking for
    a hotel comparison.
    """

    return contains_any(
        text,
        COMPARE_PHRASES
    )


def detect_hotel_question_type(text):
    """
    Detect which verified hotel fields the visitor requested.

    Multiple fields can be requested together.

    Example:
    Birsa Vihar me kitne rooms hai aur price kya hai?

    Result:
    {
        "price": True,
        "rooms": True,
        "contact": False,
        "facilities": False
    }
    """

    return {
        "price": contains_any(
            text,
            PRICE_PHRASES
        ),
        "rooms": contains_any(
            text,
            ROOM_COUNT_PHRASES
        ),
        "contact": contains_any(
            text,
            HOTEL_CONTACT_PHRASES
        ),
        "facilities": contains_any(
            text,
            FACILITY_PHRASES
        ),
    }


def detect_language_style(text):
    """
    Lightweight English/Hinglish style detection.

    This function changes response wording only.
    It does not create or translate tourism facts.
    """

    hinglish_markers = [
        "kaise",
        "batao",
        "kitna",
        "kitne",
        "kya",
        "hai",
        "karna",
        "karo",
        "kare",
        "milega",
        "mein",
        "me ",
        "kab",
        "tak",
        "paise",
        "paisa",
        "kaun",
        "kaunsa",
        "sasta",
        "tulna",
        "antar",
    ]

    if contains_any(
        text,
        hinglish_markers
    ):
        return "hinglish"

    return "english"
