select date(start_time) from screenings;
select * from screenings
where date(start_time) = '2017-10-03';

select month(start_time) from screenings;
select * from screenings
where month(start_time) = 4;

select datediff(curdate(),date(start_time))/365 from screenings;
select year(start_time) from screenings;

select * from screenings;

select film_id, start_time from screenings
where date(start_time) = '2017-10-20';

select * from screenings 
where date(start_time) between '2017-10-06' and '2017-10-13';

select * from screenings
where month(start_time) = 10;
