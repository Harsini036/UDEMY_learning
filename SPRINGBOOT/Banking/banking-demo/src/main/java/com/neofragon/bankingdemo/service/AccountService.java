package com.neofragon.bankingdemo.service;

import com.neofragon.bankingdemo.dto.AccountDto;

import java.util.List;


public interface AccountService{
    AccountDto createAccount(AccountDto account);

    AccountDto getAccountById(Long id);

    AccountDto deposit(Long id, double amount);

    AccountDto withdraw(Long id, double amount);

    List<AccountDto> getAllAccounts();

    AccountDto deleteAccount(Long id);
}
