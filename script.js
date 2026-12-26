
/* ==========================================
   UNDERWRITEPRO - INSURANCE UNDERWRITING SYSTEM
   Frontend Application Logic
   HTML + CSS + JavaScript + LocalStorage
========================================== */

const STORE_KEY = "underwritepro_data_v1";
const THEME_KEY = "underwritepro_theme_v1";
const USER_KEY = "underwritepro_user_v1";


// ==========================================
// 1. DEFAULT DATA
// ==========================================

const defaultData = {
    applications: [
        {
            id: 1,
            number: "APP-2026-001",
            name: "John Smith",
            email: "john@example.com",
            phone: "9876543210",
            age: 35,
            policy: "Life Insurance",
            coverage: 500000,
            occupation: "Office Worker",
            health: "Good",
            lifestyle: "Non-Smoker",
            score: 65,
            risk: "Medium",
            status: "Under Review",
            date: "2026-12-18",
            notes: "Regular health assessment required."
        },
        {
            id: 2,
            number: "APP-2026-002",
            name: "Sarah Johnson",
            email: "sarah@example.com",
            phone: "9876543211",
            age: 28,
            policy: "Health Insurance",
            coverage: 200000,
            occupation: "Teacher",
            health: "Excellent",
            lifestyle: "Non-Smoker",
            score: 40,
            risk: "Low",
            status: "Submitted",
            date: "2026-12-19",
            notes: ""
        },
        {
            id: 3,
            number: "APP-2026-003",
            name: "Michael Brown",
            email: "michael@example.com",
            phone: "9876543212",
            age: 52,
            policy: "Vehicle Insurance",
            coverage: 800000,
            occupation: "Business Owner",
            health: "Fair",
            lifestyle: "Smoker",
            score: 82,
            risk: "High",
            status: "Pending",
            date: "2026-12-20",
            notes: "Requires additional review."
        },
        {
            id: 4,
            number: "APP-2026-004",
            name: "Emily Davis",
            email: "emily@example.com",
            phone: "9876543213",
            age: 30,
            policy: "Life Insurance",
            coverage: 1000000,
            occupation: "Software Engineer",
            health: "Excellent",
            lifestyle: "Non-Smoker",
            score: 25,
            risk: "Low",
            status: "Approved",
            date: "2026-12-21",
            notes: "All requirements satisfied."
        },
        {
            id: 5,
            number: "APP-2026-005",
            name: "David Wilson",
            email: "david@example.com",
            phone: "9876543214",
            age: 45,
            policy: "Health Insurance",
            coverage: 350000,
            occupation: "Driver",
            health: "Poor",
            lifestyle: "Smoker",
            score: 92,
            risk: "Critical",
            status: "More Info Required",
            date: "2026-12-22",
            notes: "Medical documents required."
        }
    ],

    assessments: [],

    decisions: [
        {
            id: 1,
            applicationId: 4,
            decision: "Approve",
            reason: "All eligibility requirements satisfied.",
            date: "2026-12-21",
            maker: "Admin User"
        }
    ],

    policies: [],

    documents: [],

    guidelines: [
        {
            id: 1,
            category: "Age",
            rule: "Applicant age eligibility",
            criteria: "18 to 65 years",
            action: "Accept eligible applicants"
        },
        {
            id: 2,
            category: "Health",
            rule: "Medical health assessment",
            criteria: "Health condition evaluation",
            action: "Review medical records"
        },
        {
            id: 3,
            category: "Lifestyle",
            rule: "Smoking and lifestyle habits",
            criteria: "Smoking history",
            action: "Additional risk evaluation"
        },
        {
            id: 4,
            category: "Coverage",
            rule: "Coverage amount verification",
            criteria: "Financial eligibility",
            action: "Verify income details"
        },
        {
            id: 5,
            category: "Occupation",
            rule: "Occupational risk evaluation",
            criteria: "Job-related hazards",
            action: "Evaluate occupational exposure"
        }
    ],

    activity: [
        {
            title: "Application Approved",
            description: "Emily Davis's application was approved.",
            time: "Recent activity",
            type: "approved"
        },
        {
            title: "New Application Received",
            description: "Sarah Johnson submitted an application.",
            time: "Recent activity",
            type: "submitted"
        }
    ]
};


// ==========================================
// 2. LOAD AND SAVE DATA
// ==========================================

function loadData() {
    try {
        const saved = localStorage.getItem(STORE_KEY);

        if (!saved) return structuredClone(defaultData);

        const parsed = JSON.parse(saved);

        return {
            ...structuredClone(defaultData),
            ...parsed
        };
    } catch (error) {
        console.error("Data loading error:", error);
        return structuredClone(defaultData);
    }
}

let data = loadData();

function saveData() {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function money(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getApplication(id) {
    return data.applications.find(app => app.id === Number(id));
}

function formatDate(date) {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        { day: "2-digit", month: "short", year: "numeric" }
    );
}

function today() {
    return new Date().toISOString().split("T")[0];
}


// ==========================================
// 3. NOTIFICATIONS
// ==========================================

function notify(message, type = "success") {
    let toast = document.getElementById("toastContainer");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastContainer";

        Object.assign(toast.style, {
            position: "fixed",
            top: "95px",
            right: "25px",
            zIndex: "9999"
        });

        document.body.appendChild(toast);
    }

    const item = document.createElement("div");

    const color = type === "error" ? "#D94D5C" :
                  type === "warning" ? "#D79A20" : "#0891B2";

    Object.assign(item.style, {
        background: "var(--surface)",
        color: "var(--text)",
        borderLeft: `4px solid ${color}`,
        padding: "14px 20px",
        borderRadius: "9px",
        marginBottom: "10px",
        boxShadow: "0 5px 25px rgba(0,0,0,.12)",
        minWidth: "220px",
        fontSize: "12px"
    });

    item.textContent = message;
    toast.appendChild(item);

    setTimeout(() => item.remove(), 3000);
}


// ==========================================
// 4. ACTIVITY TRACKING
// ==========================================

function addActivity(title, description, type = "submitted") {
    data.activity.unshift({
        title,
        description,
        time: new Date().toLocaleString("en-IN"),
        type
    });

    data.activity = data.activity.slice(0, 20);
    saveData();
}


// ==========================================
// 5. NAVIGATION
// ==========================================

