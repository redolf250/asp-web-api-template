using System.ComponentModel.DataAnnotations.Schema;

namespace MyApp.EntityModels;

[Table("AspNetRoleClaims")]
public class AspNetRoleClaim
{
    public int Id { get; set; }
    public string RoleId { get; set; } = null!;
    public string? ClaimType { get; set; }
    public string? ClaimValue { get; set; }

    public virtual AspNetRole AspNetRole { get; set; } = null!;
}