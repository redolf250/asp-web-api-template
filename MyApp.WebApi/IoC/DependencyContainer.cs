namespace MyApp.WebApi.IoC;

public static class DependencyContainer
{
    public static void RegisterMapProfiles(this IServiceCollection services)
    {
        // Fixes the "Cannot resolve method" by providing the expected Action
        services.AddAutoMapper(cfg => { }, AppDomain.CurrentDomain.GetAssemblies());
    }
}