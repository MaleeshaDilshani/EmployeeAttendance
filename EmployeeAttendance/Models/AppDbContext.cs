
using Microsoft.EntityFrameworkCore;

namespace EmployeeAttendance.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        // Existing table
        public DbSet<Employee> Employees { get; set; }

        // Add this for Attendance table
        public DbSet<Attendance> Attendances { get; set; } 


    }
}

