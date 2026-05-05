using MyApp.Repositories;
using MyApp.Repositories.IRepositories;
using MyApp.Services;
using MyApp.Services.IServices;
using MyApp.Services.Settings;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace MyApp.IoC;

public static class DependencyContainer
{
    extension(IServiceCollection services)
    {
        public void RegisterServices()
        {
            services.AddScoped<IAccessTokenService, AccessTokenService>();
            services.AddScoped<IAccountService, AccountService>();
            services.AddScoped<IEmailService, EmailService>();
            services.AddScoped<IUserEventLogger, UserEventLogger>();
        }

        public void RegisterRepositories()
        {
            services.AddScoped<IUserEventRepository, UserEventRepository>();
        }


        public void RegisterConfiguration(IConfiguration configuration)
        {
            services.AddSingleton(configuration);
            services.Configure<MailSettings>(configuration.GetSection("MailSettings"));
            services.Configure<UrlSettings>(configuration.GetSection("UrlSettings"));
        }

        public void RegisterConnections<T>(string connection) where T : DbContext
        {
            services.AddDbContext<T>(options =>
            {
                options.UseNpgsql(connection, o =>
                {
                    o.CommandTimeout(180);
                    o.MigrationsAssembly(typeof(T).Assembly.GetName().Name);
                });
            });
        }
    }
}