const pageTitles = {
    dashboard: "Dashboard Overview",
    applications: "Application Management",
    "risk-assessment": "Risk Assessment",
    guidelines: "Underwriting Guidelines",
    decisions: "Decision Management",
    "policy-issuance": "Policy Issuance",
    documents: "Document Management",
    reports: "Reports & Analytics",
    settings: "Settings"
};

const pageSubtitles = {
    dashboard: "Welcome back! Here's your underwriting summary.",
    applications: "Manage and review insurance applications.",
    "risk-assessment": "Evaluate applicant profiles and risk scores.",
    guidelines: "Manage underwriting rules and criteria.",
    decisions: "Review applications and record decisions.",
    "policy-issuance": "Manage approved insurance policies.",
    documents: "Organize supporting application documents.",
    reports: "Explore underwriting performance and analytics.",
    settings: "Manage your account and preferences."
};

function navigateTo(page) {
    const target = document.getElementById(page);

    if (!target || !pageTitles[page]) return;

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".nav-link[data-page]").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === page
        );
    });

    document.getElementById("pageTitle").textContent = pageTitles[page];
    document.getElementById("pageSubtitle").textContent = pageSubtitles[page];

    document.getElementById("sidebar").classList.remove("open");

    if (page === "dashboard") renderDashboard();
    if (page === "applications") renderApplications();
    if (page === "risk-assessment") renderRiskAssessment();
    if (page === "guidelines") renderGuidelines();
    if (page === "decisions") renderDecisions();
    if (page === "policy-issuance") renderPolicies();
    if (page === "documents") renderDocuments();
    if (page === "reports") renderReports();
    if (page === "settings") renderSettings();

    history.replaceState(null, "", "#" + page);
}

document.querySelectorAll(".nav-link[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateTo(link.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.goto);
    });
});


// ==========================================
// 6. DASHBOARD
// ==========================================

function renderDashboard() {
    const apps = data.applications;

    const total = apps.length;
    const pending = apps.filter(app =>
        ["Submitted", "Under Review", "Pending", "More Info Required"]
            .includes(app.status)
    ).length;

    const approved = apps.filter(app =>
        app.status === "Approved"
    ).length;

    const highRisk = apps.filter(app =>
        ["High", "Critical"].includes(app.risk)
    ).length;

    document.getElementById("totalApplications").textContent = total;
    document.getElementById("pendingApplications").textContent = pending;
    document.getElementById("approvedApplications").textContent = approved;
    document.getElementById("highRiskApplications").textContent = highRisk;

    const table = document.getElementById("recentApplicationsTable");

    const recent = [...apps].slice(-5).reverse();

    table.innerHTML = recent.map(app => `
        <tr>
            <td>${escapeHTML(app.number)}</td>
            <td>${escapeHTML(app.name)}</td>
            <td>${escapeHTML(app.policy)}</td>
            <td>${money(app.coverage)}</td>
            <td>
                <span class="risk-score ${scoreClass(app.risk)}">
                    ${app.score}
                </span>
            </td>
            <td>${statusBadge(app.status)}</td>
        </tr>
    `).join("") || `<tr><td colspan="6">No applications available.</td></tr>`;

    renderActivity();
    updateRiskDistribution();
}

function scoreClass(risk) {
    if (risk === "Low") return "low-score";
    if (risk === "Medium") return "medium-score";
    if (risk === "High") return "high-score";
    return "high-score";
}

function statusBadge(status) {
    const classes = {
        "Approved": "approved",
        "Declined": "declined",
        "Submitted": "submitted",
        "Under Review": "review",
        "Pending": "pending",
        "More Info Required": "pending",
        "Refer to Senior": "review",
        "Counter Offer": "review"
    };

    return `<span class="status ${classes[status] || "review"}">${escapeHTML(status)}</span>`;
}

function renderActivity() {
    const panel = document.querySelector(".activity-list");
    if (!panel) return;

    panel.innerHTML = data.activity.slice(0, 5).map(item => `
        <div class="activity-item">
            <div class="activity-icon ${
                item.type === "approved" ? "green" :
                item.type === "declined" ? "red" : "cyan"
            }">
                <i class="fa-solid ${
                    item.type === "approved" ? "fa-check" :
                    item.type === "declined" ? "fa-xmark" :
                    "fa-file-lines"
                }"></i>
            </div>
            <div>
                <strong>${escapeHTML(item.title)}</strong>
                <p>${escapeHTML(item.description)}</p>
                <small>${escapeHTML(item.time)}</small>
            </div>
        </div>
    `).join("");
}

function updateRiskDistribution() {
    const apps = data.applications;
    const total = apps.length || 1;

    const percentages = {
        low: apps.filter(a => a.risk === "Low").length / total * 100,
        medium: apps.filter(a => a.risk === "Medium").length / total * 100,
        high: apps.filter(a => a.risk === "High").length / total * 100,
        critical: apps.filter(a => a.risk === "Critical").length / total * 100
    };

    const donut = document.querySelector(".donut-chart");
    if (!donut) return;

    const a = percentages.low;
    const b = a + percentages.medium;
    const c = b + percentages.high;

    donut.style.background = `conic-gradient(
        #20B879 0% ${a}%,
        #F2BE4F ${a}% ${b}%,
        #F08B46 ${b}% ${c}%,
        #E65C68 ${c}% 100%
    )`;

    document.querySelector(".donut-center h2").textContent = apps.length;

    const legend = document.querySelectorAll(".risk-legend strong");

    [percentages.low, percentages.medium, percentages.high, percentages.critical]
        .forEach((value, index) => {
            if (legend[index]) {
                legend[index].textContent = Math.round(value) + "%";
            }
        });
}


// ==========================================
// 7. APPLICATION MANAGEMENT
// ==========================================

function renderApplications() {
    const container = document.getElementById("applicationsContent");

    container.innerHTML = `
        <div class="panel">

            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
                <div>
                    <h3>All Applications</h3>
                    <p style="color:var(--muted);font-size:11px;margin-top:5px;">
                        ${data.applications.length} applications registered
                    </p>
                </div>

                <button class="primary-btn" data-action="add-application">
                    <i class="fa-solid fa-plus"></i> Add Application
                </button>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
                <input id="applicationSearch" placeholder="Search applicant or ID..."
                    style="flex:1;min-width:180px;padding:11px;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--text);">

                <select id="statusFilter"
                    style="padding:10px;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--text);">
                    <option value="">All Statuses</option>
                    <option>Submitted</option>
                    <option>Under Review</option>
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Declined</option>
                    <option>More Info Required</option>
                </select>

                <select id="riskFilter"
                    style="padding:10px;border:1px solid var(--border);border-radius:7px;background:var(--surface);color:var(--text);">
                    <option value="">All Risk Levels</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                </select>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Application ID</th>
                            <th>Applicant</th>
                            <th>Policy Type</th>
                            <th>Coverage</th>
                            <th>Risk Score</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="applicationTable"></tbody>
                </table>
            </div>

        </div>
    `;

    filterApplications();
}

