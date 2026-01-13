using Dashboard_api.Data;
using Dashboard_api.DTO;
using Dashboard_api.Entity;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dashboard_api.Controllers
{
    [ApiController]
    [Route("api/customers")]
    public class CustomersController : ControllerBase
    {
        private readonly AdminDbContext _context;

        public CustomersController(AdminDbContext context)
        {
            _context = context;
        }

        // REGISTER
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            if (await _context.Customers.AnyAsync(x => x.Username == dto.Username))
                return BadRequest("Username already exists");

            var customer = new Customer
            {
                Username = dto.Username,
                Phone = dto.Phone,
                Password = dto.Password, 
                IsActive = true
            };

            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();

            return Ok("Registration successful");
        }

        // LOGIN
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var customer = await _context.Customers
                .FirstOrDefaultAsync(x =>
                    x.Username == dto.Username &&
                    x.Password == dto.Password &&
                    x.IsActive);

            if (customer == null)
                return Unauthorized("Invalid username or password");

            return Ok(customer); 
        }
    }

}
