package com.kalk.evently.backend.entity;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "price_type")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class PriceType {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "name", nullable = false, length = 50)
    private String name;

    @Column(name = "label", nullable = false, length = 15)
    private String label;
}
