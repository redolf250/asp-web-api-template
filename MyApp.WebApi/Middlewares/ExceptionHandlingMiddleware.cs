using Microsoft.IdentityModel.Tokens;
using MyApp.WebApi.Exceptions;
using Newtonsoft.Json;

namespace MyApp.WebApi.Middlewares;

public class ExceptionHandlingMiddleware(RequestDelegate requestDelegate)
{
    public async Task InvokeAsync(HttpContext context, ILogger<ExceptionHandlingMiddleware> logger)
    {
        try
        {
            await requestDelegate(context);
        }
        catch (Exception ex)
        {
            await HandleException(context, ex, logger);
            logger.LogError(ex.ToString());
        }
    }

    private static Task HandleException(HttpContext context, Exception exception,
        ILogger<ExceptionHandlingMiddleware> logger)
    {
        logger.LogError(exception.ToString());
        var result = JsonConvert.SerializeObject(new { error = exception.Message });
        if (exception is CustomException or SecurityTokenException)
            context.Response.StatusCode = (int)HttpStatusCode.BadRequest;

        context.Response.StatusCode = (int)HttpStatusCode.BadRequest;
        context.Response.ContentType = "application/json";
        return context.Response.WriteAsync(result);
    }
}