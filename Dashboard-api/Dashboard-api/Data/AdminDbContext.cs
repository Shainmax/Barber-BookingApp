using Dashboard_api.Entity;
using Microsoft.EntityFrameworkCore;

namespace Dashboard_api.Data
{
    public class AdminDbContext :DbContext
    {
        public AdminDbContext(DbContextOptions<AdminDbContext> options ) :base(options) 
        {
            
        }
        public DbSet<Customer> Customers { get; set; }


        public DbSet<Booking> Bookings { get; set; }
        public DbSet<BookingDetail> bookingsDetails { get; set; }
        public DbSet<Employee>  employees { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new EmployeeConfiguration());
            modelBuilder.ApplyConfiguration(new ServiceConfiguration());
            modelBuilder.ApplyConfiguration(new BookingConfiguration());
        }

        public DbSet<Service> Services { get; set; }
    }
}
