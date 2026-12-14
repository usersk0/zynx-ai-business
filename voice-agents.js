/* =========================================
   ZYNX AI VOICE AGENTS - CORRECTED JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".voice-sidebar");

    const createAgentBtn = document.getElementById("createAgentBtn");
    const agentModal = document.getElementById("agentModal");
    const closeAgentModal = document.getElementById("closeAgentModal");
    const cancelAgent = document.getElementById("cancelAgent");
    const agentForm = document.getElementById("agentForm");

    const agentsGrid = document.getElementById("agentsGrid");
    const agentFilter = document.getElementById("agentFilter");
    const totalAgents = document.getElementById("totalAgents");

    const callHistoryTable = document.getElementById("callHistoryTable");
    const exportCalls = document.getElementById("exportCalls");

    // INITIAL AGENTS
    let agents = [
        {
            id: 1,
            name: "Sales Assistant",
            purpose: "Sales",
            description: "Handles customer enquiries and helps generate sales leads.",
            language: "English",
            status: "Active",
            icon: "💼"
        },
        {
            id: 2,
            name: "Customer Support",
            purpose: "Support",
            description: "Provides customer support and resolves common queries.",
            language: "Hindi",
            status: "Active",
            icon: "🎧"
        },
        {
            id: 3,
            name: "Appointment Manager",
            purpose: "Appointments",
            description: "Schedules appointments and sends customer reminders.",
            language: "English",
            status: "Inactive",
            icon: "📅"
        }
    ];

    // MOBILE SIDEBAR
    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", function (event) {
            if (
                window.innerWidth <= 800 &&
                sidebar.classList.contains("open") &&
                !sidebar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                sidebar.classList.remove("open");
            }
        });
    }

    // OPEN MODAL
    function openModal() {
        if (agentModal) {
            agentModal.classList.add("show");
        }
    }

    // CLOSE MODAL
    function closeModal() {
        if (agentModal) {
            agentModal.classList.remove("show");
        }
    }

    if (createAgentBtn) {
        createAgentBtn.addEventListener("click", openModal);
    }

    if (closeAgentModal) {
        closeAgentModal.addEventListener("click", closeModal);
    }

    if (cancelAgent) {
        cancelAgent.addEventListener("click", closeModal);
    }

    if (agentModal) {
        agentModal.addEventListener("click", function (event) {
            if (event.target === agentModal) {
                closeModal();
            }
        });
    }

    // CLOSE MODAL WITH ESCAPE
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // HTML ESCAPE
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    // RENDER AGENTS
    function renderAgents() {

        if (!agentsGrid) return;

        agentsGrid.innerHTML = "";

        const filterValue = agentFilter ? agentFilter.value : "All";

        const filteredAgents = agents.filter(function (agent) {
            if (filterValue === "All") return true;
            return agent.status === filterValue;
        });

        if (totalAgents) {
            totalAgents.textContent = agents.length;
        }

        if (filteredAgents.length === 0) {
            agentsGrid.innerHTML = `
                <div style="padding:25px; color:#7b8798;">
                    <h3>No Agents Found</h3>
                    <p>Create a new AI voice agent to get started.</p>
                </div>
            `;
            return;
        }

        filteredAgents.forEach(function (agent) {

            const statusClass =
                agent.status === "Active"
                    ? "active-status"
                    : "inactive-status";

            const card = document.createElement("div");
            card.className = "agent-card";

            card.innerHTML = `
                <div class="agent-card-top">

                    <div class="agent-avatar purple">
                        ${escapeHTML(agent.icon)}
                    </div>

                    <span class="agent-status ${statusClass}">
                        <span></span>
                        ${escapeHTML(agent.status)}
                    </span>

                </div>

                <h3>${escapeHTML(agent.name)}</h3>

                <p class="agent-description">
                    ${escapeHTML(agent.description)}
                </p>

                <div class="agent-details">

                    <div>
                        <span>Language</span>
                        <strong>${escapeHTML(agent.language)}</strong>
                    </div>

                    <div>
                        <span>Purpose</span>
                        <strong>${escapeHTML(agent.purpose)}</strong>
                    </div>

                </div>

                <div class="agent-footer">

                    <span class="agent-type">
                        Agent #${agent.id}
                    </span>

                    <div class="agent-actions">

                        <button class="agent-action"
                            data-action="toggle"
                            data-id="${agent.id}"
                            title="${agent.status === "Active" ? "Pause Agent" : "Activate Agent"}">
                            ${agent.status === "Active" ? "⏸" : "▶"}
                        </button>

                        <button class="agent-action"
                            data-action="delete"
                            data-id="${agent.id}"
                            title="Delete Agent">
                            🗑
                        </button>

                    </div>

                </div>
            `;

            agentsGrid.appendChild(card);
        });
    }

    // FILTER AGENTS
    if (agentFilter) {
        agentFilter.addEventListener("change", renderAgents);
    }

    // CREATE NEW AGENT
    if (agentForm) {

        agentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("agentName")?.value.trim();
            const purpose = document.getElementById("agentPurpose")?.value;
            const description = document.getElementById("agentDescription")?.value.trim();
            const language = document.getElementById("agentLanguage")?.value;

            if (!name || !purpose || !description || !language) {
                alert("Please fill all required fields.");
                return;
            }

            const newAgent = {
                id: Date.now(),
                name: name,
                purpose: purpose,
                description: description,
                language: language,
                status: "Active",
                icon: "🤖"
            };

            agents.push(newAgent);

            renderAgents();

            agentForm.reset();
            closeModal();

            if (agentFilter) {
                agentFilter.value = "All";
            }

            alert("AI Voice Agent created successfully!");
        });
    }

    // AGENT ACTIONS
    if (agentsGrid) {

        agentsGrid.addEventListener("click", function (event) {

            const button = event.target.closest("button[data-action]");

            if (!button) return;

            const agentId = Number(button.dataset.id);
            const action = button.dataset.action;

            const agent = agents.find(function (item) {
                return item.id === agentId;
            });

            if (!agent) return;

            if (action === "toggle") {

                agent.status =
                    agent.status === "Active"
                        ? "Inactive"
                        : "Active";

                renderAgents();
            }

            if (action === "delete") {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this agent?"
                );

                if (confirmDelete) {
                    agents = agents.filter(function (item) {
                        return item.id !== agentId;
                    });

                    renderAgents();
                }
            }
        });
    }

    // CALL HISTORY SEARCH
    const searchInput = document.querySelector(
        'input[placeholder*="Search"], input[type="search"]'
    );

    if (searchInput && callHistoryTable) {

        searchInput.addEventListener("input", function () {

            const searchValue = searchInput.value.toLowerCase();
            const rows = callHistoryTable.querySelectorAll("tr");

            rows.forEach(function (row) {

                const rowText = row.textContent.toLowerCase();

                row.style.display =
                    rowText.includes(searchValue) ? "" : "none";
            });
        });
    }

    // EXPORT CALL HISTORY CSV
    if (exportCalls && callHistoryTable) {

        exportCalls.addEventListener("click", function () {

            const rows = callHistoryTable.querySelectorAll("tr");

            if (rows.length <= 1) {
                alert("No call history available to export.");
                return;
            }

            const csvData = [];

            rows.forEach(function (row) {

                if (row.style.display === "none") return;

                const cells = row.querySelectorAll("th, td");

                const rowData = Array.from(cells).map(function (cell) {
                    return '"' + cell.innerText.replace(/"/g, '""') + '"';
                });

                csvData.push(rowData.join(","));
            });

            const blob = new Blob(
                [csvData.join("\n")],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "ZYNX-Voice-Call-History.csv";

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(url);
        });
    }

    // VOICE SETTINGS
    const saveVoiceSettings = document.getElementById("saveVoiceSettings");

    const voiceLanguage = document.getElementById("voiceLanguage");
    const voiceType = document.getElementById("voiceType");
    const speakingStyle = document.getElementById("speakingStyle");
    const responseSpeed = document.getElementById("responseSpeed");

    // LOAD SAVED SETTINGS
    function loadVoiceSettings() {

        try {
            const savedSettings = localStorage.getItem("zynxVoiceSettings");

            if (!savedSettings) return;

            const settings = JSON.parse(savedSettings);

            if (voiceLanguage) voiceLanguage.value = settings.language || "";
            if (voiceType) voiceType.value = settings.voice || "";
            if (speakingStyle) speakingStyle.value = settings.style || "";
            if (responseSpeed) responseSpeed.value = settings.speed || "";

        } catch (error) {
            console.error("Unable to load voice settings:", error);
        }
    }

    // SAVE SETTINGS
    if (saveVoiceSettings) {

        saveVoiceSettings.addEventListener("click", function () {

            const settings = {
                language: voiceLanguage ? voiceLanguage.value : "",
                voice: voiceType ? voiceType.value : "",
                style: speakingStyle ? speakingStyle.value : "",
                speed: responseSpeed ? responseSpeed.value : ""
            };

            localStorage.setItem(
                "zynxVoiceSettings",
                JSON.stringify(settings)
            );

            alert("Voice settings saved successfully!");
        });
    }

    // VIEW LIVE CALLS
    const viewLiveCalls = document.getElementById("viewLiveCalls");

    if (viewLiveCalls) {

        viewLiveCalls.addEventListener("click", function () {

            const liveCallsSection = document.getElementById("liveCalls");

            if (liveCallsSection) {
                liveCallsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            } else {
                alert("Live calls section is not available.");
            }
        });
    }

    // NOTIFICATION BUTTON
    const notificationBtn = document.getElementById("notificationBtn");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", function () {
            alert("You are all caught up! No new notifications.");
        });
    }

    // SETTINGS BUTTON
    const settingsBtn = document.getElementById("settingsBtn");

    if (settingsBtn) {
        settingsBtn.addEventListener("click", function () {
            const settingsSection = document.getElementById("voiceSettings");

            if (settingsSection) {
                settingsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            } else {
                alert("Voice settings section is not available.");
            }
        });
    }

    // DOCUMENTATION BUTTON
    const documentationBtn = document.getElementById("documentationBtn");

    if (documentationBtn) {
        documentationBtn.addEventListener("click", function () {
            alert("ZYNX AI Voice Agents documentation is coming soon.");
        });
    }

    // INITIALISE
    renderAgents();
    loadVoiceSettings();

});