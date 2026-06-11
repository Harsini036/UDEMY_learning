select  count(*) from bookings b inner join
screenings s on b.screening_id = s.id
where b.customer_id = 10 and s.start_time like
'2017%';

select * from screenings;

select * from films;

select count(*) from films f inner join screenings s
on f.id = s.film_id where f.name = 'Blade Runner 2049'
and s.start_time like '2017-10%';

select count(s.id) from films f inner join screenings s
on f.id = s.film_id where f.name = 'Blade Runner 2049' and
s.start_time like '2017-10%';

select * from bookings;

select count(distinct(b.customer_id)) from
bookings b inner join screenings s
on b.screening_id = s.id
and s.start_time like '2017-10%';