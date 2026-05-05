using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Identity;

namespace MyApp.EntityModels;

[Table("AspNetRoles")]
public class AspNetRole
{
    public AspNetRole()
    {
        AspNetRoleClaims = new HashSet<AspNetRoleClaim>();
        AspNetUsers = new HashSet<AspNetUser>();
    }

    public string Id { get; set; } = null!;
    public string? Name { get; set; }
    public string? NormalizedName { get; set; }
    public string? ConcurrencyStamp { get; set; }

    public virtual ICollection<AspNetRoleClaim> AspNetRoleClaims { get; set; }

    public virtual ICollection<AspNetUser> AspNetUsers { get; set; }
}