function filterApplications() {
    const search = (document.getElementById("applicationSearch")?.value || "").toLowerCase();
    const status = document.getElementById("statusFilter")?.value || "";
    const risk = document.getElementById("riskFilter")?.value || "";

    const filtered = data.applications.filter(app => {
        return (
            (app.name.toLowerCase().includes(search) ||
             app.number.toLowerCase().includes(search)) &&
            (!status || app.status === status) &&
            (!risk || app.risk === risk)
        );
    });

    const table = document.getElementById("applicationTable");

    table.innerHTML = filtered.map(app => `
        <tr>
            <td>${escapeHTML(app.number)}</td>
            <td><strong>${escapeHTML(app.name)}</strong></td>
            <td>${escapeHTML(app.policy)}</td>
            <td>${money(app.coverage)}</td>
            <td>
                <span class="risk-score ${scoreClass(app.risk)}">${app.score}</span>
            </td>
            <td>${statusBadge(app.status)}</td>
            <td>${formatDate(app.date)}</td>
            <td>
                <button class="text-btn" data-action="view-application" data-id="${app.id}">
                    View
                </button>
                <button class="text-btn" data-action="edit-application" data-id="${app.id}">
                    Edit
                </button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="8">No matching applications found.</td></tr>`;
}

function showApplicationForm(app = null) {
    showModal(app ? "Edit Application" : "New Insurance Application", `
        <form id="applicationForm">

            <div class="form-grid">

                <label>Applicant Name
                    <input name="name" required value="${escapeHTML(app?.name || "")}" placeholder="Full name">
                </label>

                <label>Email Address
                    <input name="email" type="email" required value="${escapeHTML(app?.email || "")}" placeholder="Email">
                </label>

                <label>Phone Number
                    <input name="phone" required value="${escapeHTML(app?.phone || "")}" placeholder="Phone number">
                </label>

                <label>Age
                    <input name="age" type="number" min="18" max="100" required value="${app?.age || ""}">
                </label>

                <label>Policy Type
                    <select name="policy">
                        <option ${app?.policy === "Life Insurance" ? "selected" : ""}>Life Insurance</option>
                        <option ${app?.policy === "Health Insurance" ? "selected" : ""}>Health Insurance</option>
                        <option ${app?.policy === "Vehicle Insurance" ? "selected" : ""}>Vehicle Insurance</option>
                        <option ${app?.policy === "Property Insurance" ? "selected" : ""}>Property Insurance</option>
                    </select>
                </label>

                <label>Coverage Amount (₹)
                    <input name="coverage" type="number" min="1000" required value="${app?.coverage || ""}">
                </label>

                <label>Occupation
                    <input name="occupation" required value="${escapeHTML(app?.occupation || "")}">
                </label>

                <label>Health Condition
                    <select name="health">
                        ${["Excellent", "Good", "Fair", "Poor"].map(v =>
                            `<option ${app?.health === v ? "selected" : ""}>${v}</option>`
                        ).join("")}
                    </select>
                </label>

                <label>Lifestyle
                    <select name="lifestyle">
                        ${["Non-Smoker", "Smoker"].map(v =>
                            `<option ${app?.lifestyle === v ? "selected" : ""}>${v}</option>`
                        ).join("")}
                    </select>
                </label>

            </div>

            <label style="display:block;margin-top:15px;">Notes
                <textarea name="notes" rows="3">${escapeHTML(app?.notes || "")}</textarea>
            </label>

            <button class="primary-btn" type="submit" style="margin-top:20px;">
                ${app ? "Update Application" : "Submit Application"}
            </button>

        </form>
    `);

    document.getElementById("applicationForm").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);
        const values = Object.fromEntries(form.entries());

        const age = Number(values.age);
        const coverage = Number(values.coverage);

        if (age < 18 || age > 100 || coverage <= 0) {
            notify("Please enter valid application details.", "error");
            return;
        }

        const assessment = calculateRisk({
            age,
            health: values.health,
            lifestyle: values.lifestyle,
            occupation: values.occupation,
            coverage
        });

        if (app) {
            Object.assign(app, values, {
                age,
                coverage,
                score: assessment.score,
                risk: assessment.level
            });

            notify("Application updated successfully!");
        } else {
            const id = Math.max(0, ...data.applications.map(a => a.id)) + 1;

            data.applications.push({
                id,
                number: `APP-2026-${String(id).padStart(3, "0")}`,
                ...values,
                age,
                coverage,
                score: assessment.score,
                risk: assessment.level,
                status: "Submitted",
                date: today()
            });

            addActivity("New Application Received", `${values.name} submitted an application.`);
            notify("New application submitted successfully!");
        }

        saveData();
        closeModal();
        renderApplications();
        renderDashboard();
    });
}


// ==========================================
// 8. RISK ASSESSMENT
// ==========================================

function calculateRisk(details) {
    let score = 0;

    const age = Number(details.age);

    if (age >= 60) score += 30;
    else if (age >= 50) score += 22;
    else if (age >= 40) score += 15;
    else if (age >= 30) score += 8;

    const healthPoints = {
        Excellent: 0,
        Good: 8,
        Fair: 20,
        Poor: 35
    };

    score += healthPoints[details.health] ?? 10;

    if (details.lifestyle === "Smoker") score += 20;

    const occupation = String(details.occupation || "").toLowerCase();

    if (
        occupation.includes("driver") ||
        occupation.includes("construction") ||
        occupation.includes("mining")
    ) {
        score += 15;
    }

    if (Number(details.coverage) > 1000000) score += 10;

    score = Math.min(100, Math.max(0, score));

    let level;

    if (score <= 30) level = "Low";
    else if (score <= 55) level = "Medium";
    else if (score <= 80) level = "High";
    else level = "Critical";

    return { score, level };
}

