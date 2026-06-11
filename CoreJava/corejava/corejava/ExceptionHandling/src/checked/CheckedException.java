package checked;

import java.io.FileDescriptor;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

public class CheckedException {

	void readFile() throws FileNotFoundException{
			FileInputStream fis = new FileInputStream("");
		
	}

	public static void main(String[] args) throws FileNotFoundException{
		try{
			CheckedException ce = new CheckedException();
			ce.readFile();
		}
		catch(FileNotFoundException e){
			System.out.println("Enter crt file name");
		}


	}



}
