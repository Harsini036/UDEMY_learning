package com.neofragon.apodemo.dao;

import org.springframework.stereotype.Repository;

@Repository
public class MembershipDAOImpl implements MembershipDAO{

    @Override
    public boolean addSillyAccount() {
        System.out.println(getClass()+" doing my db work: adding account - in membership cls");
        return true;
    }

    @Override
    public void goToSleep() {
        System.out.println(getClass()+" doing my db work: gotosleep account - in membership cls");
    }
}