function renderRiskAssessment() {
    const container = document.getElementById("riskContent");

    container.innerHTML = `
        <div class="dashboard-grid">

            <div class="panel">
                <h3>Calculate Applicant Risk</h3>
                <p style="color:var(--muted);font-size:11px;margin:7px 0 20px;">
                    Enter applicant information to calculate an indicative risk score.
                </p>

                <form id="riskForm">

                    <div class="form-grid">

                        <label>Applicant
                            <select name="applicant" required>
                                <option value="">Select applicant</option>
                                ${data.applications.map(app => `
                                    <option value="${app.id}">${escapeHTML(app.name)}</option>
                                `).join("")}
                            </select>
                        </label>

                        <label>Age
                            <input type="number" name="age" min="18" max="100" required>
                        </label>

                        <label>Health Condition
                            <select name="health">
                                <option>Excellent</option>
                                <option>Good</option>
                                <option>Fair</option>
                                <option>Poor</option>
                            </select>
                        </label>

                        <label>Lifestyle
                            <select name="lifestyle">
                                <option>Non-Smoker</option>
                                <option>Smoker</option>
                            </select>
                        </label>

                        <label>Occupation
                            <input name="occupation" required>
                        </label>

                        <label>Coverage Amount
                            <input name="coverage" type="number" min="1000" required>
                        </label>

                    </div>

                    <button class="primary-btn" type="submit" style="margin-top:20px;">
                        <i class="fa-solid fa-calculator"></i> Calculate Risk
                    </button>

                </form>

                <div id="riskResult" style="margin-top:20px;"></div>
            </div>

            <div class="panel">
                <h3>Risk Classification</h3>
                <p style="color:var(--muted);font-size:11px;margin:7px 0 20px;">
                    Indicative score interpretation
                </p>

                ${riskLevelCard("Low", "0 - 30", "#20B879")}
                ${riskLevelCard("Medium", "31 - 55", "#D6A42D")}
                ${riskLevelCard("High", "56 - 80", "#F08B46")}
                ${riskLevelCard("Critical", "81 - 100", "#E65C68")}
            </div>

        </div>

        <div class="panel" style="margin-top:20px;">
            <h3>Assessment History</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Risk Score</th>
                            <th>Risk Level</th>
                            <th>Assessment Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.assessments.map(a => `
                            <tr>
                                <td>${escapeHTML(a.name)}</td>
                                <td>${a.score}/100</td>
                                <td>${escapeHTML(a.level)}</td>
                                <td>${escapeHTML(a.date)}</td>
                            </tr>
                        `).join("") || `<tr><td colspan="4">No assessments yet.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById("riskForm").addEventListener("submit", event => {
        event.preventDefault();

        const values = Object.fromEntries(new FormData(event.target).entries());
        const result = calculateRisk(values);
        const app = getApplication(values.applicant);

        if (!app) return;

        app.score = result.score;
        app.risk = result.level;

        data.assessments.unshift({
            id: Date.now(),
            applicationId: app.id,
            name: app.name,
            score: result.score,
            level: result.level,
            date: today()
        });

        saveData();

        document.getElementById("riskResult").innerHTML = `
            <div style="background:var(--bg);padding:20px;border-radius:10px;border:1px solid var(--border);">
                <h3>Risk Assessment Result</h3>
                <h1 style="font-size:38px;margin:12px 0;color:var(--primary);">
                    ${result.score}<small style="font-size:13px;"> / 100</small>
                </h1>
                <p><strong>Risk Level:</strong> ${result.level}</p>
                <p style="color:var(--muted);font-size:11px;margin-top:8px;">
                    Indicative assessment result. Final underwriting requires human review.
                </p>
            </div>
        `;

        notify("Risk assessment completed!");
        renderDashboard();
    });
}

function riskLevelCard(name, range, color) {
    return `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:15px;border-bottom:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:10px;">
                <span style="width:10px;height:10px;border-radius:50%;background:${color};"></span>
                <strong>${name} Risk</strong>
            </div>
            <span style="color:var(--muted);font-size:11px;">${range}</span>
        </div>
    `;
}


// ==========================================
// 9. UNDERWRITING GUIDELINES
// ==========================================

function renderGuidelines() {
    const container = document.getElementById("guidelinesContent");

    container.innerHTML = `
        <div class="panel">

            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                    <h3>Underwriting Rules</h3>
                    <p style="font-size:11px;color:var(--muted);margin-top:5px;">
                        ${data.guidelines.length} active guidelines
                    </p>
                </div>

                <button class="primary-btn" data-action="add-guideline">
                    <i class="fa-solid fa-plus"></i> Add Guideline
                </button>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Rule</th>
                            <th>Criteria</th>
                            <th>Action</th>
                            <th>Manage</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${data.guidelines.map(g => `
                            <tr>
                                <td><strong>${escapeHTML(g.category)}</strong></td>
                                <td>${escapeHTML(g.rule)}</td>
                                <td>${escapeHTML(g.criteria)}</td>
                                <td>${escapeHTML(g.action)}</td>
                                <td>
                                    <button class="text-btn" data-action="delete-guideline" data-id="${g.id}">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        `).join("") || `<tr><td colspan="5">No guidelines available.</td></tr>`}
                    </tbody>
                </table>
            </div>

        </div>
    `;
}

function showGuidelineForm() {
    showModal("Add Underwriting Guideline", `
        <form id="guidelineForm">
            <label>Category
                <input name="category" required>
            </label>

            <label>Rule
                <input name="rule" required>
            </label>

            <label>Criteria
                <textarea name="criteria" required></textarea>
            </label>

            <label>Action
                <input name="action" required>
            </label>

            <button class="primary-btn" style="margin-top:15px;">Save Guideline</button>
        </form>
    `);

    document.getElementById("guidelineForm").addEventListener("submit", event => {
        event.preventDefault();

        const values = Object.fromEntries(new FormData(event.target).entries());

        data.guidelines.push({
            id: Date.now(),
            ...values
        });

        saveData();
        closeModal();
        renderGuidelines();
        notify("Guideline added!");
    });
}


// ==========================================
// 10. DECISION MANAGEMENT
// ==========================================

