create database test100;
show databases;
use test100;
create table test1(
 id int auto_increment primary key,
 name varchar(24) not null,
 address varchar(50));
 
 show tables;
 describe test1;
 
 alter table test1
 add column address1 varchar(20);
 
 alter table test1
 drop column address1;

 
 create table test2(
 id int auto_increment);
 
 truncate table test2;
  alter table test2
 add column address1 varchar(20);
 
insert into test2 (address1) values ("plot no 11-12");
select * from test2;

truncate table test2;

select * from test2;

drop table test2;
show tables;

alter table test1
add primary key (name);

alter table test1
drop primary key;

create table test2(
id int);

alter table test2
add primary key (id);

alter table test2
drop primary key;

alter table test2
add constraint fk1
foreign key (id) references test1(id);

describe test2;

insert into test1 (name,address) values ('rita','mdu'),('sheela','chennai');
select * from test1;
select * from test2;
insert into test2 (id) values (5);
alter table test2
drop constraint fk1;

alter table test2
add column id1 int;

describe test2;

alter table test2
drop constraint unqiue1;

alter table test2
add constraint unique1
unique (id1);

alter table test2
drop index unique1;

alter table test1
change `add` `add1`varchar(50);
describe test1;

alter table test1 modify name varchar(20); 
select * from test1;

select * from test1 where add1='chennai';
set SQL_SAFE_UPDATES = 0;

select * from test1 where id = 2;

delete from test1 where id = 1;
select * from test1;
insert into test1 (name,add1) values ('rita11','mdu1'),('sheela11','chennai1');

delete from test1 where name like "s_";


