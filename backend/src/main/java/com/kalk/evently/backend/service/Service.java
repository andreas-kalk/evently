package com.kalk.evently.backend.service;

import java.util.Collection;
import java.util.Optional;

/**
 * Generic service interface for managing entities.
 *
 * @param <I> the type of the entity identifier
 * @param <T> the type of the entity
 */
public interface Service<I, T> {

    /**
     * Retrieves all elements of type T.
     *
     * @return a collection of all elements
     */
    Collection<T> getElements();

    /**
     * Retrieves an element by its identifier.
     *
     * @param id the identifier of the element
     * @return an Optional containing the element if found, or empty if not found
     */
    Optional<T> getElement(I id);

    void deleteElement(I id);

    /**
     * Saves an element of type T.
     *
     * @param element the element to save
     * @return the saved element
     */
    T saveElement(T element);
}
