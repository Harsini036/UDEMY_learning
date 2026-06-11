import java.util.*;

public class Qn1_EmployeeSorter {
    private Employee[] employees1;

    public Qn1_EmployeeSorter(int size){
        this.employees1 = new Employee[size];
    }

    public void employee_sorter(){
        for(int i=0;i<employees1.length;i++){
            Employee current = employees1[i];

            int j = i-1;
            while((j>=0) && (employees1[j].getEmployeeNumber() > current.getEmployeeNumber())){
                employees1[j+1]= employees1[j];
                j--;
            }
            employees1[j+1] = current;
        }
        


    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String firstname,lastname,email_id;
        int emp_id;
        System.out.println("Enter the number of records :");
        int N = sc.nextInt();
        Qn1_EmployeeSorter qn = new Qn1_EmployeeSorter(N);

        for(int i=0;i<N;i++){
            System.out.println("Enter the detail of the employee :");
            emp_id = sc.nextInt();
            firstname = sc.next();
            lastname = sc.next();
            email_id = sc.next();
            Employee e = new Employee(emp_id,firstname,lastname,email_id);
            qn.employees1[i] = e;
        }
        qn.employee_sorter();
        System.out.println(Arrays.deepToString(qn.employees1));

        
        
    }
    
}

class Employee{
    private int employeeNumber;
    private String firstName;
    private String lastName;
    private String email_id;

    public Employee(int employeeNumber, String firstName, String lastName,
			String email) {
		this.employeeNumber = employeeNumber;
		this.firstName = firstName;
		this.lastName = lastName;
		this.email_id = email;
	}
	

    public int getEmployeeNumber() {
        return employeeNumber;
    }
    public void setEmployeeNumber(int employeeNumber) {
        this.employeeNumber = employeeNumber;
    }
    public String getFirstName() {
        return firstName;
    }
    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
    public String getLastName() {
        return lastName;
    }
    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
    public String getEmail_id() {
        return email_id;
    }
    public void setEmail_id(String email_id) {
        this.email_id = email_id;
    }

    public String toString() {
		return this.employeeNumber + " : " + this.email_id;
	}
    
    

}
 

 /* public class Qn1_EmployeeSorter {
	private Employee[] employees;
	
	public Qn1_EmployeeSorter(int size) {
		this.employees = new Employee[size];
	}
	
	public void sort() {
		for (int i = 0; i < employees.length; i++) {
			Employee current = employees[i];
			int j = i-1;
			while (j >=0 && employees[j].employeeNumber >= current.employeeNumber) {
				employees[j+1] = employees[j];
				j--;
			}
			employees[j+1] = current;
		}
	}
	
	public static void main(String[] args) {
		Qn1_EmployeeSorter sorter = new Qn1_EmployeeSorter(4);
		Employee emp1 = new Employee(100000009, "John","Doe", "john.doe@dsnalgos.com");
		sorter.employees[0] = emp1;
		Employee emp2 = new Employee(100000002, "Patrick","Dwight", "patrick.dwight@dsnalgos.com");
		sorter.employees[1] = emp2;
		Employee emp3 = new Employee(100000011, "Marlo","Thomas", "marlo.thomas@dsnalgos.com");
		sorter.employees[2] = emp3;
		Employee emp4 = new Employee(100000004, "Barbara","Weatherspoon", "barbara.weatherspoon@dsnalgos.com");
		sorter.employees[3] = emp4;
		sorter.sort();
		System.out.println(Arrays.deepToString(sorter.employees));
	}
	
}

class Employee {
	public int employeeNumber;
	public String firstName;
	public String lastName;
	public String email;
	
	public Employee(int employeeNumber, String firstName, String lastName,
			String email) {
		this.employeeNumber = employeeNumber;
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
	}
	
	public String toString() {
		return this.employeeNumber + " : " + this.email;
	}

}
 */