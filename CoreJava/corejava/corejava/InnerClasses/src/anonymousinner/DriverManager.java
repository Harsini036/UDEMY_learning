package anonymousinner;

public class DriverManager implements Connection{

	static Connection getConnection() {
		Connection con = new Connection() {

			@Override
			public void createStatement() {

				System.out.println("Anonymous inner classes method");

			}

		};

		return con;
	}

	@Override
	public void createStatement() {
		System.out.println("create statement inside driver manager");
	}
}
