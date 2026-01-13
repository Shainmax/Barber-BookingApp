using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Dashboard_api.Entity
{
    public class Service
    {
        public int Id { get; set; }
        public string nm { get; set; }
        public decimal rate { get; set; }

    }

    public class ServiceConfiguration : IEntityTypeConfiguration<Service>
    {
        public void Configure(EntityTypeBuilder<Service> builder) { 

            builder.Property(u => u.Id).ValueGeneratedOnAdd().IsRequired();
            builder.Property(u => u.nm).HasColumnType("varchar(100)").IsRequired();
            builder.Property(u => u.rate).HasPrecision(18, 2).IsRequired();

        }

      
    }
}
