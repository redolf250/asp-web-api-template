using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using MyApp.EntityModels;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using MyApp.Services.Exceptions;
using MyApp.Services.IServices;

namespace MyApp.Services;

public class AccessTokenService(UserManager<AppUser> userManager, IConfiguration configuration)
    : IAccessTokenService
{
    private const string TokenProvider = "Default";
    private const string TokenPurpose = "RefreshToken";
    private const string JwtIssuer = "JwtIssuer";

    public async Task<AccessTokenModel> GenerateAccessTokenAsync(AppUser user, HttpContext httpContext)
    {
        var appUser = await userManager.FindByIdAsync(user.Id);
        if (appUser == null) throw new CustomException($"{user.UserName} does not exist");

        var userName = appUser.UserName;

        var claims = new List<Claim>
        {
            new(ClaimTypes.Name, userName ?? throw new InvalidOperationException()),
            new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new(ClaimTypes.NameIdentifier, appUser.Id)
        };

        var roles = await userManager.GetRolesAsync(appUser);
        claims.AddRange(roles.Select(role => new Claim(ClaimTypes.Role, role)));

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(configuration["JwtKey"] ?? throw new InvalidOperationException()));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expires = DateTime.Now.AddDays(Convert.ToDouble(configuration["JwtExpireDays"]));

        var token = new JwtSecurityToken(
            configuration[JwtIssuer],
            configuration[JwtIssuer],
            claims,
            expires: expires,
            signingCredentials: credentials
        );

        var tokenStr = new JwtSecurityTokenHandler().WriteToken(token);
        var refreshToken = await GenerateRefreshTokenAsync(user);

        await SaveRefreshTokenAsync(user, refreshToken);

        var accessToken = new AccessTokenModel
        {
            UserName = userName,
            TokenType = "Bearer",
            ExpireTimeStamp = token.ValidTo.Millisecond,
            AccessToken = tokenStr,
            RefreshToken = refreshToken,
            UserId = appUser.Id,
            Roles = roles.ToArray()
        };

        return accessToken;
    }

    private async Task<string> GenerateRefreshTokenAsync(AppUser appUser)
    {
        var newRefreshToken = await userManager.GenerateUserTokenAsync(appUser, TokenProvider, TokenPurpose);
        return newRefreshToken;
    }

    public ClaimsPrincipal GetPrincipalFromExpiredToken(string token)
    {
        var tokenValidationParameters = new TokenValidationParameters
        {
            ValidateAudience = true,
            ValidateIssuer = true,
            ValidAudience = configuration[JwtIssuer],
            ValidIssuer = configuration[JwtIssuer],
            ValidateIssuerSigningKey = true,
            IssuerSigningKey =
                new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(configuration["JwtKey"] ?? throw new InvalidOperationException())),
            ValidateLifetime = false
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var principal = tokenHandler.ValidateToken(token, tokenValidationParameters, out var securityToken);
        if (securityToken is not JwtSecurityToken jwtSecurityToken || !jwtSecurityToken.Header.Alg.Equals(
                SecurityAlgorithms.HmacSha256,
                StringComparison.InvariantCultureIgnoreCase))
            throw new SecurityTokenException("Invalid token.");
        return principal;
    }

    public async Task<bool> VerifyRefreshTokenAsync(AppUser user, string refreshToken)
    {
        return await userManager.VerifyUserTokenAsync(user, TokenProvider, TokenPurpose, refreshToken);
    }

    public async Task RemoveRefreshTokenAsync(AppUser appUser, string refreshToken)
    {
        var result = await userManager.RemoveAuthenticationTokenAsync(appUser, TokenProvider, TokenPurpose);
        if (!result.Succeeded)
        {
            var errorMsg = string.Join(Environment.NewLine, result.Errors.Select(e => e.Description));
            throw new CustomException(errorMsg);
        }
    }

    public async Task SaveRefreshTokenAsync(AppUser appUser, string refreshToken)
    {
        var result = await userManager.SetAuthenticationTokenAsync(appUser, TokenProvider, TokenPurpose, refreshToken);
        if (!result.Succeeded)
        {
            var errorMsg = string.Join(Environment.NewLine, result.Errors.Select(e => e.Description));
            throw new CustomException(errorMsg);
        }
    }
}