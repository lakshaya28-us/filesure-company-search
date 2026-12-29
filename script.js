
// ==========================================
// 1. INITIALIZE VARIABLES
// ==========================================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const clearButton = document.getElementById("clearButton");

const resultsContainer = document.getElementById("resultsContainer");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const downloadButton = document.getElementById("downloadButton");

let companies = [];
let fuse;
let visibleCompanies = [];


// ==========================================
// 2. LOAD CSV DATASET
// ==========================================

function loadCompanies() {

    Papa.parse("companies.csv", {

        download: true,

        header: true,

        skipEmptyLines: true,

        complete: function(results) {

            companies = results.data.filter(company =>
                company.company_number &&
                company.name
            );

            console.log("Companies loaded:", companies.length);

            // Initialize fuzzy search
            initializeSearch();

            // Populate filter dropdowns
            populateFilters();

            // Display initial results
            displayResults();

        },

        error: function(error) {

            resultCount.textContent = "Unable to load companies.";

            resultsContainer.innerHTML = `
                <p class="empty-message">
                    Error loading company data.
                    Please check whether companies.csv
                    is in the correct project folder.
                </p>
            `;

            console.error("CSV loading error:", error);

        }

    });

}


// ==========================================
// 3. INITIALIZE FUZZY SEARCH
// ==========================================

function initializeSearch() {

    fuse = new Fuse(companies, {

        keys: [
            {
                name: "name",
                weight: 0.5
            },
            {
                name: "old_name",
                weight: 0.3
            },
            {
                name: "company_number",
                weight: 0.2
            }
        ],

        threshold: 0.38,

        ignoreLocation: true,

        minMatchCharLength: 2,

        includeScore: true

    });

}


// ==========================================
// 4. POPULATE STATE AND STATUS FILTERS
// ==========================================

function populateFilters() {

    const states = [...new Set(
        companies.map(company => company.state)
    )].sort();

    const statuses = [...new Set(
        companies.map(company => company.status)
    )].sort();

    // Add states
    states.forEach(state => {

        const option = document.createElement("option");

        option.value = state;
        option.textContent = state;

        stateFilter.appendChild(option);

    });

    // Add statuses
    statuses.forEach(status => {

        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusFilter.appendChild(option);

    });

}


// ==========================================
// 5. SEARCH COMPANIES
// ==========================================

function searchCompanies() {

    const query = searchInput.value.trim();

    let results;

    if (query.length >= 2) {

        results = fuse.search(query).map(result => ({
            ...result.item,
            searchScore: result.score
        }));

    } else {

        results = companies.map(company => ({
            ...company,
            searchScore: 0
        }));

    }

    // Filter by selected state
    const selectedState = stateFilter.value;

    if (selectedState) {

        results = results.filter(company =>
            company.state === selectedState
        );

    }

    // Filter by selected status
    const selectedStatus = statusFilter.value;

    if (selectedStatus) {

        results = results.filter(company =>
            company.status === selectedStatus
        );

    }

    // Sort results by search relevance
    results.sort((a, b) =>
        a.searchScore - b.searchScore
    );

    visibleCompanies = results;

    displayResults();

}


// ==========================================
// 6. DISPLAY COMPANY RESULTS
// ==========================================

function displayResults() {

    resultsContainer.innerHTML = "";

    resultCount.textContent =
        `${visibleCompanies.length} companies found`;

    if (visibleCompanies.length === 0) {

        emptyMessage.hidden = false;

        return;

    }

    emptyMessage.hidden = true;

    visibleCompanies.forEach(company => {

        const card = document.createElement("div");

        card.className = "company-card";

        // Determine status badge style
        let statusClass = "status-other";

        if (company.status === "Active") {

            statusClass = "status-active";

        } else if (
            company.status === "Strike Off" ||
            company.status === "Under Liquidation"
        ) {

            statusClass = "status-inactive";

        }

        // Format paid-up capital
        const capital = Number(company.paid_up_capital_inr);

        const formattedCapital = Number.isFinite(capital)
            ? capital.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            })
            : "Not available";

        // Display company information
        card.innerHTML = `

            <h3>${escapeHTML(company.name)}</h3>

            <p class="company-number">
                Company Number:
                ${escapeHTML(company.company_number)}
            </p>

            <div class="company-details">

                <p>
                    <strong>Former Name:</strong>
                    ${company.old_name
                        ? escapeHTML(company.old_name)
                        : "Not available"}
                </p>

                <p>
                    <strong>State:</strong>
                    ${escapeHTML(company.state)}
                </p>

                <p>
                    <strong>Incorporated:</strong>
                    ${escapeHTML(company.incorporated)}
                </p>

                <p>
                    <strong>Status:</strong>
                    <span class="status-badge ${statusClass}">
                        ${escapeHTML(company.status)}
                    </span>
                </p>

                <p>
                    <strong>Paid-up Capital:</strong>
                    ${formattedCapital}
                </p>

            </div>

        `;

        resultsContainer.appendChild(card);

    });

}


// ==========================================
// 7. PROTECT DISPLAYED TEXT
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]
    );

}


// ==========================================
// 8. SEARCH BUTTON EVENT
// ==========================================

searchButton.addEventListener("click", searchCompanies);


// ==========================================
// 9. LIVE SEARCH
// ==========================================

searchInput.addEventListener("input", searchCompanies);


// ==========================================
// 10. STATE FILTER EVENT
// ==========================================

stateFilter.addEventListener("change", searchCompanies);


// ==========================================
// 11. STATUS FILTER EVENT
// ==========================================

statusFilter.addEventListener("change", searchCompanies);


// ==========================================
// 12. CLEAR SEARCH AND FILTERS
// ==========================================

clearButton.addEventListener("click", function() {

    searchInput.value = "";

    stateFilter.value = "";

    statusFilter.value = "";

    searchCompanies();

});


// ==========================================
// 13. DOWNLOAD COMPANY CSV
// ==========================================

downloadButton.addEventListener("click", function() {

    if (companies.length === 0) {

        alert("Company data is not available yet.");

        return;

    }

    const csvData = Papa.unparse(companies, {
        columns: [
            "company_number",
            "name",
            "old_name",
            "state",
            "incorporated",
            "status",
            "paid_up_capital_inr"
        ]
    });

    const blob = new Blob(
        ["\uFEFF" + csvData],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "companies.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

});


// ==========================================
// 14. START APPLICATION
// ==========================================

loadCompanies();
