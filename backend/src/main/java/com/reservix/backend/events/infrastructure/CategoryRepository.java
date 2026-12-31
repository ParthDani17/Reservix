package com.reservix.backend.events.infrastructure;

import com.reservix.backend.events.domain.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository
        extends JpaRepository<Category, Long> {
}