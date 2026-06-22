package com.kalk.evently.backend.masterdata.categories;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorColumn;
import jakarta.persistence.DiscriminatorType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "type", discriminatorType = DiscriminatorType.STRING)
@Table(name = "category")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class BaseCategory {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(length = 100, nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;
}