function renderDecisions() {
    const container = document.getElementById("decisionsContent");

    container.innerHTML = `
        <div class="panel">
            <h3>Application Decisions</h3>
            <p style="font-size:11px;color:var(--muted);margin-top:5px;">
                Review applications and record underwriting outcomes.
            </p>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Application ID</th>
                            <th>Applicant</th>
                            <th>Risk</th>
                            <th>Current Status</th>
                            <th>Decision</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${data.applications.map(app => `
                            <tr>
                                <td>${escapeHTML(app.number)}</td>
                                <td>${escapeHTML(app.name)}</td>
                                <td>${app.score} (${escapeHTML(app.risk)})</td>
                                <td>${statusBadge(app.status)}</td>
                                <td>
                                    <button class="text-btn" data-action="make-decision" data-id="${app.id}">
                                        Review / Decide
                                    </button>
                                </td>
                            </tr>
                        `).join("") || `<tr><td colspan="5">No applications available.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="panel" style="margin-top:20px;">
            <h3>Decision History</h3>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Decision</th>
                            <th>Reason</th>
                            <th>Date</th>
                            <th>Decision Maker</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${data.decisions.map(d => {
                            const app = getApplication(d.applicationId);

                            return `
                                <tr>
                                    <td>${escapeHTML(app?.name || "Unknown")}</td>
                                    <td>${escapeHTML(d.decision)}</td>
                                    <td>${escapeHTML(d.reason)}</td>
                                    <td>${formatDate(d.date)}</td>
                                    <td>${escapeHTML(d.maker)}</td>
                                </tr>
                            `;
                        }).join("") || `<tr><td colspan="5">No decisions recorded.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showDecisionForm(app) {
    showModal("Underwriting Decision", `
        <div style="margin-bottom:15px;">
            <strong>${escapeHTML(app.name)}</strong>
            <p style="font-size:11px;color:var(--muted);margin-top:5px;">
                ${escapeHTML(app.number)} · Risk: ${app.score}/100 (${escapeHTML(app.risk)})
            </p>
        </div>

        <form id="decisionForm">

            <label>Select Decision
                <select name="decision">
                    <option>Approve</option>
                    <option>Decline</option>
                    <option>Request More Info</option>
                    <option>Refer to Senior</option>
                    <option>Counter Offer</option>
                </select>
            </label>

            <label style="display:block;margin-top:15px;">Reason / Comments
                <textarea name="reason" required rows="4" placeholder="Enter your decision remarks..."></textarea>
            </label>

            <button class="primary-btn" style="margin-top:15px;">Save Decision</button>

        </form>
    `);

    document.getElementById("decisionForm").addEventListener("submit", event => {
        event.preventDefault();

        const values = Object.fromEntries(new FormData(event.target).entries());

        const statusMap = {
            "Approve": "Approved",
            "Decline": "Declined",
            "Request More Info": "More Info Required",
            "Refer to Senior": "Under Review",
            "Counter Offer": "Under Review"
        };

        app.status = statusMap[values.decision];

        data.decisions.unshift({
            id: Date.now(),
            applicationId: app.id,
            decision: values.decision,
            reason: values.reason,
            date: today(),
            maker: currentUser?.name || "Admin User"
        });

        addActivity(
            "Decision Recorded",
            `${app.name}: ${values.decision}`,
            values.decision === "Approve" ? "approved" :
            values.decision === "Decline" ? "declined" : "submitted"
        );

        saveData();
        closeModal();
        renderDecisions();
        renderDashboard();

        notify("Decision saved successfully!");
    });
}


// ==========================================
// 11. POLICY ISSUANCE
// ==========================================

function renderPolicies() {
    const container = document.getElementById("policyContent");

    const approved = data.applications.filter(a => a.status === "Approved");

    container.innerHTML = `
        <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                    <h3>Eligible Applications</h3>
                    <p style="color:var(--muted);font-size:11px;margin-top:5px;">
                        Approved applications eligible for policy issuance.
                    </p>
                </div>
                <span class="status approved">${approved.length} Approved</span>
            </div>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Application ID</th>
                            <th>Policy Type</th>
                            <th>Coverage</th>
                            <th>Policy Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${approved.map(app => {
                            const policy = data.policies.find(p => p.applicationId === app.id);

                            return `
                                <tr>
                                    <td>${escapeHTML(app.name)}</td>
                                    <td>${escapeHTML(app.number)}</td>
                                    <td>${escapeHTML(app.policy)}</td>
                                    <td>${money(app.coverage)}</td>
                                    <td>${policy ? statusBadge("Approved") : statusBadge("Pending")}</td>
                                    <td>
                                        ${
                                            policy
                                            ? `<button class="text-btn" data-action="view-policy" data-id="${policy.id}">View Policy</button>`
                                            : `<button class="text-btn" data-action="issue-policy" data-id="${app.id}">Issue Policy</button>`
                                        }
                                    </td>
                                </tr>
                            `;
                        }).join("") || `<tr><td colspan="6">No approved applications available.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="panel" style="margin-top:20px;">
            <h3>Issued Policies</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Policy Number</th>
                            <th>Applicant</th>
                            <th>Policy Type</th>
                            <th>Coverage</th>
                            <th>Issue Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.policies.map(p => {
                            const app = getApplication(p.applicationId);

                            return `
                                <tr>
                                    <td>${escapeHTML(p.number)}</td>
                                    <td>${escapeHTML(app?.name || "Unknown")}</td>
                                    <td>${escapeHTML(p.policy)}</td>
                                    <td>${money(p.coverage)}</td>
                                    <td>${formatDate(p.date)}</td>
                                </tr>
                            `;
                        }).join("") || `<tr><td colspan="5">No policies issued yet.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function issuePolicy(app) {
    if (app.status !== "Approved") {
        notify("Only approved applications can receive policies.", "error");
        return;
    }

    if (data.policies.some(p => p.applicationId === app.id)) {
        notify("Policy already issued.", "warning");
        return;
    }

    const id = data.policies.length + 1;

    const policy = {
        id,
        applicationId: app.id,
        number: `POL-2026-${String(id).padStart(3, "0")}`,
        policy: app.policy,
        coverage: app.coverage,
        date: today()
    };

    data.policies.push(policy);

    addActivity("Policy Issued", `A policy was issued for ${app.name}.`, "approved");

    saveData();
    renderPolicies();
    notify("Policy issued successfully!");
}


// ==========================================
// 12. DOCUMENT MANAGEMENT
// ==========================================

function renderDocuments() {
    const container = document.getElementById("documentsContent");

    container.innerHTML = `
        <div class="panel">

            <h3>Upload Documents</h3>
            <p style="color:var(--muted);font-size:11px;margin:7px 0 20px;">
                Attach supporting documents to an insurance application.
            </p>

            <form id="documentForm">

                <div class="form-grid">

                    <label>Application
                        <select name="applicationId" required>
                            <option value="">Select applicant</option>
                            ${data.applications.map(app => `
                                <option value="${app.id}">
                                    ${escapeHTML(app.name)} - ${escapeHTML(app.number)}
                                </option>
                            `).join("")}
                        </select>
                    </label>

                    <label>Document Type
                        <select name="type">
                            <option>Identity Proof</option>
                            <option>Medical Report</option>
                            <option>Income Proof</option>
                            <option>Address Proof</option>
                            <option>Other</option>
                        </select>
                    </label>

                </div>

                <label style="display:block;margin-top:15px;">Select File
                    <input type="file" name="file" required
                        style="display:block;width:100%;margin-top:8px;padding:12px;border:1px dashed var(--primary);border-radius:8px;">
                </label>

                <button class="primary-btn" style="margin-top:15px;">
                    <i class="fa-solid fa-upload"></i> Upload Document
                </button>

            </form>

        </div>

        <div class="panel" style="margin-top:20px;">
            <h3>Uploaded Documents</h3>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Document</th>
                            <th>Applicant</th>
                            <th>Type</th>
                            <th>File Size</th>
                            <th>Upload Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${data.documents.map(doc => {
                            const app = getApplication(doc.applicationId);

                            return `
                                <tr>
                                    <td>${escapeHTML(doc.name)}</td>
                                    <td>${escapeHTML(app?.name || "Unknown")}</td>
                                    <td>${escapeHTML(doc.type)}</td>
                                    <td>${escapeHTML(doc.size)}</td>
                                    <td>${formatDate(doc.date)}</td>
                                    <td>
                                        <button class="text-btn" data-action="delete-document" data-id="${doc.id}">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join("") || `<tr><td colspan="6">No documents uploaded yet.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById("documentForm").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);
        const file = form.get("file");

        if (!file || !file.name) return;

        data.documents.push({
            id: Date.now(),
            applicationId: Number(form.get("applicationId")),
            type: form.get("type"),
            name: file.name,
            size: (file.size / 1024).toFixed(1) + " KB",
            date: today()
        });

        saveData();
        renderDocuments();
        notify("Document details saved successfully!");
    });
}


// ==========================================
// 13. REPORTS AND CSV EXPORT
// ==========================================

function renderReports() {
    const container = document.getElementById("reportsContent");

    const apps = data.applications;

    const approved = apps.filter(a => a.status === "Approved").length;
    const declined = apps.filter(a => a.status === "Declined").length;
    const pending = apps.filter(a =>
        ["Submitted", "Under Review", "Pending", "More Info Required"].includes(a.status)
    ).length;

    const averageRisk = apps.length
        ? Math.round(apps.reduce((sum, a) => sum + a.score, 0) / apps.length)
        : 0;

    container.innerHTML = `
        <div class="stats-grid">

            ${reportStat("Total Applications", apps.length, "fa-file-lines", "cyan")}
            ${reportStat("Approved", approved, "fa-circle-check", "green")}
            ${reportStat("Declined", declined, "fa-circle-xmark", "red")}
            ${reportStat("Pending", pending, "fa-clock", "yellow")}

        </div>

        <div class="dashboard-grid">

            <div class="panel">
                <h3>Risk Analytics</h3>
                <p style="font-size:11px;color:var(--muted);margin-top:5px;">
                    Average applicant risk score
                </p>

                <h1 style="font-size:40px;color:var(--primary);margin-top:20px;">
                    ${averageRisk}<small style="font-size:14px;"> / 100</small>
                </h1>

                <div style="height:10px;background:var(--border);border-radius:10px;margin-top:15px;overflow:hidden;">
                    <div style="height:100%;width:${averageRisk}%;background:var(--primary);border-radius:10px;"></div>
                </div>
            </div>

            <div class="panel">
                <h3>Decision Summary</h3>

                <div style="margin-top:20px;line-height:2.5;">
                    <p>Approved: <strong>${approved}</strong></p>
                    <p>Declined: <strong>${declined}</strong></p>
                    <p>Pending: <strong>${pending}</strong></p>
                    <p>Policies Issued: <strong>${data.policies.length}</strong></p>
                </div>
            </div>

        </div>

        <div class="panel" style="margin-top:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                    <h3>Export Reports</h3>
                    <p style="font-size:11px;color:var(--muted);margin-top:5px;">
                        Download underwriting records.
                    </p>
                </div>

                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="primary-btn" data-action="export-csv">
                        <i class="fa-solid fa-file-csv"></i> Export Applications CSV
                    </button>
                    <button class="primary-btn" data-action="export-decisions">
                        <i class="fa-solid fa-download"></i> Export Decisions CSV
                    </button>
                </div>
            </div>
        </div>
    `;
}

function reportStat(label, value, icon, color) {
    return `
        <div class="stat-card">
            <div class="stat-icon ${color}">
                <i class="fa-solid ${icon}"></i>
            </div>
            <h3>${value}</h3>
            <p>${label}</p>
        </div>
    `;
}

function downloadCSV(filename, rows) {
    if (!rows.length) {
        notify("No records available to export.", "warning");
        return;
    }

    const headers = Object.keys(rows[0]);

    const csv = [
        headers.join(","),
        ...rows.map(row => headers.map(key => {
            const value = String(row[key] ?? "").replace(/"/g, '""');
            return `"${value}"`;
        }).join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);

    notify("CSV report downloaded!");
}


// ==========================================
// 14. SETTINGS
// ==========================================

function renderSettings() {
    document.getElementById("settingsContent").innerHTML = `
        <div class="panel">
            <h3>Account Settings</h3>

            <div style="margin-top:20px;">
                <label>Display Name
                    <input id="settingsName" value="${escapeHTML(currentUser?.name || "Admin User")}">
                </label>

                <label style="display:block;margin-top:15px;">Email
                    <input id="settingsEmail" type="email" value="${escapeHTML(currentUser?.email || "admin@underwritepro.com")}">
                </label>

                <button class="primary-btn" id="saveSettings" style="margin-top:20px;">
                    Save Profile
                </button>
            </div>

            <hr style="border:0;border-top:1px solid var(--border);margin:25px 0;">

            <h3>Appearance</h3>
            <p style="color:var(--muted);font-size:11px;margin:7px 0 15px;">
                Switch between light and dark appearance.
            </p>

            <button class="primary-btn" id="settingsTheme">
                <i class="fa-solid fa-moon"></i> Toggle Dark Mode
            </button>
        </div>
    `;

    document.getElementById("saveSettings").addEventListener("click", () => {
        currentUser.name = document.getElementById("settingsName").value.trim();
        currentUser.email = document.getElementById("settingsEmail").value.trim();

        if (!currentUser.name || !currentUser.email) {
            notify("Please complete all profile fields.", "error");
            return;
        }

        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        notify("Profile updated!");
    });

    document.getElementById("settingsTheme").addEventListener("click", toggleTheme);
}


// ==========================================
// 15. MODAL SYSTEM
// ==========================================

function showModal(title, content) {
    closeModal();

    const modal = document.createElement("div");
    modal.id = "appModal";

    Object.assign(modal.style, {
        position: "fixed",
        inset: "0",
        background: "rgba(10,25,35,.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "9999",
        padding: "15px"
    });

    modal.innerHTML = `
        <div style="
            background:var(--surface);
            color:var(--text);
            width:100%;
            max-width:620px;
            max-height:90vh;
            overflow-y:auto;
            padding:25px;
            border-radius:14px;
            box-shadow:0 15px 50px rgba(0,0,0,.2);
        ">

            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px;">
                <h3>${escapeHTML(title)}</h3>
                <button type="button" id="closeModalBtn" style="background:transparent;color:var(--text);font-size:20px;">
                    &times;
                </button>
            </div>

            ${content}

        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    const style = document.createElement("style");

    style.textContent = `
        #appModal label {
            display:block;
            font-size:11px;
            font-weight:700;
            margin-bottom:12px;
        }

        #appModal input,
        #appModal select,
        #appModal textarea {
            display:block;
            width:100%;
            margin-top:7px;
            padding:11px;
            border:1px solid var(--border);
            border-radius:7px;
            background:var(--bg);
            color:var(--text);
            outline:none;
            font-family:inherit;
        }

        #appModal input:focus,
        #appModal select:focus,
        #appModal textarea:focus {
            border-color:var(--primary);
        }

        #appModal .form-grid {
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:12px;
        }

        @media(max-width:500px) {
            #appModal .form-grid {
                grid-template-columns:1fr;
            }
        }
    `;

    modal.appendChild(style);
}

function closeModal() {
    document.getElementById("appModal")?.remove();
}


// ==========================================
// 16. APPLICATION DETAILS
// ==========================================

function viewApplication(app) {
    showModal("Application Details", `
        <div style="line-height:2;">
            <p><strong>Application ID:</strong> ${escapeHTML(app.number)}</p>
            <p><strong>Applicant:</strong> ${escapeHTML(app.name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(app.email)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(app.phone)}</p>
            <p><strong>Age:</strong> ${app.age}</p>
            <p><strong>Policy:</strong> ${escapeHTML(app.policy)}</p>
            <p><strong>Coverage:</strong> ${money(app.coverage)}</p>
            <p><strong>Occupation:</strong> ${escapeHTML(app.occupation)}</p>
            <p><strong>Health:</strong> ${escapeHTML(app.health)}</p>
            <p><strong>Lifestyle:</strong> ${escapeHTML(app.lifestyle)}</p>
            <p><strong>Risk Score:</strong> ${app.score}/100 (${escapeHTML(app.risk)})</p>
            <p><strong>Status:</strong> ${escapeHTML(app.status)}</p>
            <p><strong>Submitted:</strong> ${formatDate(app.date)}</p>
            <p><strong>Notes:</strong> ${escapeHTML(app.notes || "No notes")}</p>
        </div>
    `);
}


// ==========================================
// 17. POLICY DETAILS
// ==========================================

function viewPolicy(policy) {
    const app = getApplication(policy.applicationId);

    showModal("Insurance Policy", `
        <div style="line-height:2;">
            <h2 style="color:var(--primary);margin-bottom:15px;">UnderwritePro</h2>
            <p><strong>Policy Number:</strong> ${escapeHTML(policy.number)}</p>
            <p><strong>Policy Holder:</strong> ${escapeHTML(app?.name || "")}</p>
            <p><strong>Policy Type:</strong> ${escapeHTML(policy.policy)}</p>
            <p><strong>Coverage Amount:</strong> ${money(policy.coverage)}</p>
            <p><strong>Issue Date:</strong> ${formatDate(policy.date)}</p>
            <p style="font-size:10px;color:var(--muted);margin-top:15px;">
                Demonstration policy record. This is not a legally binding insurance contract.
            </p>
            <button class="primary-btn" id="printPolicy" style="margin-top:15px;">
                <i class="fa-solid fa-print"></i> Print Policy
            </button>
        </div>
    `);

    document.getElementById("printPolicy").addEventListener("click", () => {
        window.print();
    });
}


// ==========================================
// 18. EVENT DELEGATION
// ==========================================

document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    const app = getApplication(id);

    switch (action) {

        case "add-application":
            showApplicationForm();
            break;

        case "edit-application":
            if (app) showApplicationForm(app);
            break;

        case "view-application":
            if (app) viewApplication(app);
            break;

        case "add-guideline":
            showGuidelineForm();
            break;

        case "delete-guideline":
            if (confirm("Delete this guideline?")) {
                data.guidelines = data.guidelines.filter(g => g.id !== id);
                saveData();
                renderGuidelines();
                notify("Guideline deleted.");
            }
            break;

        case "make-decision":
            if (app) showDecisionForm(app);
            break;

        case "issue-policy":
            if (app) issuePolicy(app);
            break;

        case "view-policy":
            const policy = data.policies.find(p => p.id === id);
            if (policy) viewPolicy(policy);
            break;

        case "delete-document":
            if (confirm("Delete this document record?")) {
                data.documents = data.documents.filter(d => d.id !== id);
                saveData();
                renderDocuments();
                notify("Document record deleted.");
            }
            break;

        case "export-csv":
            downloadCSV("UnderwritePro_Applications.csv", data.applications);
            break;

        case "export-decisions":
            downloadCSV("UnderwritePro_Decisions.csv", data.decisions);
            break;
    }
});


// ==========================================
// 19. SEARCH AND FILTER
// ==========================================

document.addEventListener("input", event => {
    if (event.target.id === "applicationSearch") {
        filterApplications();
    }
});

document.addEventListener("change", event => {
    if (
        event.target.id === "statusFilter" ||
        event.target.id === "riskFilter"
    ) {
        filterApplications();
    }
});

const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    const value = globalSearch.value.trim().toLowerCase();

    if (!value) return;

    navigateTo("applications");

    document.getElementById("applicationSearch").value = value;
    filterApplications();
});

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        globalSearch.focus();
    }

    if (event.key === "Escape") closeModal();
});


