namespace MyApp.Services.Exceptions;

public class UserAccountNotFoundException : Exception
{
    public UserAccountNotFoundException() : base("User account not found.")
    {
    }

    public UserAccountNotFoundException(string message) : base(message)
    {
    }
}