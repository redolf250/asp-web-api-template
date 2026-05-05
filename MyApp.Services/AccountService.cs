using System.ComponentModel.DataAnnotations;
using System.Net;
using System.Text;
using MyApp.EntityModels;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Extensions.Options;
using MyApp.Services.Dto;
using MyApp.Services.Exceptions;
using MyApp.Services.IServices;
using MyApp.Services.Settings;

namespace MyApp.Services;

public class AccountService(
    IUserEventLogger logger,
    IEmailService emailService,
    UserManager<AppUser> userManager,
    IOptions<UrlSettings> urlSettings,
    IAccessTokenService accessTokenService,
    IHttpContextAccessor httpContextAccessor)
    : IAccountService
{
    private readonly UrlSettings urlSettings = urlSettings.Value;

    public async Task<ResponseDto> ForgotPasswordAsync(ForgotPasswordModel model)
    {
        var user = await userManager.FindByEmailAsync(model.Email);
        if (user == null)
            return new ResponseDto
            {
                StatusCode = HttpStatusCode.NotFound,
                Body = new { Email = model.Email, Message = "User not found" }
            };

        var token = await userManager.GeneratePasswordResetTokenAsync(user);
        var callBackUrl = $"{urlSettings.FrontendUrl}?token={token}";
        await SendResetPasswordEmailAsync(model.Email, callBackUrl);
        return new ResponseDto
        {
            StatusCode = HttpStatusCode.OK,
            Body = new { Email = model.Email, Message = "Check your inbox for the rest link." }
        };
    }

    public async Task<AccessTokenModel> LoginWithEmailAsync(LoginModel login, HttpContext httpContext)
    {
        var emailAddressAttribute = new EmailAddressAttribute();

        var email = login.Email;
        var password = login.Password;

        if (!emailAddressAttribute.IsValid(email))
            throw new CustomException($"'{email}' is not a valid email address.");


        var appUser = await userManager.FindByEmailAsync(email);
        if (appUser == null) throw new CustomException("Email or password is invalid.");

        var isValid = await userManager.CheckPasswordAsync(appUser, password);
        if (isValid) return await accessTokenService.GenerateAccessTokenAsync(appUser, httpContext);
        throw new CustomException("Email or password is invalid.");


    }

    public async Task<ResponseDto> CreateAccountAsync(CreateAccountModel model)
    {
        var user = new AppUser
        {
            Email = model.Email,
            UserName = model.Email
        };

        var result = await userManager.CreateAsync(user);
        var passwordResult = await userManager.AddPasswordAsync(user, model.Password);

        if (!result.Succeeded && !passwordResult.Succeeded)
            return new ResponseDto
            {
                StatusCode = HttpStatusCode.BadRequest,
                Body = new { Email = model.Email, Message = "Oops something went wrong." }
            };

        return new ResponseDto
        {
            StatusCode = HttpStatusCode.Created,
            Body = new { Email = model.Email, Message = "Account created" }
        };
    }

    public async Task<AccessTokenModel> RefreshAccessTokenAsync(string accessToken, string refreshToken,
        HttpContext httpContext)
    {
        var principal = accessTokenService.GetPrincipalFromExpiredToken(accessToken);
        var appUser = await userManager.GetUserAsync(principal);
        if (appUser == null) throw new UserAccountNotFoundException();

        var isRefreshTokenValid = await accessTokenService.VerifyRefreshTokenAsync(appUser, refreshToken);
        if (!isRefreshTokenValid) throw new CustomException("Invalid token.");

        await accessTokenService.RemoveRefreshTokenAsync(appUser, refreshToken);

        return await accessTokenService.GenerateAccessTokenAsync(appUser, httpContext);
    }

    public async Task<ResponseDto> ResetPasswordAsync(ResetPasswordRequestModel model)
    {
        var user = await userManager.FindByEmailAsync(model.Email);
        if (user == null)
            return new ResponseDto
            {
                StatusCode = HttpStatusCode.NotFound,
                Body = new { Email = model.Email, Message = "User not found" }
            };

        var decodedToken = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(model.Token));
        var resetPassResult = await userManager.ResetPasswordAsync(user, decodedToken, model.Password);
        if (!resetPassResult.Succeeded)
            return new ResponseDto
            {
                StatusCode = HttpStatusCode.ExpectationFailed,
                Body = new { Email = model.Email, Message = "Password reset failed." }
            };
        return new ResponseDto
        {
            StatusCode = HttpStatusCode.OK,
            Body = new { Email = model.Email, Message = "Password changed." }
        };
    }

    public async Task<string> GetUserEmailAsync()
    {
        var user = await userManager.GetUserAsync(httpContextAccessor.HttpContext.User);
        return user?.Email;
    }

    private static void GetIdentityResultError(IdentityResult result)
    {
        var errorMsg = string.Join(Environment.NewLine, result.Errors.Select(e => e.Description));
        throw new CustomException(errorMsg);
    }

    private async Task SendResetPasswordEmailAsync(string recipientEmail, string callBackUrl)
    {
        var htmlBody = GetHtmlBody("PasswordResetTemplate.html");
        const string subject = $"Reset Password - BizBoard";

        if (string.IsNullOrEmpty(htmlBody))
            htmlBody = "Please click <a href='{url}' target='_blank'>here</a> to reset your password.";

        htmlBody = htmlBody.Replace("{url}", callBackUrl);

        await emailService.SendAsync(recipientEmail, subject, htmlBody);
    }

    private static string? GetHtmlBody(string fileName)
    {
        return null;
    }
}