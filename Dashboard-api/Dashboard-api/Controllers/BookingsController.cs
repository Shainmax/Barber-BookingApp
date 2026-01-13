using Dashboard_api.Data;
using Dashboard_api.DTO;
using Dashboard_api.Entity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dashboard_api.Controllers
{
    [ApiController]
    [Route("api/bookings")]
    public class BookingsController : ControllerBase
    {
        private readonly AdminDbContext _context;

        public BookingsController(AdminDbContext context)
        {
            _context = context;
        }

        // DELETE BOOKING
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBooking(int id)
        {
            var booking = await _context.Bookings.FindAsync(id);

            if (booking == null)
                return NotFound("Booking not found");

            _context.Bookings.Remove(booking);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Booking deleted successfully" });
        }

        // CANCEL BOOKING
        [HttpPut("cancel/{id}")]
        public async Task<IActionResult> CancelBooking(int id)
        {
            var booking = await _context.Bookings.FindAsync(id);

            if (booking == null)
                return NotFound("Booking not found");

            if (booking.Status == "Cancelled")
                return BadRequest("Booking already cancelled");

            booking.Status = "Cancelled";

            await _context.SaveChangesAsync();

            return Ok(new { message = "Booking cancelled successfully" });
        }


        [HttpPost]
        public async Task<IActionResult> CreateBooking(CreateBookingDto dto)
        {
            var service = await _context.Services.FindAsync(dto.ServiceId);
            if (service == null)
                return NotFound("Service not found");

            var booking = new Booking
            {
                CustomerId = dto.CustomerId,
                ServiceId = dto.ServiceId,
                BookingDate = dto.BookingDate,
                Rate = service.rate,
                Status = "Booked"
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return Ok(new { booking.Id });
        }

        [HttpPut("status/{id}")]
        public async Task<IActionResult> UpdateBookingStatus(int id, [FromBody] string status)
        {
            var booking = await _context.Bookings.FindAsync(id);

            if (booking == null)
                return NotFound("Booking not found");

            booking.Status = status;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Status updated" });
        }


        [HttpGet("customer/{customerId}")]
        public async Task<IActionResult> GetCustomerBookings(int customerId)
        {
            var data = await _context.Bookings
                .Where(b => b.CustomerId == customerId)
                .Include(b => b.Service)
                .Include(b=>b.Customer)
                .Select(b => new BookingDto
                {
                    Id = b.Id,
                    CustomerId = b.CustomerId,
                    ServiceId = b.ServiceId,
                    BookingDate = b.BookingDate,
                    ServiceName = b.Service.nm,
                    Rate = b.Rate,
                    Status = b.Status,
                    Username=b.Customer.Username,
                    Phone=b.Customer.Phone
                })
                .ToListAsync();

            return Ok(data);
        }
    }
}
