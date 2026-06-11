package com.neofragon.bankingdemo.controller;

import com.neofragon.bankingdemo.dto.AccountDto;
import com.neofragon.bankingdemo.service.AccountService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }


    // Add account REST API
    //Hi these are the new changes made - changes made for MR
    @PostMapping
    public ResponseEntity<AccountDto> addAccount(@RequestBody AccountDto accountDto){
        return new ResponseEntity<>(accountService.createAccount(accountDto), HttpStatus.CREATED);
    }

    //Get Account By Id

    @GetMapping("{id}")
    public ResponseEntity<AccountDto> getAccountBydId(@PathVariable Long id){
        return ResponseEntity.ok(accountService.getAccountById(id));
    }

    // Deposit REST API
    @PutMapping("{id}/deposit")
    public ResponseEntity<AccountDto> depositById(@PathVariable Long id, @RequestBody Map<String, Double> request){
        AccountDto accountDto = accountService.deposit(id, request.get("amount"));
        return ResponseEntity.ok(accountDto);
    }

    //for withhdraw
    @PutMapping("{id}/withdraw")
    public ResponseEntity<AccountDto> withdrawById(@PathVariable Long id, @RequestBody Map<String, Double> request){
        AccountDto accountDto = accountService.withdraw(id, request.get("amount"));
        return ResponseEntity.ok(accountDto);
    }

    //get all accounts

    @GetMapping
    public ResponseEntity<List<AccountDto>> getAllAccounts(){
        List<AccountDto> allAccounts = accountService.getAllAccounts();
        return ResponseEntity.ok(allAccounts);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<AccountDto> deleteAccountByid(@PathVariable Long id){
        AccountDto accountDto = accountService.deleteAccount(id);
        return ResponseEntity.ok(accountDto);
    }
}
