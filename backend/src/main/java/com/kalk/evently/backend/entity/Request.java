package com.kalk.evently.backend.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.UUID;

import com.kalk.evently.backend.enums.RequestStatus;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.UuidGenerator;

@Entity
@Table(name = "request")
@NoArgsConstructor
@Getter
@Setter
@EqualsAndHashCode
@ToString
public class Request {

    @Id
    @UuidGenerator
    private UUID id;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "email", nullable = false, length = 100)
    private String email;

    @Column(name = "phone", nullable = false, length = 50)
    private String phone;

    @OneToMany(mappedBy = "request", cascade = CascadeType.ALL)
    private Collection<RequestProduct> selectedProducts = new ArrayList<>();

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(name = "confirmed")
    private boolean confirmed;

    @Column(name = "notified")
    private boolean notified;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 150)
    private RequestStatus status;

    /**
     * Adds a SelectedProduct to the request and sets the back-reference.
     *
     * @param selectedProduct the SelectedProduct to add
     */
    public void addSelectedProduct(RequestProduct selectedProduct) {
        selectedProduct.setRequest(this);
        selectedProducts.add(selectedProduct);
    }

    public BigDecimal getTotalPrice() {
        return selectedProducts.stream().map(RequestProduct::getTotalPrice).reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
