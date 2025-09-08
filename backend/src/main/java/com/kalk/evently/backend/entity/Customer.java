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
@Table(name = "customer")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Customer {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "customer_no", nullable = false, unique = true, length = 50)
    private String customerNo;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "phone", length = 50)
    private String phone;

    @Column(name = "email", nullable = false, length = 100, unique = true)
    private String email;

    @Column(name = "zip", nullable = false, length = 15)
    private String zip;

    @Column(name = "city", nullable = false, length = 150)
    private String city;

    @Column(name = "street", nullable = false, length = 150)
    private String street;
}
