select * from products;

select * from products
where price >= 3;

select * from customers
where phone_no  is not null;

select f_name, phone_no from customers
where gender = 'F' and l_name = 'Bluth';

select * from products;

select * from products
where price > 3 or coffee_origin='SriLanka';

select * from customers
where gender = 'M' and phone_no is null;