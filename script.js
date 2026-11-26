
// =====================================
// ASTROMATCH - ZODIAC & CAREER PREDICTOR
// =====================================

// Show form

function showForm() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("formSection").classList.remove("hidden");
}

// Back to home

function goHome() {
    document.getElementById("formSection").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");
}

// Zodiac information

const zodiacSigns = [
    {
        name: "Capricorn",
        start: "12-22",
        end: "01-19",
        symbol: "♑",
        personality: "Disciplined, responsible and ambitious.",
        career: "Business Management, Finance, Engineering",
        element: "Earth"
    },
    {
        name: "Aquarius",
        start: "01-20",
        end: "02-18",
        symbol: "♒",
        personality: "Independent, innovative and creative.",
        career: "Technology, Science, Research",
        element: "Air"
    },
    {
        name: "Pisces",
        start: "02-19",
        end: "03-20",
        symbol: "♓",
        personality: "Imaginative, artistic and compassionate.",
        career: "Arts, Music, Psychology, Design",
        element: "Water"
    },
    {
        name: "Aries",
        start: "03-21",
        end: "04-19",
        symbol: "♈",
        personality: "Confident, energetic and adventurous.",
        career: "Entrepreneurship, Sports, Leadership",
        element: "Fire"
    },
    {
        name: "Taurus",
        start: "04-20",
        end: "05-20",
        symbol: "♉",
        personality: "Patient, practical and determined.",
        career: "Finance, Architecture, Business",
        element: "Earth"
    },
    {
        name: "Gemini",
        start: "05-21",
        end: "06-20",
        symbol: "♊",
        personality: "Curious, communicative and adaptable.",
        career: "Media, Marketing, Teaching, IT",
        element: "Air"
    },
    {
        name: "Cancer",
        start: "06-21",
        end: "07-22",
        symbol: "♋",
        personality: "Caring, intuitive and supportive.",
        career: "Healthcare, Education, Psychology",
        element: "Water"
    },
    {
        name: "Leo",
        start: "07-23",
        end: "08-22",
        symbol: "♌",
        personality: "Confident, creative and enthusiastic.",
        career: "Acting, Management, Media, Design",
        element: "Fire"
    },
    {
        name: "Virgo",
        start: "08-23",
        end: "09-22",
        symbol: "♍",
        personality: "Analytical, organised and detail-oriented.",
        career: "Data Science, Research, Accounting",
        element: "Earth"
    },
    {
        name: "Libra",
        start: "09-23",
        end: "10-22",
        symbol: "♎",
        personality: "Balanced, diplomatic and artistic.",
        career: "Law, Fashion, Design, Public Relations",
        element: "Air"
    },
    {
        name: "Scorpio",
        start: "10-23",
        end: "11-21",
        symbol: "♏",
        personality: "Determined, focused and passionate.",
        career: "Investigation, Research, Psychology",
        element: "Water"
    },
    {
        name: "Sagittarius",
        start: "11-22",
        end: "12-21",
        symbol: "♐",
        personality: "Optimistic, curious and adventurous.",
        career: "Travel, Education, Journalism",
        element: "Fire"
    }
];

// Find zodiac sign

function getZodiac(dateValue) {

    const [year, month, day] = dateValue.split("-").map(Number);

    const date = month * 100 + day;

    for (let sign of zodiacSigns) {

        const start = Number(sign.start.replace("-", ""));
        const end = Number(sign.end.replace("-", ""));

        if (start > end) {

            if (date >= start || date <= end) {
                return sign;
            }

        } else {

            if (date >= start && date <= end) {
                return sign;
            }
        }
    }

    return null;
}

// Compatibility calculator

function calculateCompatibility(sign1, sign2) {

    if (sign1.element === sign2.element) {
        return 90;
    }

    const pairs = [
        ["Fire", "Air"],
        ["Earth", "Water"]
    ];

    for (let pair of pairs) {

        if (
            pair.includes(sign1.element) &&
            pair.includes(sign2.element)
        ) {
            return 85;
        }
    }

    return 70;
}

// Validate birth date

function validDate(dateValue) {

    if (!dateValue) return false;

    const date = new Date(dateValue + "T00:00:00");

    const today = new Date();

    if (isNaN(date.getTime())) return false;

    if (date > today) return false;

    return true;
}

// Main prediction function

function predict() {

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;

    const friendName = document.getElementById("friendName").value.trim();
    const friendDob = document.getElementById("friendDob").value;

    const error = document.getElementById("error");

    error.innerText = "";

    // User validation

    if (name === "" || dob === "") {
        error.innerText = "Please enter your name and date of birth.";
        return;
    }

    if (!validDate(dob)) {
        error.innerText = "Please enter a valid date of birth.";
        return;
    }

    // Friend validation

    if ((friendName === "") !== (friendDob === "")) {
        error.innerText = "Enter both friend name and date of birth, or leave both empty.";
        return;
    }

    if (friendDob && !validDate(friendDob)) {
        error.innerText = "Please enter a valid friend's date of birth.";
        return;
    }

    // Get user's zodiac

    const userSign = getZodiac(dob);

    if (!userSign) {
        error.innerText = "Unable to find zodiac sign.";
        return;
    }

    // Display results

    document.getElementById("greeting").innerText =
        "Hello " + name + "! Here is your cosmic profile.";

    document.getElementById("symbol").innerText =
        userSign.symbol;

    document.getElementById("zodiacName").innerText =
        userSign.name;

    document.getElementById("personality").innerText =
        userSign.personality;

    document.getElementById("career").innerText =
        userSign.career;

    // Friend compatibility

    const compatibilityBox =
        document.getElementById("compatibilityBox");

    if (friendName && friendDob) {

        const friendSign = getZodiac(friendDob);

        const score = calculateCompatibility(
            userSign,
            friendSign
        );

        compatibilityBox.classList.remove("hidden");

        document.getElementById("percentage").innerText =
            score + "%";

        document.getElementById("compatibilityText").innerText =
            name + " (" + userSign.name + ") and " +
            friendName + " (" + friendSign.name +
            ") have a fun cosmic compatibility score!";

    } else {

        compatibilityBox.classList.add("hidden");
    }

    // Change screen

    document.getElementById("formSection").classList.add("hidden");

    document.getElementById("resultSection").classList.remove("hidden");
}

// Restart game

function restartGame() {

    document.getElementById("name").value = "";
    document.getElementById("dob").value = "";
    document.getElementById("friendName").value = "";
    document.getElementById("friendDob").value = "";

    document.getElementById("resultSection").classList.add("hidden");

    document.getElementById("formSection").classList.remove("hidden");

    document.getElementById("compatibilityBox").classList.add("hidden");

    document.getElementById("error").innerText = "";
}
