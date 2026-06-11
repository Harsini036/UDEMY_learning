use coffee_store;

select * from customers
where l_name in ('Taylor','Bluth','Armstrong');

select * from customers
where f_name not in ('Katie','Michael');

select * from products
where price like '3%';

select * from products
where coffee_origin like '%c_';

select * from products
order by price desc;

select * from customers
order by l_name;

select * from orders
where customer_id = 2
order by order_time asc;

select * from products;

select name, price,coffee_origin from products
where coffee_origin in ('Columbia','Indonesia')
order by name asc;

select * from orders;

select * from orders
where order_time between '2017-02-01' and '2017-02-28'
and customer_id in (2,4,6,8)
order by customer_id,order_time;

select * from customers
where l_name like '%ar%';

select distinct l_name from customers
order by l_name;

select * from orders
where customer_id = 1 and order_time like '2017-02%'
order by order_time
limit 3;

select name,price as retail_price, coffee_origin
from products;

select products.name,orders.order_time
from orders inner join products on orders.product_id = products.id;

select p.name,p.price,o.order_time
from orders o inner join products p on o.product_id = p.id
order by o.order_time;