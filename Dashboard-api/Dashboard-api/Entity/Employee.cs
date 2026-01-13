using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Dashboard_api.Entity
{
    public class Employee
    {
        public int Id { get; set; }
        public string Username { get; set; }
        public string Password { get; set; } 
        public string Role { get; set; }
        public bool IsActive { get; set; }
    }

    public class EmployeeConfiguration : IEntityTypeConfiguration<Employee>
    {
        public void Configure(EntityTypeBuilder<Employee> builder)
        {
            builder.HasKey(u => u.Id);
            builder.Property(u => u.Id)
                   .ValueGeneratedOnAdd();
            builder.Property(u =>u.Username).HasColumnType("Varchar(50)").IsRequired();
            builder.Property(u => u.Password).HasColumnType("Varchar(20)").IsRequired();
        }
    }       
}
