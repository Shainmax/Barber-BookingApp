using Dashboard_api.Data;
using Dashboard_api.DTO;
using Dashboard_api.Entity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dashboard_api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeeController : ControllerBase
    {
        private readonly AdminDbContext _context;

        public EmployeeController(AdminDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<List<Employee>>> GetEmployees()
        {
            return await _context.employees.ToListAsync();
        }

        [HttpPost]
        public async Task<IActionResult> CreateEmployee([FromBody] EmployeeDto employee)
        {
            if (string.IsNullOrWhiteSpace(employee.Role))
                employee.Role = "Employee";

            var emp = new Employee
            {
                Username = employee.nm,
                Password = employee.password,
                Role = employee.Role,
                IsActive = true
            };

            _context.employees.Add(emp);
            await _context.SaveChangesAsync();

            return Ok(emp);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEmployee(int id, [FromBody] EmployeeDto employee)
        {
            var emp = await _context.employees.FindAsync(id);
            if (emp == null) return NotFound();

            emp.Username = employee.nm;

            // Only update password if provided
            if (!string.IsNullOrWhiteSpace(employee.password))
                emp.Password = employee.password;

            emp.Role = string.IsNullOrWhiteSpace(employee.Role) ? emp.Role : employee.Role;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Record Updated Successfully!" });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var emp = await _context.employees.FindAsync(id);
            if (emp == null) return NotFound("Employee not found");

            _context.employees.Remove(emp);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Record Deleted Successfully!" });
        }
    }
}
