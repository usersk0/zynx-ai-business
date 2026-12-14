/* =========================================
   ZYNX ERP - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // LUCIDE ICONS
    if (window.lucide) {
        lucide.createIcons();
    }


    // =====================================
    // MOBILE SIDEBAR TOGGLE
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".erp-sidebar");

    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", function (event) {

            if (
                window.innerWidth <= 768 &&
                !sidebar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                sidebar.classList.remove("open");
            }

        });

    }


    // =====================================
    // ADD PRODUCT
    // =====================================

    const addProductBtn = document.getElementById("addProduct");
    const inventoryTable = document.getElementById("inventoryTable");

    if (addProductBtn && inventoryTable) {

        addProductBtn.addEventListener("click", function () {

            const productName = prompt("Enter Product Name:");

            if (!productName || !productName.trim()) {
                return;
            }

            const sku = prompt("Enter Product SKU:");

            if (!sku || !sku.trim()) {
                return;
            }

            const category = prompt("Enter Product Category:");

            if (!category || !category.trim()) {
                return;
            }

            const stock = Number(prompt("Enter Stock Quantity:"));

            if (!Number.isInteger(stock) || stock < 0) {
                alert("Please enter a valid stock quantity.");
                return;
            }

            const price = Number(prompt("Enter Product Price:"));

            if (!Number.isFinite(price) || price < 0) {
                alert("Please enter a valid price.");
                return;
            }

            let status = "In Stock";
            let statusClass = "in-stock";

            if (stock === 0) {
                status = "Out of Stock";
                statusClass = "out-stock";
            } else if (stock <= 10) {
                status = "Low Stock";
                statusClass = "low-stock";
            }

            const row = document.createElement("tr");

            const values = [
                productName.trim(),
                sku.trim(),
                category.trim(),
                stock + " Units",
                "₹" + price.toLocaleString("en-IN")
            ];

            values.forEach(function (value) {
                const cell = document.createElement("td");

                if (value === values[0]) {
                    const strong = document.createElement("strong");
                    strong.textContent = value;
                    cell.appendChild(strong);
                } else {
                    cell.textContent = value;
                }

                row.appendChild(cell);
            });

            const statusCell = document.createElement("td");
            const badge = document.createElement("span");

            badge.className = "badge " + statusClass;
            badge.textContent = status;

            statusCell.appendChild(badge);
            row.appendChild(statusCell);

            inventoryTable.appendChild(row);

            alert("Product added successfully!");

            refreshIcons();

        });

    }


    // =====================================
    // CREATE ORDER
    // =====================================

    const createOrderBtn = document.getElementById("createOrder");

    if (createOrderBtn) {

        createOrderBtn.addEventListener("click", function () {

            const customer = prompt("Enter Customer Name:");

            if (!customer || !customer.trim()) {
                return;
            }

            const amount = Number(prompt("Enter Order Amount:"));

            if (!Number.isFinite(amount) || amount <= 0) {
                alert("Please enter a valid order amount.");
                return;
            }

            const orderId = "SO-" + Date.now().toString().slice(-6);

            alert(
                "Order Created Successfully!\n\n" +
                "Order ID: " + orderId +
                "\nCustomer: " + customer +
                "\nAmount: ₹" + amount.toLocaleString("en-IN")
            );

        });

    }


    // =====================================
    // EXPORT REPORT
    // =====================================

    const exportReportBtn = document.getElementById("exportReport");

    if (exportReportBtn) {

        exportReportBtn.addEventListener("click", function () {

            const rows = [
                ["Product", "SKU", "Category", "Stock", "Price", "Status"]
            ];

            const tableRows = inventoryTable
                ? inventoryTable.querySelectorAll("tr")
                : [];

            tableRows.forEach(function (row) {

                const cells = row.querySelectorAll("td");

                const rowData = Array.from(cells).map(function (cell) {
                    return cell.innerText.trim();
                });

                if (rowData.length) {
                    rows.push(rowData);
                }

            });

            const csvContent = rows.map(function (row) {

                return row.map(function (value) {
                    return '"' + value.replace(/"/g, '""') + '"';
                }).join(",");

            }).join("\n");

            const blob = new Blob(
                ["\uFEFF" + csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "ZYNX_ERP_Inventory_Report.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

            alert("Inventory report exported successfully!");

        });

    }


    // =====================================
    // SEARCH FUNCTIONALITY
    // =====================================

    const searchInput = document.querySelector(".search-box input");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase().trim();

            const rows = document.querySelectorAll(
                "#inventoryTable tr"
            );

            rows.forEach(function (row) {

                const rowText = row.innerText.toLowerCase();

                row.style.display = rowText.includes(searchValue)
                    ? ""
                    : "none";

            });

        });

    }


    // =====================================
    // AI ASSISTANT
    // =====================================

    const askAI = document.getElementById("askAI");

    if (askAI) {

        askAI.addEventListener("click", function () {

            const question = prompt(
                "Welcome to ZYNX AI Assistant!\n\n" +
                "Ask your business question:"
            );

            if (!question || !question.trim()) {
                return;
            }

            alert(
                "ZYNX AI Assistant\n\n" +
                "Your question:\n" + question +
                "\n\nThis is a demo interaction. " +
                "Real AI responses will be connected later."
            );

        });

    }


    // =====================================
    // DATE FILTER
    // =====================================

    const dateFilter = document.getElementById("dateFilter");

    if (dateFilter) {

        dateFilter.addEventListener("change", function () {

            alert(
                "You selected: " +
                this.options[this.selectedIndex].text +
                "\n\nLive financial data filtering will be connected later."
            );

        });

    }


    // =====================================
    // REPORT BUTTONS
    // =====================================

    const reportButtons = document.querySelectorAll(
        ".report-card"
    );

    reportButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const reportName = this.dataset.report;

            alert(
                reportName +
                "\n\nReport module selected. " +
                "Detailed report generation will be added later."
            );

        });

    });


    // =====================================
    // PURCHASES AND SALES
    // =====================================

    const viewPurchases = document.getElementById("viewPurchases");
    const viewSales = document.getElementById("viewSales");

    if (viewPurchases) {

        viewPurchases.addEventListener("click", function () {
            alert("Purchase Management module selected.");
        });

    }

    if (viewSales) {

        viewSales.addEventListener("click", function () {
            alert("Sales Management module selected.");
        });

    }


    // =====================================
    // WAREHOUSE
    // =====================================

    const manageWarehouse = document.getElementById("manageWarehouse");

    if (manageWarehouse) {

        manageWarehouse.addEventListener("click", function () {
            alert("Warehouse Management module selected.");
        });

    }


    // =====================================
    // NOTIFICATIONS
    // =====================================

    const notificationBtn = document.getElementById("notificationBtn");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", function () {

            alert(
                "ZYNX Notifications\n\n" +
                "1. 5 products have low stock.\n" +
                "2. 2 purchase orders are pending.\n" +
                "3. New business report is available."
            );

        });

    }


    // =====================================
    // SETTINGS
    // =====================================

    const settingsBtn = document.getElementById("settingsBtn");

    if (settingsBtn) {

        settingsBtn.addEventListener("click", function () {
            alert("ERP Settings module will be available soon.");
        });

    }


    // =====================================
    // REVENUE MORE BUTTON
    // =====================================

    const revenueMore = document.getElementById("revenueMore");

    if (revenueMore) {

        revenueMore.addEventListener("click", function () {
            alert("Revenue Analytics selected.");
        });

    }


    // =====================================
    // REFRESH ICONS
    // =====================================

    function refreshIcons() {

        if (window.lucide) {
            lucide.createIcons();
        }

    }


    console.log("ZYNX ERP Dashboard Loaded Successfully!");

});