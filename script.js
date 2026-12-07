
/* LOGIN FUNCTION */

const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {

        loginMessage.textContent = "Please enter email and password.";

    } else {

        loginMessage.textContent = "";

        loginPage.classList.add("hidden");
        appPage.classList.remove("hidden");

    }

});


/* CLUB INFORMATION */

const clubs = [
    {
        name: "Coding Club",
        description: "Learn programming and build projects."
    },
    {
        name: "Cultural Club",
        description: "Explore dance, music and culture."
    },
    {
        name: "Sports Club",
        description: "Participate in sports activities."
    },
    {
        name: "Photography Club",
        description: "Explore photography and creativity."
    },
    {
        name: "E-Cell",
        description: "Learn entrepreneurship and business."
    },
    {
        name: "Art Club",
        description: "Express your creativity through art."
    }
];


/* DISPLAY CLUBS */

const container = document.getElementById("clubContainer");

function displayClubs(list) {

    container.innerHTML = "";

    list.forEach(function(club) {

        const card = document.createElement("div");

        card.className = "club-card";

        card.innerHTML = `
            <h3>${club.name}</h3>
            <p>${club.description}</p>
            <button onclick="joinClub('${club.name}')">
                Join Club
            </button>
        `;

        container.appendChild(card);

    });

}


/* JOIN CLUB */

function joinClub(name) {

    alert("You selected " + name + "!");

}


/* SEARCH CLUBS */

const search = document.getElementById("search");

search.addEventListener("input", function() {

    const value = search.value.toLowerCase();

    const filteredClubs = clubs.filter(function(club) {

        return club.name.toLowerCase().includes(value);

    });

    displayClubs(filteredClubs);

});


/* PROFILE */

function showProfile() {

    alert("Welcome to your Clubnex Profile!");

}


/* ROTATION */





/* LOGOUT */

function logout() {

    appPage.classList.add("hidden");
    loginPage.classList.remove("hidden");

    loginForm.reset();

    loginMessage.textContent = "";

    phone.classList.remove("landscape");

    orientationText.textContent = "Portrait Mode";

    search.value = "";

    displayClubs(clubs);

}


/* INITIAL DISPLAY */

displayClubs(clubs);