// ==========================================
// 20. DARK MODE
// ==========================================

function applyTheme() {
    const dark = localStorage.getItem(THEME_KEY) === "dark";

    document.body.classList.toggle("dark-mode", dark);

    const icon = document.querySelector("#themeToggle i");

    if (icon) {
        icon.className = dark
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";
    }
}

function toggleTheme() {
    const dark = !document.body.classList.contains("dark-mode");

    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");

    applyTheme();

    notify(dark ? "Dark mode enabled." : "Light mode enabled.");
}

document.getElementById("themeToggle").addEventListener("click", toggleTheme);


// ==========================================
// 21. MOBILE SIDEBAR
// ==========================================

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

document.addEventListener("click", event => {
    const sidebar = document.getElementById("sidebar");
    const toggle = document.getElementById("menuToggle");

    if (
        window.innerWidth <= 900 &&
        !sidebar.contains(event.target) &&
        !toggle.contains(event.target)
    ) {
        sidebar.classList.remove("open");
    }
});


// ==========================================
// 22. LOGIN AND REGISTER
// ==========================================

let currentUser = null;

try {
    currentUser = JSON.parse(localStorage.getItem(USER_KEY)) || {
        name: "Admin User",
        email: "admin@underwritepro.com"
    };
} catch {
    currentUser = {
        name: "Admin User",
        email: "admin@underwritepro.com"
    };
}

