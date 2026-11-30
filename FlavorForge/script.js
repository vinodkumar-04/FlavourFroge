
const ingredients = [
    "Eggs", "Potatoes", "Onions", "Tomatoes",
    "Rice", "Milk", "Paneer", "Bread",
    "Cheese", "Carrots", "Capsicum", "Spinach",
    "Chicken", "Butter", "Flour", "Lemon",
    "Garlic", "Green Chilli", "Curd", "Corn"
];

const recipes = [
    {
        id: 1,
        name: "Egg Toast",
        ingredients: ["egg", "bread", "onion"],
        time: 10,
        difficulty: "Easy",
        veg: false,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
        quantities: ["2 eggs", "2 bread slices", "1 onion"],
        steps: [
            "Beat eggs in a bowl with chopped onions.",
            "Heat a pan and lightly toast the bread.",
            "Dip bread in the egg mixture.",
            "Cook both sides until golden and serve."
        ],
        substitutes: ["Use milk-soaked bread if eggs are unavailable."]
    },
    {
        id: 2,
        name: "Aloo Egg Bhurji",
        ingredients: ["egg", "potato", "onion", "tomato"],
        time: 20,
        difficulty: "Easy",
        veg: false,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
        quantities: ["2 eggs", "2 potatoes", "1 onion", "1 tomato"],
        steps: [
            "Boil and chop the potatoes.",
            "Heat oil and cook chopped onions.",
            "Add tomatoes and spices.",
            "Add potatoes and beaten eggs.",
            "Cook until everything is well combined."
        ],
        substitutes: ["Use paneer instead of eggs for a vegetarian version."]
    },
    {
        id: 3,
        name: "Paneer Masala",
        ingredients: ["paneer", "onion", "tomato", "milk"],
        time: 25,
        difficulty: "Medium",
        veg: true,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
        quantities: ["200 g paneer", "1 onion", "2 tomatoes", "1/2 cup milk"],
        steps: [
            "Chop onions and tomatoes.",
            "Cook onions in a pan.",
            "Add tomatoes and spices.",
            "Add paneer cubes.",
            "Add milk and simmer for a few minutes."
        ],
        substitutes: ["Use curd instead of milk."]
    },
    {
        id: 4,
        name: "Tomato Rice",
        ingredients: ["rice", "tomato", "onion"],
        time: 15,
        difficulty: "Easy",
        veg: true,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
        quantities: ["1 cup rice", "2 tomatoes", "1 onion"],
        steps: [
            "Cook rice and keep it aside.",
            "Heat oil and saute onions.",
            "Add chopped tomatoes and spices.",
            "Mix in the cooked rice.",
            "Garnish and serve hot."
        ],
        substitutes: ["Use lemon juice for a tangy flavor."]
    },
    {
        id: 5,
        name: "Spanish Omelette",
        ingredients: ["egg", "potato", "onion", "butter"],
        time: 20,
        difficulty: "Medium",
        veg: false,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
        quantities: ["3 eggs", "2 potatoes", "1 onion", "1 tbsp butter"],
        steps: [
            "Slice potatoes and onions.",
            "Cook them until soft.",
            "Beat eggs in a bowl.",
            "Mix vegetables with eggs.",
            "Cook gently on both sides."
        ],
        substitutes: ["Use cooking oil instead of butter."]
    },
    {
        id: 6,
        name: "Vegetable Sandwich",
        ingredients: ["bread", "tomato", "onion", "cheese"],
        time: 10,
        difficulty: "Easy",
        veg: true,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
        quantities: ["4 bread slices", "1 tomato", "1 onion", "2 cheese slices"],
        steps: [
            "Slice tomatoes and onions.",
            "Place vegetables and cheese on bread.",
            "Add seasoning.",
            "Toast until crispy."
        ],
        substitutes: ["Use paneer instead of cheese."]
    },
    {
        id: 7,
        name: "Aloo Fry",
        ingredients: ["potato", "onion", "green chilli"],
        time: 18,
        difficulty: "Easy",
        veg: true,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
        quantities: ["3 potatoes", "1 onion", "2 green chillies"],
        steps: [
            "Peel and chop potatoes.",
            "Heat oil and fry onions.",
            "Add green chillies.",
            "Add potatoes and seasoning.",
            "Cook until tender and golden."
        ],
        substitutes: ["Use capsicum for additional flavor."]
    },
    {
        id: 8,
        name: "Creamy Spinach",
        ingredients: ["spinach", "milk", "onion", "butter"],
        time: 15,
        difficulty: "Easy",
        veg: true,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
        quantities: ["2 cups spinach", "1/2 cup milk", "1 onion", "1 tbsp butter"],
        steps: [
            "Wash and chop spinach.",
            "Cook onions in butter.",
            "Add spinach and cook.",
            "Pour in milk and simmer.",
            "Season and serve."
        ],
        substitutes: ["Use cooking oil instead of butter."]
    },
    {
        id: 9,
        name: "Chicken Rice",
        ingredients: ["rice", "chicken", "onion", "tomato"],
        time: 30,
        difficulty: "Medium",
        veg: false,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
        quantities: ["1 cup rice", "200 g chicken", "1 onion", "1 tomato"],
        steps: [
            "Wash and prepare the rice.",
            "Cook onion and tomato with spices.",
            "Add chicken and cook thoroughly.",
            "Add rice and water.",
            "Cook until rice is done and chicken is fully cooked."
        ],
        substitutes: ["Use paneer instead of chicken."]
    },
    {
        id: 10,
        name: "Paneer Sandwich",
        ingredients: ["paneer", "bread", "onion", "tomato"],
        time: 15,
        difficulty: "Easy",
        veg: true,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
        quantities: ["100 g paneer", "4 bread slices", "1 onion", "1 tomato"],
        steps: [
            "Mash paneer with seasoning.",
            "Chop onions and tomatoes.",
            "Spread the paneer mixture on bread.",
            "Add vegetables.",
            "Toast and serve."
        ],
        substitutes: ["Use cheese instead of paneer."]
    }
];

