using System.Security.Claims;
using MyApp.EntityModels;
using Microsoft.AspNetCore.Http;

namespace MyApp.Services.IServices;

public interface IAccessTokenService
{
    Task<AccessTokenModel> GenerateAccessTokenAsync(AppUser user, HttpContext httpContext);
    Task<bool> VerifyRefreshTokenAsync(AppUser user, string refreshToken);
    Task RemoveRefreshTokenAsync(AppUser appUser, string refreshToken);
    Task SaveRefreshTokenAsync(AppUser appUser, string refreshToken);
    ClaimsPrincipal GetPrincipalFromExpiredToken(string token);
}