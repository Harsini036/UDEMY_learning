package com.neofragon.bankingdemo.repository;

import com.neofragon.bankingdemo.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> {

}
