package com.kalk.evently.backend.masterdata.allergen;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "allergen")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Allergen {

    @Id
    @Column(length = 1, nullable = false)
    private String code;

    @Column(length = 30, nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;
}
