const leadModal = document.getElementById("leadModal");
const addLeadBtn = document.getElementById("addLeadBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const leadForm = document.getElementById("leadForm");

const leadsTable = document.getElementById("leadsTable");
const totalLeads = document.getElementById("totalLeads");

let leadCount = 2458;

addLeadBtn.addEventListener("click", () => {
    leadModal.classList.add("show");
});

closeModalBtn.addEventListener("click", () => {
    leadModal.classList.remove("show");
});

leadModal.addEventListener("click", (event) => {
    if (event.target === leadModal) {
        leadModal.classList.remove("show");
    }
});

leadForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("leadName").value.trim();
    const email = document.getElementById("leadEmail").value.trim();
    const company = document.getElementById("leadCompany").value.trim();
    const value = Number(document.getElementById("leadValue").value);

    if (!name || !email || !company || !Number.isFinite(value) || value < 0) {
        alert("Please enter valid lead details.");
        return;
    }

    const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase();

    const row = document.createElement("tr");

    const customerCell = document.createElement("td");
    const customer = document.createElement("div");
    customer.className = "crm-customer";

    const avatar = document.createElement("div");
    avatar.className = "customer-avatar purple";
    avatar.textContent = initials;

    const details = document.createElement("div");

    const customerName = document.createElement("strong");
    customerName.textContent = name;

    const customerEmail = document.createElement("small");
    customerEmail.textContent = email;

    details.append(customerName, customerEmail);
    customer.append(avatar, details);
    customerCell.append(customer);

    const companyCell = document.createElement("td");
    companyCell.textContent = company;

    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "crm-status new";
    status.textContent = "New";
    statusCell.append(status);

    const valueCell = document.createElement("td");
    valueCell.textContent = "₹" + value.toLocaleString("en-IN");

    row.append(customerCell, companyCell, statusCell, valueCell);

    leadsTable.prepend(row);

    leadCount++;
    totalLeads.textContent = leadCount.toLocaleString("en-IN");

    leadForm.reset();
    leadModal.classList.remove("show");

    alert("New lead added successfully!");

});

document.getElementById("exportBtn").addEventListener("click", () => {

    const rows = [
        ["Customer", "Email", "Company", "Status", "Value"],
        ...Array.from(leadsTable.querySelectorAll("tr")).map(row =>
            Array.from(row.children).map((cell, index) => {
                if (index === 0) {
                    return [
                        cell.querySelector("strong")?.textContent || "",
                        cell.querySelector("small")?.textContent || ""
                    ].join(" - ");
                }

                return cell.innerText.trim();
            })
        )
    ];

    const csv = rows.map(row =>
        row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ZYNX-CRM-Leads.csv";
    link.click();

    URL.revokeObjectURL(url);

});

document.getElementById("aiAssistantBtn").addEventListener("click", () => {
    alert("ZYNX AI CRM Assistant: AI integration will be connected in the next development phase.");
});

document.getElementById("insightsBtn").addEventListener("click", () => {
    alert("AI Business Insights: Advanced AI analytics will be connected in the next development phase.");
});

document.getElementById("viewDealsBtn").addEventListener("click", () => {
    alert("Full Deal Management will be developed in the next phase.");
});

document.getElementById("viewLeadsBtn").addEventListener("click", () => {
    document.getElementById("leads").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("addActivityBtn").addEventListener("click", () => {
    alert("Activity scheduling will be developed in the next phase.");
});

document.getElementById("chartPeriod").addEventListener("change", (event) => {

    const chartBars = document.getElementById("chartBars");

    const chartData = {
        week: [45, 65, 55, 80, 60, 90, 72],
        month: [55, 40, 75, 60, 90, 70, 85],
        year: [35, 50, 65, 45, 80, 95, 75]
    };

    chartBars.innerHTML = "";

    chartData[event.target.value].forEach((height, index) => {

        const bar = document.createElement("div");

        bar.className = index === 6
            ? "crm-chart-bar highlight"
            : "crm-chart-bar";

        bar.style.height = height + "%";

        chartBars.appendChild(bar);

    });

});