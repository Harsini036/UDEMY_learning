use coffee_store;

select p.name, p.price, c.f_name,c.l_name,o.order_time
from products p join orders o on p.id = o.product_id 
join customers c on c.id = o.customer_id;

-- exercise --

select * from orders;
select * from customers;

select o.id as order_id, c.phone_no , c.f_name
from orders o inner join customers c
on o.customer_id = c.id
where o.product_id = 4;

select p.name, o.order_time from
products p inner join orders o 
on p.id = o.product_id
where p.name = 'Filter' and o.order_time between '2017-01-15' and '2017-02-14';

select p.name, p.price, o.order_time, c.f_name
from products p join orders o on p.id = o.product_id
join customers c on o.customer_id = c.id
where c.gender = 'F'
and o.order_time between '2017-01-01' and '2017-01-31';

SELECT p.name, p.price, o.order_time FROM products p
JOIN orders o ON p.id = o.product_id
JOIN customers c ON o.customer_id = c.id
WHERE c.gender = 'F'
AND o.order_time BETWEEN '2017-01-01' AND '2017-01-31';
