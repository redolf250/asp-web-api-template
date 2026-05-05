namespace MyApp.EntityModels;

public class LoginModel
{
    public string? Token { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string Password { get; set; } = null!;

    public string? ConfirmPassword { get; set; } = null!;
}

public class CreateAccountModel
{
    public string Email { get; set; } = null!;

    public string Password { get; set; } = null!;
}