function updateProfile() {
    const name = document.querySelector(".profile-info strong");
    const avatar = document.querySelector(".profile-avatar");

    if (name) name.textContent = currentUser.name;

    if (avatar) {
        avatar.textContent = currentUser.name
            .split(" ")
            .map(part => part[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();
    }
}

function showLogin() {
    showModal("UnderwritePro Login", `
        <form id="loginForm">

            <p style="color:var(--muted);font-size:11px;margin-bottom:18px;">
                Sign in to access your underwriting dashboard.
            </p>

            <label>Email
                <input name="email" type="email" required placeholder="Enter your email">
            </label>

            <label>Password
                <input name="password" type="password" required placeholder="Enter password">
            </label>

            <button class="primary-btn" style="margin-top:12px;width:100%;justify-content:center;">
                Login
            </button>

            <p style="margin-top:18px;text-align:center;font-size:11px;">
                New user?
                <button type="button" id="showRegister" class="text-btn">Register here</button>
            </p>

        </form>
    `);

    document.getElementById("loginForm").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.target);
        const email = form.get("email").trim();
        const password = form.get("password");

        const users = JSON.parse(localStorage.getItem("underwritepro_users_v1") || "[]");

        const user = users.find(u =>
            u.email === email && u.password === password
        );

        if (!user) {
            notify("Invalid email or password. Please register first.", "error");
            return;
        }

        currentUser = { name: user.name, email: user.email };

        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));

        closeModal();
        updateProfile();
        notify("Login successful!");
    });

    document.getElementById("showRegister").addEventListener("click", showRegister);
}

