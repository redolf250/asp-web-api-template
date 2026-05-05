using MyApp.EntityModels;
using MyApp.Services.Dto;
using MyApp.Services.IServices;
using Microsoft.AspNetCore.Mvc;

namespace MyApp.WebApi.Controllers.V1;

[ApiController]
[Route("v{version:apiVersion}/[controller]")]
[Produces("application/json")]
[ApiVersion("1.0")]
public class AuthController(IAccountService accountService) : ControllerBase
{
    [HttpPost("Login")]
    public async Task<ActionResult<AccessTokenModel>> LoginWithEmailAsync(LoginModel login)
    {
        return Ok(await accountService.LoginWithEmailAsync(login, HttpContext));
    }

    [HttpPost("RefreshToken")]
    public async Task<ActionResult<AccessTokenModel>> GetRefreshTokenAsync(RefreshTokenModel model)
    {
        return Ok(await accountService.RefreshAccessTokenAsync(model.AccessToken, model.RefreshToken, HttpContext));
    }

    [HttpPost("Register")]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ResponseDto), StatusCodes.Status201Created)]
    public async Task<ActionResult<ResponseDto>> CreateAccountAsync(CreateAccountModel model)
    {
        return Ok(await accountService.CreateAccountAsync(model));
    }

    [HttpPost("ForgotPassword")]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ResponseDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ResponseDto>> ForgotPasswordAsync(ForgotPasswordModel model)
    {
        return Ok(await accountService.ForgotPasswordAsync(model));
    }

    [HttpPost("ResetPassword")]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status417ExpectationFailed)]
    [ProducesResponseType(typeof(ResponseDto), StatusCodes.Status200OK)]
    public async Task<ActionResult<ResponseDto>> ResetPasswordAsync(ResetPasswordRequestModel model)
    {
        return Ok(await accountService.ResetPasswordAsync(model));
    }
}