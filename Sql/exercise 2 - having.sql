
use movie_booking;
select * from bookings;

select customer_id,screening_id,count(id) from bookings
group by customer_id;

select customer_id, screening_id,count(id) from bookings
group by customer_id, screening_id
having customer_id = 10;

select count(*) from bookings
where customer_id = 10;

select f.name,s.start_time,c.f_name,c.l_name,
count(b.id) from films f join screenings s on 
f.id = s.film_id join bookings b
on s.id = b.screening_id join customers c
on b.customer_id = c.id
group by f.name, c.l_name, c.f_name,
s.start_time
order by s.start_time;

-- exercise 2 --

select * from reserved_seats;
select * from bookings;
alter table `reserved_seat` rename to `reserved_seats`;

select b.customer_id, count(r.id)
from bookings b join reserved_seats r on b.id = r.booking_id
group by b.customer_id;

select * from films;
select * from screenings;

select f.name,f.length_min,count(s.id) from
films f inner join screenings s on f.id = s.film_id
group by f.name,f.length_min
having f.length_min > 120;




