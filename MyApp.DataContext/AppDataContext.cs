using System.Text.Json;
using MyApp.EntityModels;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;

namespace MyApp.DataContext;

public class AppDataContext(DbContextOptions options, IHttpContextAccessor httpContextAccessor) : DbContext(options)
{
    public virtual DbSet<UserEvent> UserEvent { get; set; } = null!;
}