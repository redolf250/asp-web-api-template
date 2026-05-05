using MyApp.EntityModels;
using MyApp.Repositories.IRepositories;
using Microsoft.AspNetCore.Http;

namespace MyApp.Services.Settings;

public interface IUserEventLogger
{
    Task LogAsync(int userId, string email, string task, string details, string clientApp, HttpContext httpContext);
}

public class UserEventLogger(IUserEventRepository userEventRepo) : IUserEventLogger
{
    public async Task LogAsync(int userId, string email, string task, string details, string clientApp,
        HttpContext httpContext)
    {
        try
        {
            var userAgent = httpContext.Request.Headers["User-Agent"].ToString();
            var ip = GetClientIp(httpContext);
            var machineName = Environment.MachineName;

            var userEvent = new UserEvent
            {
                UserAccountId = userId,
                UserName = email,
                Task = task,
                EventDetails = details,
                CreatedAt = DateTime.UtcNow,
                DeviceDetails = machineName,
                IPAddress = ip,
                UserAgent = userAgent,
                ClientApp = clientApp
            };

            await userEventRepo.InsertAsync(userEvent);
            await userEventRepo.SaveAsync();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error logging user event: {ex.Message}");
        }
    }

    private static string GetClientIp(HttpContext context)
    {
        var forwarded = context.Request.Headers["X-Forwarded-For"].FirstOrDefault();
        if (!string.IsNullOrEmpty(forwarded)) return forwarded.Split(',')[0];

        var ip = context.Connection.RemoteIpAddress;
        return ip?.ToString() ?? "Unknown";
    }
}