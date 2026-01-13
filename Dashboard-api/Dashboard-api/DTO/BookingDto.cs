namespace Dashboard_api.DTO
{
    public class BookingDto
    {
        public int Id { get; set; }

        public int CustomerId { get; set; }
        public string Username { get; set; }
        public string Phone { get; set; }
        public int ServiceId { get; set; }

        public DateTime BookingDate { get; set; }

        public string ServiceName { get; set; }
        public decimal Rate { get; set; }
        public string Status { get; set; }
    }
    public class CreateBookingDto
    {
        public int CustomerId { get; set; }
        public int ServiceId { get; set; }
        public DateTime BookingDate { get; set; } 
    }
}
