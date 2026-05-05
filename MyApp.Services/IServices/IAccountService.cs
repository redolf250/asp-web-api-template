using MyApp.EntityModels;
using Microsoft.AspNetCore.Http;
using MyApp.Services.Dto;

namespace MyApp.Services.IServices;

public interface IAccountService
{
    Task<AccessTokenModel> LoginWithEmailAsync(LoginModel login, HttpContext httpContext);

    Task<ResponseDto> CreateAccountAsync(CreateAccountModel model);
    Task<AccessTokenModel> RefreshAccessTokenAsync(string accessToken, string refreshToken, HttpContext httpContext);
    Task<ResponseDto> ForgotPasswordAsync(ForgotPasswordModel model);
    Task<ResponseDto> ResetPasswordAsync(ResetPasswordRequestModel model);
    Task<string> GetUserEmailAsync();
}