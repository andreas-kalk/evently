package com.kalk.evently.backend.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import com.kalk.evently.backend.enums.RequestStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "message")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Message {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "name", nullable = false, length = 200)
    private String name;

    @Column(name = "email", nullable = false, length = 100)
    private String email;

    @Column(name = "phone", length = 70)
    private String phone;

    @Column(name = "subject", length = 200, nullable = false)
    private String subject;

    @Column(name = "message", length = 5000, nullable = false)
    private String messageText;

    @Column(name = "confirmed")
    private boolean confirmed;

    @Column(name = "notified")
    private boolean notified;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 15)
    private RequestStatus status;

}
