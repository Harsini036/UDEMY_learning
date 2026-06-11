use movie_booking;

select count(*) from customers
where f_name is null;

select * from rooms;

select sum(no_seats) from rooms;
select name from films where length_min =(select max(length_min) from films);

select avg(length_min) from films
where length_min > 120;

select * from bookings;
select * from reserved_seat;
select * from screenings;
select count(*) from bookings join screenings
where customer_id = 10 and date like 'reserved_seat2017-10%';
