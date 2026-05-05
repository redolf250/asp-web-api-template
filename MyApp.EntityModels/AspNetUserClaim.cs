using System.ComponentModel.DataAnnotations.Schema;

namespace MyApp.EntityModels;

[Table("AspNetUserClaims")]
public class AspNetUserClaim
{
    public int Id { get; set; }
    public string UserId { get; set; } = null!;
    public string? ClaimType { get; set; }
    public string? ClaimValue { get; set; }

    public virtual AspNetUser? AspNetUsers { get; set; } = null!;
}