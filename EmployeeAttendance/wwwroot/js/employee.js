document.addEventListener("DOMContentLoaded", function () {
    loadEmployees();
});

function loadEmployees() {
    fetch('/Employee/GetEmployees')
        .then(res => res.json())
        .then(data => {
            let tbody = document.getElementById("empTableBody");
            tbody.innerHTML = "";

            data.forEach(emp => {
                let row = `
                <tr>
                    <td>${emp.id}</td>
                    <td>${emp.fullName}</td>
                    <td>${emp.department}</td>
                    <td>${emp.email}</td>
                    <td>${emp.phone}</td>
                    <td>${emp.isActive ? "Active" : "Inactive"}</td>
                    <td>
                        <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})">
                            Delete
                        </button>
                    </td>
                </tr>
                `;
                tbody.innerHTML += row;
            });
        });
}

function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    fetch('/Employee/AjaxDelete?id=' + id, {
        method: 'POST'
    })
        .then(res => res.json())
        .then(result => {
            if (result.success) {
                loadEmployees(); // reload table
            } else {
                alert("Delete failed");
            }
        });
}
