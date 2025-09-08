package com.kalk.evently.backend.entity;

import java.util.UUID;

import com.kalk.evently.backend.enums.NoteType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "product_note")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class ProductNote {

    @Id
    @UuidGenerator
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(name = "type", nullable = false, length = 30)
    @Enumerated(EnumType.STRING)
    private NoteType type;

    @Column(name = "title", length = 50)
    private String title;

    @Column(name = "note", nullable = false, length = 500)
    private String note;

    @Column(name = "idx", nullable = false)
    private int index;
}
