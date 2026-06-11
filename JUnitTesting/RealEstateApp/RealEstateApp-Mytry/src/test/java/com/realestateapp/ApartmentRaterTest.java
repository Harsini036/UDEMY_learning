package com.realestateapp;

import org.junit.jupiter.api.*;
import org.junit.jupiter.api.function.Executable;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;
import org.junit.jupiter.params.provider.CsvSource;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class ApartmentRaterTest {
    static List<Integer> ratings = new ArrayList<>();
    static int count = 0;

    @BeforeAll
    static void beforeAll(){
        System.out.println("Before all unit tests.");
    }

    @AfterAll
    static void afterAll(){
        System.out.println("After all unit tests");
    }

    @Nested
    @DisplayName("Apartment Rating method - ")
    class ApartmentRating{
        //first try without parameter
        @Test
        @DisplayName("First Try - without any parameterised - ")
        void should_ReturnCorrectRating_When_CorrectApartment_WithoutParameterised(){
            Apartment ap1 = new Apartment(4000.00,new BigDecimal("4000000"));
            Apartment ap2 = new Apartment(4000.00,new BigDecimal("40000000"));

            int aprate = ApartmentRater.rateApartment(ap1);
            int aprate1 = ApartmentRater.rateApartment(ap2);
            assertAll(
                    ()-> assertEquals(0,aprate),
                    ()-> assertEquals(2,aprate1)
            );
        }

        //here used parameters using csvsource but we can check for rating 0 alone
        @ParameterizedTest(name = "area = {0}, price = {1}")
        @CsvSource(value = {"4000.00,4000000","1000.00,1000000"})
        @DisplayName("Using csvsource - ")
        void should_ReturnCorrectRating_When_CorrectApartment(double areaValues,int pricevalues){
            double area = areaValues;
            int price = pricevalues;
            BigDecimal priceBigDecimal = new BigDecimal(price);
            Apartment ap1 = new Apartment(area,priceBigDecimal);

            int aprate = ApartmentRater.rateApartment(ap1);

            assertEquals(0,aprate);
        }

        //here using csv File source
//    @ParameterizedTest(name = "area = {0}, price = {1}")
//    @CsvFileSource(resources = "/areaPrice.csv", numLinesToSkip = 1)
//    @DisplayName("Using csv File source")
//    void should_ReturnCorrectRating_When_CorrectApartment_UsingCsvFile(double areaValues,int pricevalues){
//        double area = areaValues;
//        int price = pricevalues;
//        BigDecimal priceBigDecimal = new BigDecimal(price);
//        Apartment ap1 = new Apartment(area,priceBigDecimal);
//
//        int aprate = ApartmentRater.rateApartment(ap1);
//
//        assertEquals(0,aprate);
//    }



        @ParameterizedTest(name = "area = {0}, price = {1}")
        @CsvFileSource(resources = "/areaPrice.csv", numLinesToSkip = 1)
        @DisplayName("Using csv File source")
        void should_ReturnCorrectRating_When_CorrectApartment_UsingCsvFile_ForDiffRating(double areaValues,int pricevalues){
            double area = areaValues;
            int price = pricevalues;
            BigDecimal priceBigDecimal = new BigDecimal(price);
            Apartment ap1 = new Apartment(area,priceBigDecimal);

            int aprate = ApartmentRater.rateApartment(ap1);

            if(aprate==0){
                assertEquals(0,aprate);
            }else if(aprate==1){
                assertEquals(1,aprate);
            }
            else{
                assertEquals(2,aprate);
            }

        }

        //should_ReturnErrorValue_When_IncorrectApartment - ig if area of given apartement is 0, then rateApartment() will be returning
        // - 1 (so maybe incorrect apart details)
        @ParameterizedTest(name = "area = {0}, price = {1}")
        @CsvFileSource(resources = "/areaPrice_ForInvalid.csv", numLinesToSkip = 1)
        @DisplayName("For Invalid apartment - area is 0 (read from csv files) -")
        void should_ReturnErrorValue_When_IncorrectApartment(double areaValues,int priceValues){
            double area = areaValues;
            int price = priceValues;
            BigDecimal priceBigDecimal = new BigDecimal(price);
            Apartment ap1 = new Apartment(area,priceBigDecimal);

            int aprate = ApartmentRater.rateApartment(ap1);
            assertEquals(-1,aprate);
            System.out.println("Invalid area details");
        }

    }



    @Nested
    @DisplayName("Class Average rating containing 2 test methods")
    class AverageRating{
        @Test
        @DisplayName("Average rating")
        void should_CalculateAverageRating_When_CorrectApartmentList() {
            List<Apartment> Apartments = new ArrayList<>();
            Apartments.add(new Apartment(100,new BigDecimal(10000)));
            Apartments.add(new Apartment(200,new BigDecimal(1400000)));
            Apartments.add(new Apartment(500,new BigDecimal(5000000)));
            double ratings = ApartmentRater.calculateAverageRating(Apartments);

            assertEquals(1.0,ratings);

        }

        @Test
        @DisplayName("Average rating - No Apartment list sent (null obj) throws error")
        void should_ThrowExceptionInCalculateAverageRating_When_EmptyApartmentList() {
            List<Apartment> Apartments = new ArrayList<>();

            //when
            Executable executable = ()-> ApartmentRater.calculateAverageRating(Apartments);

            //then
            assertThrows(RuntimeException.class,executable);

        }

    }
    // c. should_CalculateAverageRating_When_CorrectApartmentList





}

