package com.neofragon.apodemo.dao;

import com.neofragon.apodemo.Account;
import org.springframework.stereotype.Repository;

@Repository
public class AccountDAOImpl implements AccountDAO{

    @Override
    public void addAccount(Account account, boolean vip) {
        System.out.println("addAccount() implementation");
    }

    @Override
    public boolean doWork() {
        System.out.println(getClass()+" in add account");
        return false;
    }
}
