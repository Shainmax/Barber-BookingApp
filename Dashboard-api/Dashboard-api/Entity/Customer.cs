using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Dashboard_api.Entity
{
    public class Customer
    {
        public int Id { get; set; }
        public string Phone { get; set; }
        public string Username { get; set; }
        public string Password { get; set; } 
        public bool IsActive { get; set; }

        public ICollection<Booking> Bookings { get; set; }
    }


    public class CustomerConfiguration : IEntityTypeConfiguration<Customer>

    {
        public void Configure(EntityTypeBuilder<Customer> builder)
        {
            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                   .ValueGeneratedOnAdd();

            builder.Property(x => x.Username)
                   .HasColumnType("varchar(50)")
                   .IsRequired();

            builder.Property(x => x.Phone)
                   .HasColumnType("varchar(10)")
                   .IsRequired();

            builder.Property(x => x.Password)
                   .HasColumnType("varchar(50)")
                   .IsRequired();

            builder.Property(x => x.IsActive)
                   .IsRequired();
        }



    }

}
