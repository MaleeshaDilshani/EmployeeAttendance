using EmployeeAttendance.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeAttendance.Controllers
{
    public class AttendanceController : Controller
    {
        private readonly AppDbContext _context;

        public AttendanceController(AppDbContext context)
        {
            _context = context;
        }

        // Load page
        public async Task<IActionResult> Index()
        {
            ViewBag.Employees = await _context.Employees.ToListAsync();
            return View();
        }

        // Get monthly attendance
        [HttpGet]
        public async Task<IActionResult> GetMonthly(int employeeId, int month, int year)
        {
            var start = new DateTime(year, month, 1);
            var end = start.AddMonths(1);

            var data = await _context.Attendances
                .Where(a => a.EmployeeId == employeeId &&
                            a.Date >= start && a.Date < end)
                .Select(a => new
                {
                    a.Date,
                    a.IsPresent
                })
                .ToListAsync();

            return Json(data);
        }

        // Mark attendance
        [HttpPost]
        public async Task<IActionResult> Mark(int employeeId, DateTime date, bool isPresent)
        {
            var record = await _context.Attendances
                .FirstOrDefaultAsync(a => a.EmployeeId == employeeId && a.Date == date);

            if (record == null)
            {
                var att = new Attendance
                {
                    EmployeeId = employeeId,
                    Date = date,
                    IsPresent = isPresent
                };
                _context.Attendances.Add(att);
            }
            else
            {
                record.IsPresent = isPresent;
                _context.Attendances.Update(record);
            }

            await _context.SaveChangesAsync();
            return Json(new { success = true });
        }
    }
}
