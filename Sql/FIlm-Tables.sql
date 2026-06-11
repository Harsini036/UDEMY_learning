use movie_booking;

describe films;

create table customers(
	id int primary key auto_increment,
    f_name varchar(45),
    l_name varchar(45) not null,
    email varchar(45) not null unique
    
);

show tables;
describe customers;

create table rooms(
	id int primary key auto_increment,
    name varchar(45) not null,
    no_seats int not null
);

describe rooms;

create table screenings(
	id int primary key auto_increment,
    film_id int not null,
    room_id int not null,
    start_time datetime not null,
    foreign key(film_id) references films(id),
    foreign key(room_id) references rooms(id)
);

describe screenings;

create table seats(
	id int primary key auto_increment,
    row char(1) not null,
    number int not null,
    room_id int not null,
    foreign key(room_id) references rooms(id)
    
);

describe seats;

create table bookings(
	id int primary key auto_increment,
    screening_id int not null,
    customer_id int not null,
    foreign key(screening_id) references screenings(id),
    foreign key(customer_id) references customers(id)
);

describe bookings;

create table reserved_seat(
	id int primary key auto_increment,
    booking_id int not null,
    seat_id int not null,
    foreign key(booking_id) references bookings(id),
    foreign key(seat_id) references seats(id)
);

describe reserved_seat;
