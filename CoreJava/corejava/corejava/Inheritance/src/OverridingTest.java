import java.util.Vector;

public class OverridingTest {
	public static void main(String[] args) {
		Car car = new Car();
		System.out.println(car.fuel());
		System.out.println("Car id : "+ car.id);
		Bike bike = new Bike();
		System.out.println(bike.fuel());
		System.out.println("Bike id : "+ bike.id);
		Vehicle v = new Car();
		System.out.println("Car id using vehicle's object : "+ v.id);
	}
}
