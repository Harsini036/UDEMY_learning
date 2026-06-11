package assertions;

public class AssertDemo {

	public static void main(String[] args) {

		int withdrawalAmount = 200;
		int currentBalance = 100;

		assert (withdrawalAmount <= currentBalance):"Withdrawl amount is more than current balance";

	}

}
