document.getElementById("loadSummaryBtn").addEventListener("click", loadMonthlySummary);


function loadMonthlySummary() {
    const month = document.getElementById("monthSelect").value;
    const year = document.getElementById("yearSelect").value;

    if (!month || !year) {
        alert("Select month and year");
        return;
    }

    fetch(`/Reports/GetMonthlySummary?month=${month}&year=${year}`)
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById("summaryBody");
            tbody.innerHTML = "";

            data.forEach(emp => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${emp.Name}</td>
                    <td>${emp.WorkingDays}</td>
                    <td class="text-success fw-bold">${emp.PresentDays}</td>
                    <td class="text-danger fw-bold">${emp.AbsentDays}</td>
                    <td>${emp.Percentage}%</td>
                    <td>
                        <button class="btn btn-sm btn-info viewBtn">View</button>
                    </td>
                    
                       

                    
                `;
                tbody.appendChild(tr);

                // Add click listener for view
                tr.querySelector(".viewBtn").addEventListener("click", () => {
                    window.location.href = `/Reports/EmployeeDetail?employeeId=${emp.EmployeeId}&month=${month}&year=${year}`;
                });
            });
        })
        .catch(err => {
            console.error("Error:", err);
            alert("Failed to load summary");
        });
}