function showRegister() {
    showModal("Create Your Account", `
        <form id="registerForm">

            <label>Full Name
                <input name="name" required placeholder="Enter your name">
            </label>

            <label>Email
                <input name="email" type="email" required placeholder="Enter your email">
            </label>

            <label>Password
                <input name="password" type="password" minlength="6" required placeholder="Minimum 6 characters">
            </label>

            <button class="primary-btn" style="margin-top:12px;width:100%;justify-content:center;">
                Create Account
            </button>

            <p style="margin-top:18px;text-align:center;font-size:11px;">
                Already registered?
                <button type="button" id="showLogin" class="text-btn">Login</button>
            </p>

        </form>
    `);

    document.getElementById("registerForm").addEventListener("submit", event => {
        event.preventDefault();

        const values = Object.fromEntries(new FormData(event.target).entries());

        let users = JSON.parse(localStorage.getItem("underwritepro_users_v1") || "[]");

        if (users.some(user => user.email === values.email)) {
            notify("Email already registered.", "error");
            return;
        }

        users.push(values);

        localStorage.setItem("underwritepro_users_v1", JSON.stringify(users));

        currentUser = {
            name: values.name,
            email: values.email
        };

        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));

        closeModal();
        updateProfile();
        notify("Account created successfully!");
    });

    document.getElementById("showLogin").addEventListener("click", showLogin);
}

document.getElementById("logoutBtn").addEventListener("click", () => {
    if (!confirm("Are you sure you want to log out?")) return;

    currentUser = null;
    localStorage.removeItem(USER_KEY);

    showLogin();
});


// ==========================================
// 23. CHART PERIOD
// ==========================================

document.getElementById("chartPeriod").addEventListener("change", event => {
    const bars = document.querySelectorAll("#applicationChart .bar");

    const monthly = [45, 65, 52, 80, 60, 90, 100];
    const yearly = [30, 45, 55, 65, 72, 85, 100];

    const values = event.target.value === "monthly" ? monthly : yearly;

    bars.forEach((bar, index) => {
        bar.style.height = values[index] + "%";
    });
});


// ==========================================
// 24. SUPPORT BUTTON
// ==========================================

document.querySelector(".help-btn").addEventListener("click", () => {
    showModal("UnderwritePro Support", `
        <p style="line-height:1.8;">
            Need help using UnderwritePro?
            <br><br>
            Contact the system administrator for assistance with application management,
            risk assessment, policy issuance and reports.
        </p>
        <p style="margin-top:15px;color:var(--muted);font-size:11px;">
            UnderwritePro Support Center
        </p>
    `);
});


// ==========================================
// 25. INITIALIZE APPLICATION
// ==========================================

applyTheme();
updateProfile();
renderDashboard();

const initialPage = location.hash.replace("#", "");

if (pageTitles[initialPage]) {
    navigateTo(initialPage);
} else {
    navigateTo("dashboard");
}

saveData();

console.log("UnderwritePro initialized successfully!");
console.log("Applications loaded:", data.applications.length);
console.log("UnderwritePro is ready!");
