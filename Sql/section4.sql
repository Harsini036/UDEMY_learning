-- section 4 --
use test1;
describe pets;
alter table pets change `species` `animal_type` varchar(20);

alter table pets change `animal_type` `species` varchar(20);

-- change columns' datatype --

alter table addresses modify city varchar(30);

describe addresses;
