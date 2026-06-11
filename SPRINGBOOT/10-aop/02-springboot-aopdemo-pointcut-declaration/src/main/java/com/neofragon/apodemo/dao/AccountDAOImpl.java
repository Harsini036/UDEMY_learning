package com.neofragon.apodemo.dao;

import com.neofragon.apodemo.Account;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class AccountDAOImpl implements AccountDAO{

    private String name;
    private String acc_no;

    @Override
    public List<Account> findAccounts() {
        return findAccounts(false);
    }

    @Override
    public List<Account> findAccounts(boolean tripWire) {
        // for academic purposes ... simulate an exception
        if(tripWire){
            throw new RuntimeException("Exception thrown....");
        }
        List<Account> myAccounts = new ArrayList<>();

        //create sample accounts
        Account temp = new Account("John","silver");
        Account temp1 = new Account("rita","platinum");
        Account temp2= new Account("sita","gold");

        //add them to out account list
        myAccounts.add(temp);
        myAccounts.add(temp1);
        myAccounts.add(temp2);

        return myAccounts;
    }

    @Override
    public void addAccount(Account account, boolean vip) {
        System.out.println("addAccount() implementation");
    }

    @Override
    public boolean doWork() {
        System.out.println(getClass()+" in add account");
        return false;
    }

    public String getName() {
        System.out.println("getname()");
        return name;
    }

    public void setName(String name) {
        System.out.println("setname()");
        this.name = name;
    }

    public String getAcc_no() {
        System.out.println("getaccno()");
        return acc_no;
    }

    public void setAcc_no(String acc_no) {
        System.out.println("setaccno()");
        this.acc_no = acc_no;
    }
}
