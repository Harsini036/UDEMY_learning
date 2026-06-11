package com.neofragon.apodemo.dao;

import com.neofragon.apodemo.Account;

import java.util.List;

public interface AccountDAO {
    //add a new method: findAccounts

    List<Account> findAccounts();
    List<Account> findAccounts(boolean tripWire);

    void addAccount(Account account, boolean vip);

    boolean doWork();

    public String getName();

    public void setName(String name);

    public String getAcc_no() ;

    public void setAcc_no(String acc_no) ;


}
