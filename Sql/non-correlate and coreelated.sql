select id,film_id,start_time from screenings
where film_id in
(select id from films
where length_min > 120);

select * from films;



select customer_id,screening_id,(select count(seat_id) from reserved_seats where booking_id
= b.id) from bookings b;

select * from customers;
select * from bookings;

select f_name,l_name,email from customers where id in (select customer_id from bookings
where screening_id = 1);

select * from reserved_seats;

select max(count1) from 
(select booking_id, count(seat_id) as count1 from reserved_seats
group by booking_id) b;

select max(no_seats1) as no_seat from (select booking_id,count(seat_id)
as no_seats1 from reserved_seats group by booking_id)b;

select booking_id, count(seat_id) as count1 from reserved_seats
group by booking_id;


select booking_id, maxseats
from
( 
select booking_id, count(seat_id) as maxseats
from reserved_seats 
group by booking_id
) e 
where maxseats = (select max(count1) from 
(select booking_id, count(seat_id) as count1 from reserved_seats
group by booking_id) b);