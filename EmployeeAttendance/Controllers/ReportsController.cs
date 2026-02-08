using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeAttendance.Models;

namespace EmployeeAttendance.Controllers
{
    public class ReportsController : Controller
    {
        private readonly AppDbContext _context;

        public ReportsController(AppDbContext context)
        {
            _context = context;
        }

        // Monthly Summary page
        public IActionResult MonthlySummary()
        {
            return View();
        }

        // API  get monthly summary
        [HttpGet]
        public async Task<IActionResult> GetMonthlySummary(int month, int year)
        {
            var start = new DateTime(year, month, 1);
            var end = start.AddMonths(1);

            var employees = await _context.Employees.ToListAsync();
            var attendances = await _context.Attendances
                .Where(a => a.Date >= start && a.Date < end)
                .ToListAsync();

            var result = employees.Select(emp =>
            {
                var empAtt = attendances.Where(a => a.EmployeeId == emp.Id).ToList();

                int present = empAtt.Count(a => a.IsPresent);
                int absent = empAtt.Count(a => !a.IsPresent);
                int workingDays = empAtt.Count;

                return new
                {
                    EmployeeId = emp.Id,
                    Name = emp.FullName,
                    WorkingDays = workingDays,
                    PresentDays = present,
                    AbsentDays = absent,
                    Percentage = workingDays == 0 ? 0 : (present * 100 / workingDays)
                };
            }).ToList();

            return Json(result);
        }

        // Employee Detail page
        public IActionResult EmployeeDetail(int employeeId, int month, int year)
        {
            var start = new DateTime(year, month, 1);
            var end = start.AddMonths(1);

            var attendances = _context.Attendances
                .Where(a => a.EmployeeId == employeeId && a.Date >= start && a.Date < end)
                .OrderBy(a => a.Date)
                .ToList();

            var employee = _context.Employees.FirstOrDefault(e => e.Id == employeeId);
            ViewBag.EmployeeName = employee?.FullName;
            ViewBag.Month = month;
            ViewBag.Year = year;

            return View(attendances);
        }
    }
}
