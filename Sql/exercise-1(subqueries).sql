use movie_booking;
select screening_id,customer_id
from bookings
order by screening_id;

select screening_id,customer_id,
(select count(seat_id) from reserved_seats 
where booking_id = b.id)
from bookings b
order by screening_id,customer_id;

-- exercise --

select name, length_min from films where length_min > (select avg(length_min) 
from films);

select avg(length_min) from films;

select max(id1),min(id1) from (select film_id,count(id) as id1 from screenings
group by film_id) b;

select name,(select count(id) from screenings
where film_id = f.id) from films f;

select concat(f_name,' ',l_name) as full_name from customers;

select concat(f_name,' ',l_name,' ',email) as full_name from customers;

select concat("This is first-name, last-name and email : ",f_name,' ',l_name,' ',email) as full_name from customers;

select substring("Example",3);
select substring(name,1,5) as short_name from films;
select substring(name,-6,5) as short_name from films;

select upper(name) as name from films;

-- exercise 
select concat(name," : ",length_min, " minutes long film") from films;

select substring(email,5) from customers;
select lower(f_name), upper(l_name) from customers
where l_name = 'smith';

select substring(name,-3) from films;





select concat(substring(f_name,1,3), ' ',substring(l_name,1,3)) from customers;
