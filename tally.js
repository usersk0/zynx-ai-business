// =====================================
// ZYNX - TALLY INTEGRATION JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    const connectModal = document.getElementById("connectModal");
    const companyModal = document.getElementById("companyModal");

    const connectionStatus = document.getElementById("connectionStatus");
    const connectionDescription = document.getElementById("connectionDescription");

    const companyGrid = document.getElementById("companyGrid");
    const syncHistoryTable = document.getElementById("syncHistoryTable");

    // =====================================
    // MOBILE SIDEBAR
    // =====================================

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("active");
        });
    }

    // =====================================
    // MODAL FUNCTIONS
    // =====================================

    function openModal(modal) {
        if (modal) modal.classList.add("show");
    }

    function closeModal(modal) {
        if (modal) modal.classList.remove("show");
    }

    // Connect Modal
    document.getElementById("connectTallyBtn")?.addEventListener("click", () => {
        openModal(connectModal);
    });

    document.getElementById("setupConnectionBtn")?.addEventListener("click", () => {
        openModal(connectModal);
    });

    document.getElementById("closeConnectModal")?.addEventListener("click", () => {
        closeModal(connectModal);
    });

    document.getElementById("cancelConnect")?.addEventListener("click", () => {
        closeModal(connectModal);
    });

    // Company Modal
    document.getElementById("addCompanyBtn")?.addEventListener("click", () => {
        openModal(companyModal);
    });

    document.getElementById("closeCompanyModal")?.addEventListener("click", () => {
        closeModal(companyModal);
    });

    document.getElementById("cancelCompany")?.addEventListener("click", () => {
        closeModal(companyModal);
    });

    // Close modal by clicking outside
    window.addEventListener("click", (event) => {
        if (event.target === connectModal) closeModal(connectModal);
        if (event.target === companyModal) closeModal(companyModal);
    });

    // =====================================
    // CONNECTION SETUP
    // =====================================

    const connectForm = document.getElementById("connectTallyForm");

    if (connectForm) {
        connectForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const companyName = document.getElementById("tallyCompanyName")?.value.trim();
            const serverUrl = document.getElementById("tallyServerUrl")?.value.trim();

            if (!companyName || !serverUrl) {
                alert("Please enter all required details.");
                return;
            }

            if (connectionStatus) {
                connectionStatus.textContent = "Demo Connected";
                connectionStatus.classList.add("connected");
            }

            if (connectionDescription) {
                connectionDescription.textContent =
                    "Demo connection configured for " + companyName;
            }

            closeModal(connectModal);
            connectForm.reset();

            alert(
                "Demo connection setup successful!\n\n" +
                "Note: This is only a frontend simulation. " +
                "Real Tally integration requires backend/API configuration."
            );
        });
    }

    // Test Connection
    document.getElementById("testConnectionBtn")?.addEventListener("click", () => {
        alert(
            "Frontend demo test completed.\n\n" +
            "A real connection cannot be verified without a configured backend and Tally."
        );
    });

    // Disconnect
    document.getElementById("disconnectBtn")?.addEventListener("click", () => {

        if (connectionStatus) {
            connectionStatus.textContent = "Disconnected";
            connectionStatus.classList.remove("connected");
        }

        if (connectionDescription) {
            connectionDescription.textContent = "Tally connection is currently disconnected.";
        }

        alert("Demo connection disconnected.");
    });

    // =====================================
    // ADD NEW COMPANY
    // =====================================

    const companyForm = document.getElementById("companyForm");

    if (companyForm && companyGrid) {

        companyForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = document.getElementById("newCompanyName");
            const yearInput = document.getElementById("newFinancialYear");

            const companyName = nameInput.value.trim();
            const financialYear = yearInput.value.trim();

            if (!companyName) {
                alert("Please enter company name.");
                return;
            }

            const card = document.createElement("div");
            card.className = "company-card";

            const heading = document.createElement("h3");
            heading.textContent = companyName;

            const year = document.createElement("p");
            year.textContent = "Financial Year: " + (financialYear || "Not specified");

            const status = document.createElement("span");
            status.className = "status";
            status.textContent = "Not Synced";

            const button = document.createElement("button");
            button.className = "text-btn";
            button.textContent = "Manage";
            button.dataset.company = companyName;

            card.append(heading, year, status, button);
            companyGrid.appendChild(card);

            updateCompanyCount();

            companyForm.reset();
            closeModal(companyModal);

            alert("Company added successfully!");
        });
    }

    function updateCompanyCount() {
        const totalCompanies = document.getElementById("totalCompanies");

        if (totalCompanies && companyGrid) {
            totalCompanies.textContent =
                companyGrid.querySelectorAll(".company-card").length;
        }
    }

    // Manage Company Buttons
    companyGrid?.addEventListener("click", (event) => {
        const button = event.target.closest(".text-btn[data-company]");

        if (button) {
            alert("Managing company: " + button.dataset.company +
                "\n\nThis is a frontend demo.");
        }
    });

    // Refresh Companies
    document.getElementById("refreshCompanies")?.addEventListener("click", () => {
        updateCompanyCount();
        alert("Company list refreshed!");
    });

    updateCompanyCount();

    // =====================================
    // SYNC FUNCTIONS
    // =====================================

    function addSyncHistory(type, status) {

        if (!syncHistoryTable) return;

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = new Date().toLocaleString();

        const typeCell = document.createElement("td");
        typeCell.textContent = type;

        const statusCell = document.createElement("td");
        statusCell.textContent = status;

        row.append(dateCell, typeCell, statusCell);
        syncHistoryTable.prepend(row);
    }

    function simulateSync(type, button) {

        if (button) {
            button.disabled = true;
            button.textContent = "Syncing...";
        }

        setTimeout(() => {

            if (button) {
                button.disabled = false;
                button.textContent = "Sync";
            }

            addSyncHistory(type, "Demo Completed");

            const totalVouchers = document.getElementById("totalVouchers");

            if (totalVouchers && type.toLowerCase().includes("voucher")) {
                totalVouchers.textContent =
                    Number(totalVouchers.textContent || 0) + 1;
            }

            alert(type + " demo sync completed!\n\nNo real Tally data was transferred.");

        }, 1200);
    }

    // Sync All
    document.getElementById("syncAllBtn")?.addEventListener("click", (event) => {
        simulateSync("All Data", event.currentTarget);
    });

    // Individual Sync
    document.querySelectorAll(".sync-btn[data-sync]").forEach((button) => {

        button.addEventListener("click", () => {

            const syncType = button.dataset.sync;
            simulateSync(syncType, button);

        });

    });

    // =====================================
    // REPORTS
    // =====================================

    document.querySelectorAll(".report-btn[data-report]").forEach((button) => {

        button.addEventListener("click", () => {

            const reportName = button.dataset.report;

            alert(
                reportName + "\n\n" +
                "Report preview is a demo feature. " +
                "Real financial data requires Tally integration."
            );

        });

    });

    document.getElementById("reportPeriod")?.addEventListener("change", (event) => {
        alert("Report period selected: " + event.target.value);
    });

    // GST Details
    document.getElementById("gstDetailsBtn")?.addEventListener("click", () => {
        alert("GST Integration Settings\n\nThis feature will be connected with the backend later.");
    });

    // =====================================
    // INTEGRATION SETTINGS
    // =====================================

    const serverAddress = document.getElementById("serverAddress");
    const serverPort = document.getElementById("serverPort");
    const syncFrequency = document.getElementById("syncFrequency");
    const syncDirection = document.getElementById("syncDirection");

    function loadSettings() {

        const savedSettings = localStorage.getItem("zynxTallySettings");

        if (!savedSettings) return;

        const settings = JSON.parse(savedSettings);

        if (serverAddress) serverAddress.value = settings.serverAddress || "";
        if (serverPort) serverPort.value = settings.serverPort || "";
        if (syncFrequency) syncFrequency.value = settings.syncFrequency || "";
        if (syncDirection) syncDirection.value = settings.syncDirection || "";
    }

    document.getElementById("saveIntegrationSettings")?.addEventListener("click", () => {

        const settings = {
            serverAddress: serverAddress?.value || "",
            serverPort: serverPort?.value || "",
            syncFrequency: syncFrequency?.value || "",
            syncDirection: syncDirection?.value || ""
        };

        localStorage.setItem("zynxTallySettings", JSON.stringify(settings));

        alert("Integration settings saved successfully!");
    });

    document.getElementById("resetIntegrationSettings")?.addEventListener("click", () => {

        localStorage.removeItem("zynxTallySettings");

        if (serverAddress) serverAddress.value = "";
        if (serverPort) serverPort.value = "";
        if (syncFrequency) syncFrequency.selectedIndex = 0;
        if (syncDirection) syncDirection.selectedIndex = 0;

        alert("Integration settings reset!");
    });

    loadSettings();

    // =====================================
    // OTHER BUTTONS
    // =====================================

    document.getElementById("notificationBtn")?.addEventListener("click", () => {
        alert("You have no new notifications.");
    });

    document.getElementById("settingsBtn")?.addEventListener("click", () => {
        document.getElementById("saveIntegrationSettings")?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    document.getElementById("documentationBtn")?.addEventListener("click", () => {
        alert("ZYNX Tally Integration Documentation\n\nDocumentation will be available soon.");
    });

    document.getElementById("viewAllActivity")?.addEventListener("click", () => {
        syncHistoryTable?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

});