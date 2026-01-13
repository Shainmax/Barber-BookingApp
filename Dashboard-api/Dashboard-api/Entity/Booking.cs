using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Dashboard_api.Entity
{
    public class Booking
    {
        public int Id { get; set; }

        public int CustomerId { get; set; }
        public Customer Customer { get; set; }
        public int ServiceId { get; set; }
        public Service Service { get; set; }
        public DateTime BookingDate { get; set; }
        public decimal Rate { get; set; }
        public string Status { get; set; } 

      
       
    }



    public class BookingConfiguration : IEntityTypeConfiguration<Booking>
    {
        public void Configure(EntityTypeBuilder<Booking> builder)
        {
            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                   .ValueGeneratedOnAdd();

            builder.Property(x => x.Status)
                   .HasColumnType("varchar(20)")
                   .IsRequired();

            builder.HasOne(x => x.Customer)
                   .WithMany(x => x.Bookings)
                   .HasForeignKey(x => x.CustomerId);

            builder.HasOne(x => x.Service)
                   .WithMany()
                   .HasForeignKey(x => x.ServiceId);
        }
    }


}
