package com.kalk.evently.backend.api;

import java.util.Collection;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Message;
import com.kalk.evently.backend.entity.Request;
import com.kalk.evently.backend.mapper.MessageMapper;
import com.kalk.evently.backend.mapper.RequestMapper;
import com.kalk.evently.backend.service.MailService;
import com.kalk.evently.backend.service.MessageService;
import com.kalk.evently.backend.service.RequestService;
import jakarta.mail.MessagingException;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for handling requests and messages.
 */
@Slf4j
@AllArgsConstructor
@RestController
@RequestMapping("/requests")
public class RequestController {

    private final RequestService requestService;

    private final MessageService messageService;

    private final MailService mailService;

    /**
     * Handles incoming requests by storing them, sending notification and confirmation emails.
     *
     * @param request The incoming request data.
     * @return A ResponseEntity with no content.
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> handleRequest(@RequestBody ApiProtocol.RequestDTO request) {
        log.info("Received a request {}", request);

        Request storedRequest = requestService.createNewRequest(request);

        try {
            mailService.sendRequestNotificationEmail(storedRequest);
            storedRequest.setNotified(true);
        } catch (MessagingException e) {
            log.warn("Failed to send request notification email", e);
        }

        try {
            mailService.sendRequestConfirmationEmail(storedRequest);
            storedRequest.setConfirmed(true);
        } catch (MessagingException e) {
            log.warn("Failed to send request confirmation email", e);
        }

        requestService.saveElement(storedRequest);

        return ResponseEntity.noContent().build();
    }

    /**
     * Handles incoming messages by storing them, sending notification and confirmation emails.
     *
     * @param message The incoming message data.
     * @return A ResponseEntity with no content.
     */
    @PostMapping(path = "/messages", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> message(@RequestBody ApiProtocol.MessageDTO message) {
        log.info("Received a message {}", message);

        Message storedMessage = messageService.saveElement(MessageMapper.map(message));

        try {
            mailService.sendMessageNotificationEmail(storedMessage);
            storedMessage.setNotified(true);
        } catch (MessagingException e) {
            log.warn("Failed to send message notification email", e);
        }

        try {
            mailService.sendMessageConfirmationEmail(storedMessage);
            storedMessage.setConfirmed(true);
        } catch (MessagingException e) {
            log.warn("Failed to send message confirmation email", e);
        }

        messageService.saveElement(storedMessage);

        return ResponseEntity.noContent().build();
    }

    /**
     * Retrieves all requests.
     *
     * @return A ResponseEntity containing a collection of RequestDTOs in JSON format.
     */
    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.RequestDTO>> getRequests() {
        return ResponseEntity.ok(requestService.getElements().stream().map(RequestMapper::map).toList());
    }

    /**
     * Retrieves all messages.
     *
     * @return A ResponseEntity containing a collection of MessageDTOs in JSON format.
     */
    @GetMapping(path = "/messages", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Collection<ApiProtocol.MessageDTO>> getMessages() {
        return ResponseEntity.ok(messageService.getElements().stream().map(MessageMapper::map).toList());
    }
}
