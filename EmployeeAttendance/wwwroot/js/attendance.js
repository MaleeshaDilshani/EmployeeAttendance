let selectedDate = "";
let selectedEmp = "";

function loadCalendar() {
    const empId = document.getElementById("empSelect").value;
    const monthVal = document.getElementById("monthSelect").value;

    if (!empId || !monthVal) {
        alert("Select employee and month");
        return;
    }

    const [year, month] = monthVal.split("-");
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstDay = new Date(year, month - 1, 1).getDay(); // Sunday=0

    fetch(`/Attendance/GetMonthly?employeeId=${empId}&month=${month}&year=${year}`)
        .then(res => res.json())
        .then(data => {

            const attendanceMap = {};
            data.forEach(a => {
                if (a.Date) {
                    const key = a.Date.substring(0, 10);
                    attendanceMap[key] = a.IsPresent;
                }
            });

            const tbody = document.getElementById("calendarBody");
            tbody.innerHTML = "";

            let tr = document.createElement("tr");
            let emptyCells = (firstDay === 0 ? 6 : firstDay - 1);

            // Empty cells before first day
            for (let i = 0; i < emptyCells; i++) {
                const td = document.createElement("td");
                td.style.height = "100px";
                tr.appendChild(td);
            }

            for (let d = 1; d <= daysInMonth; d++) {
                const dateStr = `${year}-${month.padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const td = document.createElement("td");

                td.style.height = "100px";
                td.style.border = "1px solid #ddd";
                td.style.textAlign = "center";
                td.style.verticalAlign = "middle";
                td.style.cursor = "pointer";
                td.style.position = "relative";
                td.style.fontWeight = "bold";

                let color = "#f0f0f0";
                let label = "";

                if (attendanceMap[dateStr] === true) {
                    color = "darkgreen";
                    label = "P";
                } else if (attendanceMap[dateStr] === false) {
                    color = "darkred";
                    label = "A";
                }

                td.innerHTML = `
                    <div>${d}</div>
                    <div class="att-line" style="
                        position:absolute;
                        bottom:0;
                        left:0;
                        width:100%;
                        height:18px;
                        background-color:${color};
                        color:white;
                        font-size:11px;
                        line-height:18px;
                        font-weight:bold;
                    ">${label}</div>
                `;

                // CLICK  OPEN MODAL
                td.addEventListener("click", function () {
                    selectedDate = dateStr;
                    selectedEmp = empId;

                    document.getElementById("modalEmpName").innerText =
                        "Employee: " + document.getElementById("empSelect").selectedOptions[0].text;

                    document.getElementById("modalDate").innerText =
                        "Date: " + dateStr;

                    const modal = new bootstrap.Modal(document.getElementById('attModal'));
                    modal.show();
                });

                tr.appendChild(td);

                if ((emptyCells + d) % 7 === 0) {
                    tbody.appendChild(tr);
                    tr = document.createElement("tr");
                }
            }

            if (tr.children.length > 0) tbody.appendChild(tr);
        });
}

// Modal buttons
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("btnPresent").onclick = function () {
        saveAttendance(true);
    };

    document.getElementById("btnAbsent").onclick = function () {
        saveAttendance(false);
    };

});

function saveAttendance(isPresent) {
    fetch('/Attendance/Mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `employeeId=${selectedEmp}&date=${selectedDate}&isPresent=${isPresent}`
    })
        .then(res => res.json())
        .then(() => {
            // Update UI without refresh
            const cell = document.querySelector(`[data-date='${selectedDate}']`);
            if (cell) {
                const indicator = cell.querySelector(".att-line");
                indicator.style.backgroundColor = isPresent ? "darkgreen" : "darkred";
                indicator.textContent = isPresent ? "P" : "A";
            }

            // Close modal
            const modalEl = document.getElementById('attModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        });

}
