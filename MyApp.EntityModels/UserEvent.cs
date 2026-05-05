using System.ComponentModel.DataAnnotations;

namespace MyApp.EntityModels;

public class UserEvent
{
    [Key] public int Id { get; set; }
    public int UserAccountId { get; set; }
    public string UserName { get; set; }
    public string Task { get; set; }
    public string EventDetails { get; set; }
    public DateTime CreatedAt { get; set; }
    public string DeviceDetails { get; set; }
    public string IPAddress { get; set; }
    public string ClientApp { get; set; }
    public string UserAgent { get; set; }
}