const synonyms = {
    eggs: "egg",
    tomatoes: "tomato",
    potatoes: "potato",
    onions: "onion",
    chillies: "green chilli",
    "green chilies": "green chilli",
    "bell pepper": "capsicum"
};

const selected = new Set();
let currentFilter = "all";
let currentRecipe = null;
let servings = 2;

let favorites = JSON.parse(
    localStorage.getItem("flavorFavorites") || "[]"
);

function normalize(value) {
    let item = value.trim().toLowerCase();
    return synonyms[item] || item;
}

// Display ingredient buttons
const ingredientTags = document.getElementById("ingredientTags");

ingredients.forEach(item => {
    const button = document.createElement("button");
    button.className = "ingredient-tag";
    button.textContent = "+ " + item;

    button.addEventListener("click", () => {
        const name = normalize(item);

        if (selected.has(name)) {
            selected.delete(name);
        } else {
            selected.add(name);
        }

        updateIngredients();
    });

    ingredientTags.appendChild(button);
});

// Update selected ingredients
function updateIngredients() {
    document.getElementById("selectedCount").textContent =
        selected.size + " selected";

    document.querySelectorAll(".ingredient-tag").forEach(button => {
        const name = normalize(button.textContent.slice(2));

        button.classList.toggle("selected", selected.has(name));
        button.textContent =
            (selected.has(name) ? "✓ " : "+ ") +
            button.textContent.slice(2);
    });

    const list = document.getElementById("selectedList");

    if (selected.size === 0) {
        list.textContent = "Select ingredients to get started.";
    } else {
        list.innerHTML = [...selected]
            .map(item => `<span class="selected-item">${escapeHTML(item)} ×</span>`)
            .join("");
    }
}

// Prevent HTML injection from custom ingredient text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Add custom ingredient
document.getElementById("addIngredient").addEventListener("click", () => {
    const input = document.getElementById("customIngredient");
    const value = normalize(input.value);

    if (!value) return;

    selected.add(value);
    input.value = "";
    updateIngredients();
});

document.getElementById("customIngredient")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            document.getElementById("addIngredient").click();
        }
    });

// Recipe matching algorithm
function getMatches() {
    return recipes.map(recipe => {
        const owned = recipe.ingredients.filter(item =>
            selected.has(normalize(item))
        );

        const missing = recipe.ingredients.filter(item =>
            !selected.has(normalize(item))
        );

        const percentage = Math.round(
            (owned.length / recipe.ingredients.length) * 100
        );

        return {
            ...recipe,
            owned,
            missing,
            percentage
        };
    }).sort((a, b) => b.percentage - a.percentage);
}

// Search recipes
document.getElementById("findRecipes")
    .addEventListener("click", () => {
        if (selected.size === 0) {
            alert("Please select at least one ingredient!");
            return;
        }

        renderRecipes();
        document.getElementById("recipes").scrollIntoView({
            behavior: "smooth"
        });
    });

