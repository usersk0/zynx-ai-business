/* =====================================
   ZYNX HRMS - JAVASCRIPT
===================================== */

// INITIAL EMPLOYEE DATA

let employees = [
    {
        id: "EMP001",
        name: "Rahul Kumar",
        email: "rahul@example.com",
        department: "Engineering",
        designation: "Software Developer",
        status: "Active",
        joining: "2024-01-12"
    },
    {
        id: "EMP002",
        name: "Anjali Sharma",
        email: "anjali@example.com",
        department: "Human Resources",
        designation: "HR Manager",
        status: "Active",
        joining: "2023-03-08"
    },
    {
        id: "EMP003",
        name: "Amit Mehta",
        email: "amit@example.com",
        department: "Finance",
        designation: "Accountant",
        status: "On Leave",
        joining: "2023-06-21"
    },
    {
        id: "EMP004",
        name: "Priya Singh",
        email: "priya@example.com",
        department: "Marketing",
        designation: "Marketing Executive",
        status: "Active",
        joining: "2024-08-15"
    }
];


// =====================================
// ELEMENTS
// =====================================

const employeeModal = document.getElementById("employeeModal");
const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const closeEmployeeModal = document.getElementById("closeEmployeeModal");
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const totalEmployees = document.getElementById("totalEmployees");


// =====================================
// ADD EMPLOYEE MODAL
// =====================================

addEmployeeBtn.addEventListener("click", function () {
    employeeModal.classList.add("show");
});

closeEmployeeModal.addEventListener("click", function () {
    employeeModal.classList.remove("show");
});

employeeModal.addEventListener("click", function (event) {
    if (event.target === employeeModal) {
        employeeModal.classList.remove("show");
    }
});


// =====================================
// DISPLAY EMPLOYEES
// =====================================

function displayEmployees() {

    employeeTable.innerHTML = "";

    employees.forEach(function (employee) {

        const initials = employee.name
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const formattedDate = new Date(
            employee.joining + "T00:00:00"
        ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

        const statusClass = employee.status === "Active"
            ? "active"
            : "leave";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="hrms-employee">
                    <div class="hrms-employee-avatar purple">
                        ${initials}
                    </div>
                    <div>
                        <strong>${escapeHTML(employee.name)}</strong>
                        <small>${escapeHTML(employee.id)}</small>
                    </div>
                </div>
            </td>

            <td>${escapeHTML(employee.department)}</td>

            <td>${escapeHTML(employee.designation)}</td>

            <td>
                <span class="hrms-status ${statusClass}">
                    ${escapeHTML(employee.status)}
                </span>
            </td>

            <td>${formattedDate}</td>
        `;

        employeeTable.appendChild(row);
    });

    totalEmployees.textContent = employees.length + 244;
}


// =====================================
// SAFE HTML TEXT
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// =====================================
// SAVE NEW EMPLOYEE
// =====================================

employeeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("employeeName").value.trim();
    const email = document.getElementById("employeeEmail").value.trim();
    const department = document.getElementById("employeeDepartment").value;
    const designation = document.getElementById("employeeDesignation").value.trim();
    const joining = document.getElementById("joiningDate").value;

    if (!name || !email || !department || !designation || !joining) {
        alert("Please fill all employee details.");
        return;
    }

    const newEmployee = {
        id: "EMP" + String(Date.now()).slice(-6),
        name: name,
        email: email,
        department: department,
        designation: designation,
        status: "Active",
        joining: joining
    };

    employees.push(newEmployee);

    displayEmployees();

    employeeForm.reset();

    employeeModal.classList.remove("show");

    alert("Employee added successfully!");

});


// =====================================
// LEAVE APPROVAL
// =====================================

document.querySelectorAll(".approve-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const leaveItem = button.closest(".hrms-leave-item");

        const employeeName = leaveItem
            .querySelector(".hrms-leave-details strong")
            .textContent;

        const confirmApproval = confirm(
            "Approve leave request for " + employeeName + "?"
        );

        if (confirmApproval) {

            leaveItem.remove();

            alert(employeeName + "'s leave has been approved.");

        }

    });

});


// =====================================
// LEAVE REJECTION
// =====================================

document.querySelectorAll(".reject-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const leaveItem = button.closest(".hrms-leave-item");

        const employeeName = leaveItem
            .querySelector(".hrms-leave-details strong")
            .textContent;

        const confirmRejection = confirm(
            "Reject leave request for " + employeeName + "?"
        );

        if (confirmRejection) {

            leaveItem.remove();

            alert(employeeName + "'s leave request has been rejected.");

        }

    });

});


// =====================================
// EXPORT EMPLOYEE DATA
// =====================================

document.getElementById("exportEmployees").addEventListener("click", function () {

    const headers = [
        "Employee ID",
        "Name",
        "Email",
        "Department",
        "Designation",
        "Status",
        "Joining Date"
    ];

    const rows = employees.map(employee => [
        employee.id,
        employee.name,
        employee.email,
        employee.department,
        employee.designation,
        employee.status,
        employee.joining
    ]);

    const csvContent = [headers, ...rows]
        .map(row => row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(","))
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "ZYNX_HRMS_Employees.csv";

    link.click();

    URL.revokeObjectURL(link.href);

});


// =====================================
// AI HR ASSISTANT
// =====================================

function openAIAssistant() {

    alert(
        "ZYNX AI HR ASSISTANT\n\n" +
        "Your HR assistant is ready!\n\n" +
        "Available insights:\n" +
        "• Workforce overview\n" +
        "• Attendance analysis\n" +
        "• Employee management\n" +
        "• HR recommendations\n\n" +
        "Note: This is currently a demo assistant."
    );

}

document.getElementById("aiAssistantBtn")
    .addEventListener("click", openAIAssistant);

document.getElementById("viewInsights")
    .addEventListener("click", openAIAssistant);


// =====================================
// OTHER DASHBOARD BUTTONS
// =====================================

document.getElementById("viewAllEmployees")
    .addEventListener("click", function () {

        document.getElementById("employees").scrollIntoView({
            behavior: "smooth"
        });

    });


document.getElementById("payrollBtn")
    .addEventListener("click", function () {

        alert("Payroll Management module will be developed in the next phase.");

    });


document.getElementById("recruitmentBtn")
    .addEventListener("click", function () {

        alert("Recruitment Management module will be developed in the next phase.");

    });


document.getElementById("performanceBtn")
    .addEventListener("click", function () {

        alert("Employee Performance module will be developed in the next phase.");

    });


// =====================================
// ATTENDANCE PERIOD
// =====================================

document.getElementById("attendancePeriod")
    .addEventListener("change", function (event) {

        if (event.target.value === "month") {

            alert("Monthly attendance report selected.");

        } else {

            alert("Weekly attendance report selected.");

        }

    });


// =====================================
// INITIALIZE DASHBOARD
// =====================================

displayEmployees();

console.log("ZYNX HRMS JavaScript Loaded Successfully!");