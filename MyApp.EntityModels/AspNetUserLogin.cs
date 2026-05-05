using System.ComponentModel.DataAnnotations.Schema;

namespace MyApp.EntityModels;

[Table("AspNetUserLogins")]
public class AspNetUserLogin
{
    public string LoginProvider { get; set; } = null!;
    public string ProviderKey { get; set; } = null!;
    public string? ProviderDisplayName { get; set; }
    public string UserId { get; set; } = null!;

    public virtual AspNetUser? AspNetUsers { get; set; } = null!;
}