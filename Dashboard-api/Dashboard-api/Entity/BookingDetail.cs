using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Dashboard_api.Entity
{
    public class BookingDetail
    {
        public int Id { get; set; }
        public int ServiceId { get; set; }
        public decimal rate { get; set; }
    }

    public class BookingDetailConfiguration : IEntityTypeConfiguration<BookingDetail>
    {
        public void Configure ( EntityTypeBuilder<BookingDetail> builder)
        {
            builder.Property(u => u.Id).ValueGeneratedNever().IsRequired();
            builder.Property (u => u.ServiceId).IsRequired();
            builder.Property( u => u.rate).HasPrecision(10, 2).IsRequired();
        }
    }
}
