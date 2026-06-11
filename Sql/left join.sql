use coffee_store;
update orders
set customer_id = null
where id = 1;
select * from orders;
select * from customers;

select o.id, c.id as custid,c.phone_no, c.l_name, o.order_time
from orders o left join customers c
on o.customer_id = c.id
order by o.order_time
limit 10;

select c.id as custid, o.id , c.phone_no, c.l_name, o.order_time
from customers c left join orders o
on c.id = o.customer_id
order by o.order_time;
-- limit 10;