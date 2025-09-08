package com.kalk.evently.backend.mapper;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import com.kalk.evently.backend.dto.ApiProtocol;
import com.kalk.evently.backend.entity.Message;
import com.kalk.evently.backend.enums.RequestStatus;

/**
 * Mapper class for converting between Message entity and MessageDTO.
 */
public class MessageMapper {

    private MessageMapper() {

    }

    /**
     * Maps a MessageDTO to a Message entity.
     *
     * @param dto the MessageDTO to map
     * @return the mapped Message entity
     */
    public static Message map(ApiProtocol.MessageDTO dto) {
        Message message = new Message();
        message.setCreatedAt(LocalDateTime.now());
        message.setName(dto.name());
        message.setEmail(dto.email());
        message.setPhone(dto.phone());
        message.setSubject(dto.subject());
        message.setMessageText(dto.message());
        dto.status().ifPresentOrElse(s -> message.setStatus(RequestStatus.valueOf(s)), () -> message.setStatus(RequestStatus.NEW));
        return message;
    }

    /**
     * Maps a Message entity to a MessageDTO.
     *
     * @param message the Message entity to map
     * @return the mapped MessageDTO
     */
    public static ApiProtocol.MessageDTO map(Message message) {
        return new ApiProtocol.MessageDTO(
                Optional.of(message.getId()).map(UUID::toString),
                message.getName(),
                message.getEmail(),
                message.getPhone(),
                message.getSubject(),
                message.getMessageText(),
                message.isConfirmed(),
                message.isNotified(),
                Optional.ofNullable(message.getStatus()).map(RequestStatus::toString)
        );
    }
}
