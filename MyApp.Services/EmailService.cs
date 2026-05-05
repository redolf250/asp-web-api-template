using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using MimeKit.Text;
using MyApp.Services.IServices;
using MyApp.Services.Settings;

namespace MyApp.Services;

public class EmailService(IOptions<MailSettings> mailSettings) : IEmailService
{
    private readonly MailSettings mailSettings = mailSettings.Value;

    public async Task SendAsync(string to, string subject, string html, string? from = null)
    {
        var email = new MimeMessage();
        email.From.Add(MailboxAddress.Parse(from ?? mailSettings.EmailFrom));
        email.To.Add(MailboxAddress.Parse(to));
        email.Subject = subject;
        email.Body = new TextPart(TextFormat.Html) { Text = html };

        var smtp = new SmtpClient();
        await smtp.ConnectAsync(mailSettings.SmtpHost, mailSettings.SmtpPort, SecureSocketOptions.None);
        await smtp.AuthenticateAsync(mailSettings.SmtpUser, mailSettings.SmtpPass);
        await smtp.SendAsync(email);
        await smtp.DisconnectAsync(true);
    }
}