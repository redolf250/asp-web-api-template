using System.Net;

namespace MyApp.Services.Dto;

public class ResponseDto
{
    public HttpStatusCode StatusCode { get; init; }

    public DateTime? TimeStamp { get; init; } = DateTime.UtcNow;
    public object? Body { get; init; }
}