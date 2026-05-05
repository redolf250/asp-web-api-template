namespace MyApp.EntityModels;

public class AccessTokenModel
{
    public string AccessToken { get; set; } = null!;
    public string RefreshToken { get; set; } = null!;
    public string TokenType { get; set; } = null!;
    public string UserId { get; set; } = null!;
    public string UserName { get; set; } = null!;
    public string[] Roles { get; set; } = new string[0];
    public long ExpireTimeStamp { get; set; }
}

public class RefreshTokenModel
{
    public string AccessToken { get; set; } = null!;
    public string RefreshToken { get; set; } = null!;
}