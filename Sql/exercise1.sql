-- exercise 1 --

use test1;
show tables;
describe addresses;
describe people;
describe pets;

-- primary key added to pets
alter table pets
add primary key(id);

alter table pets
add constraint fk_OwnerPet
foreign key (owner_id) references people(id);

alter table people
add column email varchar(40);

alter table people
add constraint u_email unique (email);

alter table pets change `name` `f_name` varchar(20);

alter table addresses modify postcode char(7);
