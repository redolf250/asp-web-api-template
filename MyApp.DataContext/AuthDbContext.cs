using MyApp.EntityModels;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace MyApp.DataContext;

public class AuthDbContext(DbContextOptions<AuthDbContext> options) : IdentityDbContext<AppUser>(options)
{
    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<AppUser>(entity => { entity.ToTable("AspNetUsers"); });
        builder.Entity<IdentityRole>(entity => { entity.ToTable("AspNetRoles"); });
        builder.Entity<IdentityUserRole<string>>(entity => { entity.ToTable("AspNetUserRoles"); });
        builder.Entity<IdentityUserClaim<string>>(entity => { entity.ToTable("AspNetUserClaims"); });
        builder.Entity<IdentityUserLogin<string>>(entity => { entity.ToTable("AspNetUserLogins"); });
        builder.Entity<IdentityUserToken<string>>(entity => { entity.ToTable("AspNetUserTokens"); });
        builder.Entity<IdentityRoleClaim<string>>(entity => { entity.ToTable("AspNetRoleClaims"); });
    }
}