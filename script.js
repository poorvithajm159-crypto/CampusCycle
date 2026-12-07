
// ======================================
// CAMPUSCYCLE - JAVASCRIPT
// ======================================

// 1. SAMPLE ITEMS

const defaultItems = [
    {
        id: 1,
        name: "Engineering Mathematics",
        category: "Books",
        condition: "Good",
        description: "Useful textbook for engineering students.",
        owner: "Ananya",
        icon: "📚",
        status: "Available"
    },
    {
        id: 2,
        name: "Scientific Calculator",
        category: "Electronics",
        condition: "Like New",
        description: "Scientific calculator in working condition.",
        owner: "Rahul",
        icon: "🧮",
        status: "Available"
    },
    {
        id: 3,
        name: "Study Notebook Set",
        category: "Stationery",
        condition: "Good",
        description: "Unused pages remaining in these notebooks.",
        owner: "Meera",
        icon: "📓",
        status: "Available"
    },
    {
        id: 4,
        name: "Drawing Instruments",
        category: "Other",
        condition: "Good",
        description: "Engineering drawing instrument box.",
        owner: "Kiran",
        icon: "📐",
        status: "Available"
    },
    {
        id: 5,
        name: "Programming Book",
        category: "Books",
        condition: "Used",
        description: "A useful reference book for beginners.",
        owner: "Sneha",
        icon: "💻",
        status: "Available"
    },
    {
        id: 6,
        name: "Desk Organiser",
        category: "Stationery",
        condition: "Like New",
        description: "Organiser for study table accessories.",
        owner: "Arjun",
        icon: "✏️",
        status: "Available"
    }
];

// 2. LOAD DATA FROM LOCAL STORAGE

let items = JSON.parse(localStorage.getItem("campusItems"));

if (!Array.isArray(items)) {
    items = defaultItems;
    saveItems();
}

let reports = JSON.parse(localStorage.getItem("campusReports"));

if (!Array.isArray(reports)) {
    reports = [];
    saveReports();
}

let selectedCategory = "All";


// 3. SAVE ITEMS

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}


// 4. SAVE REPORTS

function saveReports() {
    localStorage.setItem("campusReports", JSON.stringify(reports));
}


// 5. GET CATEGORY ICON

function getIcon(category) {
    const icons = {
        Books: "📚",
        Electronics: "🧮",
        Stationery: "✏️",
        Other: "📦"
    };

    return icons[category] || "📦";
}


// 6. DISPLAY ITEMS

function displayItems() {

    const grid = document.getElementById("itemGrid");
    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const empty = document.getElementById("emptyMessage");

    const filteredItems = items.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search) ||
            item.description.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    grid.innerHTML = "";

    filteredItems.forEach(item => {

        const card = document.createElement("article");
        card.className = "item-card";

        const visual = document.createElement("div");
        visual.className = "item-visual";
        visual.textContent = getIcon(item.category);

        const info = document.createElement("div");
        info.className = "item-info";

        const top = document.createElement("div");
        top.className = "item-top";

        const category = document.createElement("span");
        category.className = "item-category";
        category.textContent = item.category;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = item.status;

        top.append(category, status);

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description;

        const condition = document.createElement("p");
        condition.textContent = "Condition: " + item.condition;

        const owner = document.createElement("p");
        owner.className = "item-owner";
        owner.textContent = "Shared by: " + item.owner;

        info.append(top, heading, description, condition, owner);

        const interest = document.createElement("button");
        interest.className = "interest-btn";

        interest.textContent =
            item.status === "Available"
                ? "I'm interested →"
                : "Currently unavailable";

        interest.disabled = item.status !== "Available";

        interest.addEventListener("click", () => {
            showToast("Interest recorded for this demonstration!");
        });

        info.appendChild(interest);

        card.append(visual, info);
        grid.appendChild(card);

    });

    empty.hidden = filteredItems.length !== 0;

    document.getElementById("itemCount").textContent = items.length;
}


// 7. SEARCH FUNCTION

document.getElementById("searchInput")
    .addEventListener("input", displayItems);


// 8. CATEGORY FILTER

function selectCategory(category) {

    selectedCategory = category;

    document.getElementById("categoryFilter").value = category;

    document.querySelectorAll(".category-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    displayItems();
}

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {
        selectCategory(button.dataset.category);
    });

});

document.getElementById("categoryFilter")
    .addEventListener("change", function() {
        selectCategory(this.value);
    });


// 9. ADD NEW ITEM

document.getElementById("itemForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("itemName").value.trim();
        const category = document.getElementById("itemCategory").value;
        const condition = document.getElementById("itemCondition").value;
        const description = document.getElementById("itemDescription").value.trim();
        const owner = document.getElementById("itemOwner").value.trim();

        if (!name || !category || !condition || !description || !owner) {
            showToast("Please complete all required fields.");
            return;
        }

        const newItem = {
            id: Date.now(),
            name: name,
            category: category,
            condition: condition,
            description: description,
            owner: owner,
            icon: getIcon(category),
            status: "Available"
        };

        items.unshift(newItem);

        saveItems();

        this.reset();

        selectedCategory = "All";
        document.getElementById("searchInput").value = "";

        selectCategory("All");

        showToast("Your item has been listed successfully!");

        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });

    });


// 10. SUBMIT LOST AND FOUND REPORT

document.getElementById("lostForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const type = document.getElementById("reportType").value;
        const name = document.getElementById("reportItem").value.trim();
        const location = document.getElementById("reportLocation").value.trim();
        const description = document.getElementById("reportDescription").value.trim();
        const contact = document.getElementById("reportContact").value.trim();

        if (!type || !name || !location || !contact) {
            showToast("Please complete all required fields.");
            return;
        }

        const newReport = {
            id: Date.now(),
            type: type,
            name: name,
            location: location,
            description: description,
            contact: contact
        };

        reports.unshift(newReport);

        saveReports();

        this.reset();

        displayReports();

        showToast("Your report has been submitted!");

    });


// 11. DISPLAY LOST AND FOUND REPORTS

function displayReports() {

    const list = document.getElementById("reportsList");

    list.innerHTML = "";

    reports.forEach(report => {

        const card = document.createElement("div");
        card.className = "report-card";

        const type = document.createElement("span");
        type.className = "report-type";
        type.textContent = report.type + " ITEM";

        const heading = document.createElement("h4");
        heading.textContent = report.name;

        const location = document.createElement("p");
        location.textContent = "Location: " + report.location;

        const description = document.createElement("p");
        description.textContent = report.description || "No additional details.";

        const contact = document.createElement("p");
        contact.textContent = "Reported by: " + report.contact;

        card.append(type, heading, location, description, contact);

        list.appendChild(card);

    });

}


// 12. NOTIFICATION MESSAGE

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}


// 13. INITIALIZE WEBSITE

displayItems();
displayReports();
