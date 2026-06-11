package com.neofragon.bankingdemo.service;

import com.neofragon.bankingdemo.dto.AccountDto;
import com.neofragon.bankingdemo.entity.Account;
import com.neofragon.bankingdemo.mapper.AccountMapper;
import com.neofragon.bankingdemo.repository.AccountRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AccountServiceImpl implements AccountService{
    private AccountRepository accountRepository;

    public AccountServiceImpl(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @Override
    public AccountDto createAccount(AccountDto accountDto) {
        Account account = AccountMapper.mapToAccount(accountDto);
        Account saved = accountRepository.save(account);
        return AccountMapper.mapToAccountDto(saved);
    }

    @Override
    public AccountDto getAccountById(Long id) {
        Account account = accountRepository.findById(id).orElseThrow(()->new RuntimeException("Account doesn't exist"));
        return AccountMapper.mapToAccountDto(account);
    }

    @Override
    public AccountDto deposit(Long id, double amount) {
        Account account = accountRepository.findById(id).orElseThrow(()->new RuntimeException("Account doesn't exist"));
        double total = account.getBalance() + amount;
        account.setBalance(total);
        Account saved = accountRepository.save(account);
        return AccountMapper.mapToAccountDto(saved);

    }

    @Override
    public AccountDto withdraw(Long id, double amount) {
        Account account = accountRepository.findById(id).orElseThrow(()->new RuntimeException("Account doesn't exist"));
        if(account.getBalance() < amount){
            throw new RuntimeException("Withdrawal amount greater than savings.");
        }
        double total = account.getBalance() - amount;
        account.setBalance(total);
        Account saved = accountRepository.save(account);
        return AccountMapper.mapToAccountDto(saved);
    }

    @Override
    public List<AccountDto> getAllAccounts() {
        List<Account> accounts = accountRepository.findAll();
        List<AccountDto> accountDtos = new ArrayList<>();
        for(Account acc:accounts){
            AccountDto accountDto = AccountMapper.mapToAccountDto(acc);
            accountDtos.add(accountDto);
        }
        return accountDtos;
    }

    @Override
    public AccountDto deleteAccount(Long id) {
        Account account = accountRepository.findById(id).orElseThrow(()->new RuntimeException("Account doesn't exist"));
        accountRepository.delete(account);
        return AccountMapper.mapToAccountDto(account);
    }
}
