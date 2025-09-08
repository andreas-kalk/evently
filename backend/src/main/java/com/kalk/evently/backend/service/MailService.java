package com.kalk.evently.backend.service;

import java.nio.charset.StandardCharsets;
import java.time.format.DateTimeFormatter;

import com.kalk.evently.backend.entity.Message;
import com.kalk.evently.backend.entity.Request;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

/**
 * Service class for sending mails.
 */
@Service
public class MailService {

    private static final DateTimeFormatter DATE_TIME_FORMATTER = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("dd.MM.yyyy");

    private static final String HTML_FIELD_CUSTOMER_NAME = "customerName";
    private static final String HTML_FIELD_PHONE_NUMBER = "phoneNumber";
    private static final String HTML_FIELD_DATETIME = "datetime";
    private static final String HTML_FIELD_PRODUCT_LIST = "productList";
    private static final String HTML_FIELD_TOTAL_PRICE = "totalPrice";
    private static final String HTML_FIELD_EMAIL = "email";
    private static final String HTML_FIELD_START_DATE = "startDate";
    private static final String HTML_FIELD_END_DATE = "endDate";
    private static final String HTML_FIELD_WEBSITE_URL = "websiteUrl";
    private static final String HTML_FIELD_LOGO_URL = "logoUrl";
    private static final String HTML_FIELD_CTA_URL = "ctaUrl";
    private static final String HTML_FIELD_CTA_TEXT = "ctaText";
    private static final String HTML_FIELD_SUBJECT = "subject";
    private static final String HTML_FIELD_MESSAGE = "message";

    @Value("${app.mail.from-address}")
    private String fromAddress;

    @Value("${app.mail.from-phone}")
    private String fromPhone;

    @Value("${app.mail.from-website}")
    private String fromWebsite;

    @Value("${app.mail.from-logo-url}")
    private String fromLogo;

    @Value("${app.mail.notification-to}")
    private String notificationTo;

    private final JavaMailSender emailSender;

    private final TemplateEngine templateEngine;

    public MailService(JavaMailSender emailSender, TemplateEngine templateEngine) {
        this.emailSender = emailSender;
        this.templateEngine = templateEngine;
    }

    /**
     * Sends a notification email to the internal team about a new request.
     *
     * @param request The request details to include in the email.
     * @throws MessagingException If there is an error while sending the email.
     */
    public void sendRequestNotificationEmail(Request request) throws MessagingException {
        Context context = new Context();
        context.setVariable(HTML_FIELD_CUSTOMER_NAME, request.getFirstName() + " " + request.getLastName());
        context.setVariable(HTML_FIELD_PRODUCT_LIST, request.getSelectedProducts());
        context.setVariable(HTML_FIELD_TOTAL_PRICE, request.getTotalPrice());
        context.setVariable(HTML_FIELD_PHONE_NUMBER, request.getPhone());
        context.setVariable(HTML_FIELD_EMAIL, request.getEmail());
        context.setVariable(HTML_FIELD_DATETIME, DATE_TIME_FORMATTER.format(request.getCreatedAt()));
        context.setVariable(HTML_FIELD_START_DATE, DATE_FORMATTER.format(request.getStartDate()));
        context.setVariable(HTML_FIELD_END_DATE, DATE_FORMATTER.format(request.getEndDate()));

        String htmlContent = templateEngine.process("request-notification-email", context);

        MimeMessage message = emailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

        helper.setFrom(fromAddress);
        helper.setTo(notificationTo);
        helper.setSubject("Neue Mietanfrage");
        helper.setText(htmlContent, true); // true = HTML

        emailSender.send(message);
    }

    /**
     * Sends a confirmation email to the customer who made the request.
     *
     * @param request The request details to include in the email.
     * @throws MessagingException If there is an error while sending the email.
     */
    public void sendRequestConfirmationEmail(Request request) throws MessagingException {
        Context context = new Context();
        context.setVariable(HTML_FIELD_CUSTOMER_NAME, request.getFirstName() + " " + request.getLastName());
        context.setVariable(HTML_FIELD_PRODUCT_LIST, request.getSelectedProducts());
        context.setVariable(HTML_FIELD_TOTAL_PRICE, request.getTotalPrice());
        context.setVariable(HTML_FIELD_START_DATE, DATE_FORMATTER.format(request.getStartDate()));
        context.setVariable(HTML_FIELD_END_DATE, DATE_FORMATTER.format(request.getEndDate()));
        context.setVariable(HTML_FIELD_PHONE_NUMBER, fromPhone);
        context.setVariable(HTML_FIELD_WEBSITE_URL, fromWebsite);
        context.setVariable(HTML_FIELD_LOGO_URL, fromLogo);

        // TODO @Kalk Product auswählen, das nicht in der Liste ist
        context.setVariable(HTML_FIELD_CTA_URL, "https://www.event-ly.de/popcornmaschine");
        context.setVariable(HTML_FIELD_CTA_TEXT, "Jetzt Popcornmaschine sichern");

        String htmlContent = templateEngine.process("request-confirmation-email", context);

        MimeMessage message = emailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

        helper.setFrom(fromAddress);
        helper.setTo(request.getEmail());
        helper.setSubject("Danke für Ihre Anfrage");
        helper.setText(htmlContent, true); // true = HTML

        emailSender.send(message);
    }

    /**
     * Sends a notification email to the internal team about a new message.
     *
     * @param message The message details to include in the email.
     * @throws MessagingException If there is an error while sending the email.
     */
    public void sendMessageNotificationEmail(Message message) throws MessagingException {
        Context context = new Context();
        context.setVariable(HTML_FIELD_CUSTOMER_NAME, message.getName());
        context.setVariable(HTML_FIELD_PHONE_NUMBER, message.getPhone());
        context.setVariable(HTML_FIELD_SUBJECT, message.getSubject());
        context.setVariable(HTML_FIELD_MESSAGE, message.getMessageText());
        context.setVariable(HTML_FIELD_EMAIL, message.getEmail());
        context.setVariable(HTML_FIELD_DATETIME, DATE_TIME_FORMATTER.format(message.getCreatedAt()));

        String htmlContent = templateEngine.process("message-notification-email", context);

        MimeMessage mimeMessage = emailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

        helper.setFrom(fromAddress);
        helper.setTo(notificationTo);
        helper.setSubject("Neue Nachricht");
        helper.setText(htmlContent, true); // true = HTML

        emailSender.send(mimeMessage);
    }

    /**
     * Sends a confirmation email to the customer who sent the message.
     *
     * @param message The message details to include in the email.
     * @throws MessagingException If there is an error while sending the email.
     */
    public void sendMessageConfirmationEmail(Message message) throws MessagingException {
        Context context = new Context();
        context.setVariable(HTML_FIELD_CUSTOMER_NAME, message.getName());
        context.setVariable(HTML_FIELD_DATETIME, DATE_TIME_FORMATTER.format(message.getCreatedAt()));
        context.setVariable(HTML_FIELD_PHONE_NUMBER, fromPhone);
        context.setVariable(HTML_FIELD_WEBSITE_URL, fromWebsite);
        context.setVariable(HTML_FIELD_LOGO_URL, fromLogo);

        String htmlContent = templateEngine.process("message-confirmation-email", context);

        MimeMessage mimeMessage = emailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

        helper.setFrom(fromAddress);
        helper.setTo(message.getEmail());
        helper.setSubject("Danke für Ihre Anfrage");
        helper.setText(htmlContent, true); // true = HTML

        emailSender.send(mimeMessage);
    }
}