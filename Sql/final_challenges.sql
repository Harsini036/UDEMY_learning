select name,length_min from films where length_min > 120;

select max(id) from (select film_id,count(id) as id from screenings 
group by film_id) b;

select f.name,count(film_id) as showings from films f
join screenings s on f.id = s.film_id
group by film_id
order by showings desc
limit 1;

select count(id) from bookings where 
screening_id in(select id from screenings where film_id = 
(select id from films where name = 'Jigsaw'));

select c.f_name,c.l_name,(select count(customer_id) from bookings
group by customer_id having customer_id = c.id) as count from customers c
order by count desc, f_name,l_name
limit 5;

select * from films;
select * from screenings;

select film_id, count(film_id) from screenings
group by film_id;

select * from rooms;

select f.name,f.id as filmid,(select count(film_id) from screenings
group by film_id having film_id = f.id) as count from films f;


select film_id as filmid,count(film_id) as count from screenings 
group by film_id,room_id having room_id = (select id from rooms where name = 'Chaplin')
order by count desc
limit 1;


select film_id, count(film_id) from screenings
group by film_id having room_id = 1;

select f.name,count(r.name) as no_of_screenings from films f join
screenings s on f.id = s.film_id
join rooms r on r.id = s.room_id where r.name = 'Chaplin'
group by f.name
order by  no_of_screeningscustomers desc
limit 1;


select count(distinct id) from customers where id in (select customer_id from bookings);

