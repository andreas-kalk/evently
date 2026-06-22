package com.kalk.evently.backend.masterdata.unit;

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
@Table(name = "unit")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Unit {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(length = 5, nullable = false)
    private String shortName;

    @Column(length = 30, nullable = false)
    private String name;
}