// Render recipe cards
function renderRecipes() {
    let results = getMatches();

    if (currentFilter === "quick") {
        results = results.filter(recipe => recipe.time <= 20);
    }

    if (currentFilter === "veg") {
        results = results.filter(recipe => recipe.veg);
    }

    const container = document.getElementById("recipeResults");

    container.innerHTML = results.map(recipe => `
        <div class="recipe-card">
            <img src="${recipe.image}" alt="${escapeHTML(recipe.name)}"
                 onerror="this.src='https://images.unsplash.com/photo-1547592180-85f173990554?w=700'">

            <div class="recipe-info">
                <span class="match">${recipe.percentage}% MATCH</span>
                <h3>${escapeHTML(recipe.name)}</h3>

                <p>
                    ${recipe.missing.length
                        ? "Missing: " + recipe.missing.map(escapeHTML).join(", ")
                        : "You have all required ingredients!"}
                </p>

                <div class="recipe-meta">
                    <span>◷ ${recipe.time} min</span>
                    <span>${recipe.difficulty}</span>
                </div>

                <div class="recipe-actions">
                    <button data-action="view" data-id="${recipe.id}">
                        View Recipe
                    </button>
                    <button data-action="save" data-id="${recipe.id}">
                        ${favorites.includes(recipe.id) ? "♥ Saved" : "♡ Save"}
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Filters
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active")
            .classList.remove("active");

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        if (selected.size > 0) renderRecipes();
    });
});

// Recipe and favorite button actions
document.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "view") {
        openRecipe(id);
    }

    if (button.dataset.action === "save") {
        toggleFavorite(id);
    }
});

// Open recipe details
function openRecipe(id) {
    const recipe = recipes.find(item => item.id === id);
    if (!recipe) return;

    currentRecipe = recipe;
    servings = 2;
    showRecipeModal();
}

function showRecipeModal() {
    const recipe = currentRecipe;
    const multiplier = servings / 2;

    const missing = recipe.ingredients.filter(item =>
        !selected.has(normalize(item))
    );

    document.getElementById("modalBody").innerHTML = `
        <span class="eyebrow">FLAVORFORGE / RECIPE DETAILS</span>

        <h2>${escapeHTML(recipe.name)}</h2>

        <p>◷ ${recipe.time} minutes &nbsp; | &nbsp; ${recipe.difficulty}</p>

        <div class="serving-control">
            <strong>Servings:</strong>
            <button id="minusServing">−</button>
            <strong>${servings}</strong>
            <button id="plusServing">+</button>
        </div>

        <h3>Ingredients</h3>

        <ul>
            ${recipe.quantities.map(item => `
                <li>${scaleQuantity(item, multiplier)}</li>
            `).join("")}
        </ul>

        <h3>Missing ingredients</h3>

        ${missing.length
            ? `<p>${missing.map(escapeHTML).join(", ")}</p>`
            : "<p>You already have everything!</p>"}

        <h3>Smart substitutions</h3>

        ${recipe.substitutes.map(item => `
            <div class="substitute">✦ ${escapeHTML(item)}</div>
        `).join("")}

        <h3>Cooking instructions</h3>

        <ol>
            ${recipe.steps.map(step => `
                <li>${escapeHTML(step)}</li>
            `).join("")}
        </ol>

        <button class="primary-btn" id="modalSave">
            ${favorites.includes(recipe.id) ? "♥ Remove Favorite" : "♡ Save Recipe"}
        </button>
    `;

    document.getElementById("recipeModal").classList.add("show");

    document.getElementById("minusServing").onclick = () => {
        servings = Math.max(1, servings - 1);
        showRecipeModal();
    };

    document.getElementById("plusServing").onclick = () => {
        servings = Math.min(12, servings + 1);
        showRecipeModal();
    };

    document.getElementById("modalSave").onclick = () => {
        toggleFavorite(recipe.id);
        showRecipeModal();
    };
}

// Basic quantity scaling for the displayed recipe amounts
function scaleQuantity(text, multiplier) {
    const match = text.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);

    if (!match) return escapeHTML(text);

    const amount = Number(match[1]) * multiplier;

    return `${Number(amount.toFixed(2))} ${escapeHTML(match[2])}`;
}

// Close modal
document.getElementById("closeModal").onclick = () => {
    document.getElementById("recipeModal").classList.remove("show");
};

document.getElementById("recipeModal").addEventListener("click", event => {
    if (event.target.id === "recipeModal") {
        event.currentTarget.classList.remove("show");
    }
});

// Favorite system
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "flavorFavorites",
        JSON.stringify(favorites)
    );

    renderFavorites();

    if (selected.size > 0) renderRecipes();
}

// Display favorites
function renderFavorites() {
    const container = document.getElementById("favoriteResults");

    const saved = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    if (saved.length === 0) {
        container.innerHTML =
            '<p class="muted">No favorite recipes saved yet.</p>';
        return;
    }

    container.innerHTML = saved.map(recipe => `
        <div class="recipe-card">
            <img src="${recipe.image}" alt="${escapeHTML(recipe.name)}">
            <div class="recipe-info">
                <h3>${escapeHTML(recipe.name)}</h3>
                <div class="recipe-meta">
                    <span>◷ ${recipe.time} min</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <div class="recipe-actions">
                    <button data-action="view" data-id="${recipe.id}">
                        View Recipe
                    </button>
                    <button data-action="save" data-id="${recipe.id}">
                        ♥ Remove
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Initial page setup
updateIngredients();
renderFavorites();


// ---------------- ACCOUNT / LOGIN SYSTEM ----------------
// Demo-only browser authentication. Accounts are stored in this browser.
let authMode = "login";
const authScreen = document.getElementById("authScreen");
const authForm = document.getElementById("authForm");
const authName = document.getElementById("authName");
const nameLabel = document.getElementById("nameLabel");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authMessage = document.getElementById("authMessage");

function readAccounts() {
    try { return JSON.parse(localStorage.getItem("flavorForgeAccounts") || "{}"); }
    catch { return {}; }
}

function setAuthMode(mode) {
    authMode = mode;
    const signup = mode === "signup";
    document.getElementById("loginTab").classList.toggle("active", !signup);
    document.getElementById("signupTab").classList.toggle("active", signup);
    document.getElementById("authHeading").textContent = signup ? "Create your account" : "Welcome back";
    document.getElementById("authDescription").textContent = signup
        ? "Join FlavorForge and keep your favorite recipes close."
        : "Log in to discover recipes made from what you have.";
    authName.hidden = !signup;
    nameLabel.hidden = !signup;
    authName.required = signup;
    authPassword.autocomplete = signup ? "new-password" : "current-password";
    document.getElementById("authSubmit").textContent = signup ? "Create account" : "Log in";
    authMessage.textContent = "";
    authMessage.classList.remove("success");
}

async function passwordHash(password, salt) {
    if (!window.crypto || !crypto.subtle) {
        throw new Error("Secure password storage requires HTTPS or localhost. Please open the site using a local development server.");
    }
    const data = new TextEncoder().encode(salt + ":" + password);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function showApp(email) {
    document.body.classList.remove("auth-required");
    authScreen.style.display = "none";
    document.getElementById("signedInLabel").textContent = email;
    sessionStorage.setItem("flavorForgeSession", email);
}

function showLogin() {
    document.body.classList.add("auth-required");
    authScreen.style.display = "";
    sessionStorage.removeItem("flavorForgeSession");
    setAuthMode("login");
}

document.getElementById("loginTab").addEventListener("click", () => setAuthMode("login"));
document.getElementById("signupTab").addEventListener("click", () => setAuthMode("signup"));

authForm.addEventListener("submit", async event => {
    event.preventDefault();
    authMessage.classList.remove("success");
    authMessage.textContent = "";

    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;
    const accounts = readAccounts();

    if (password.length < 8) {
        authMessage.textContent = "Password must be at least 8 characters.";
        return;
    }

    try {
        if (authMode === "signup") {
            if (accounts[email]) {
                authMessage.textContent = "An account with this email already exists. Please log in.";
                return;
            }
            const salt = crypto.randomUUID();
            accounts[email] = {
                name: authName.value.trim(),
                salt,
                passwordHash: await passwordHash(password, salt)
            };
            localStorage.setItem("flavorForgeAccounts", JSON.stringify(accounts));
            authMessage.textContent = "Account created! Signing you in…";
            authMessage.classList.add("success");
            showApp(email);
            return;
        }

        if (!accounts[email]) {
            // The requested auto-create behavior: create an account when this email is new.
            const salt = crypto.randomUUID();
            accounts[email] = {
                name: email.split("@")[0],
                salt,
                passwordHash: await passwordHash(password, salt)
            };
            localStorage.setItem("flavorForgeAccounts", JSON.stringify(accounts));
            authMessage.textContent = "No account was found, so we created one and signed you in.";
            authMessage.classList.add("success");
            showApp(email);
            return;
        }

        const account = accounts[email];
        const enteredHash = await passwordHash(password, account.salt);
        if (enteredHash !== account.passwordHash) {
            authMessage.textContent = "Incorrect password. Please try again.";
            return;
        }
        showApp(email);
    } catch (error) {
        authMessage.textContent = error.message || "Something went wrong. Please try again.";
    }
});

document.getElementById("logoutButton").addEventListener("click", showLogin);

// Restore the current browser session after refresh.
(function restoreSession() {
    const email = sessionStorage.getItem("flavorForgeSession");
    if (email && readAccounts()[email]) showApp(email);
    else showLogin();
})();
