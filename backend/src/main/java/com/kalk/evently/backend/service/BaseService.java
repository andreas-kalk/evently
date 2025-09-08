package com.kalk.evently.backend.service;

import java.util.Collection;
import java.util.Optional;

import lombok.AllArgsConstructor;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * A generic base service providing common CRUD operations.
 *
 * @param <I> the type of the entity identifier
 * @param <T> the type of the entity
 */
@AllArgsConstructor
abstract class BaseService<I, T> implements Service<I, T> {

    private final JpaRepository<T, I> repo;

    @Override
    public Collection<T> getElements() {
        return repo.findAll().stream().toList();
    }

    @Override
    public Optional<T> getElement(I id) {
        return repo.findById(id);
    }

    @Override
    public T saveElement(T element) {
        return repo.save(element);
    }
}
