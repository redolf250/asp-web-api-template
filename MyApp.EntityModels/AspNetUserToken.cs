using System.ComponentModel.DataAnnotations.Schema;

namespace MyApp.EntityModels;

[Table("AspNetUserTokens")]
public class AspNetUserToken
{
    public string UserId { get; set; } = null!;
    public string LoginProvider { get; set; } = null!;
    public string Name { get; set; } = null!;
    public string? Value { get; set; }

    public virtual AspNetUser? AspNetUsers { get; set; } = null!;
}