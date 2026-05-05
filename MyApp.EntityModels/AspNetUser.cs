using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MyApp.EntityModels;

[Table("AspNetUsers")]
public class AspNetUser
{
    [Key] [Required] [StringLength(450)] public string Id { get; set; }

    [Required] [StringLength(256)] public string UserName { get; set; }

    [StringLength(256)] public string? NormalizedUserName { get; set; }

    [StringLength(256)] public string? Email { get; set; }

    [StringLength(256)] public string? NormalizedEmail { get; set; }

    public bool EmailConfirmed { get; set; }

    public string? PasswordHash { get; set; }

    public string? SecurityStamp { get; set; }

    public string? ConcurrencyStamp { get; set; }

    public string? PhoneNumber { get; set; }

    public bool PhoneNumberConfirmed { get; set; }

    public bool TwoFactorEnabled { get; set; }

    public DateTimeOffset? LockoutEnd { get; set; }

    public bool LockoutEnabled { get; set; } = true;

    public int AccessFailedCount { get; set; }

    public virtual ICollection<AspNetUserClaim> AspNetUserClaims { get; set; }
    public virtual ICollection<AspNetUserLogin> AspNetUserLogins { get; set; }
    public virtual ICollection<AspNetUserToken> AspNetUserTokens { get; set; }

    public virtual ICollection<AspNetRole> AspNetRoles { get; set; }
}