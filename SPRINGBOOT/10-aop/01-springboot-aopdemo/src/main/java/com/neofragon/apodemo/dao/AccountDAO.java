package com.neofragon.apodemo.dao;

import com.neofragon.apodemo.Account;

public interface AccountDAO {

    void addAccount(Account account, boolean vip);

    boolean doWork();

}
