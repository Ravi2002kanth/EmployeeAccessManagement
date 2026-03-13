package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.UserProductAccess;
import com.example.demo.entity.User;

import java.util.List;

public interface UserProductAccessRepository 
        extends JpaRepository<UserProductAccess, Long> {

    List<UserProductAccess> findByUser(User user);
    void deleteByUser(User user);
}
