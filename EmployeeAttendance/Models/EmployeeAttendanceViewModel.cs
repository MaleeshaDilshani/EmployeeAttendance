using System.Collections.Generic;

namespace EmployeeAttendance.Models
{
    public class EmployeeAttendanceViewModel
    {
        public Employee Employee { get; set; } = null!;
        public List<bool?> AttendanceStatus { get; set; } = new List<bool?>();
    }
}

