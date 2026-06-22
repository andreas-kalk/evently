package com.kalk.evently.backend.ingredient;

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

@Entity
@Table(name = "nutrition_values")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class NutritionValues {

    @Id
    private UUID id;

    @Column
    private Integer energy;

    @Column
    private Integer protein;

    @Column
    private Integer carbohydrates;

    @Column
    private Integer fat;

    @Column
    private Integer fiber;

    @Column
    private Integer sugar;

    @Column
    private Integer salt;

    @Column
    private Integer saturatedFat;
}
