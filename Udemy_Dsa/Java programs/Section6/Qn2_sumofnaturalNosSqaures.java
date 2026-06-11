import java.util.*;
public class Qn2_sumofnaturalNosSqaures {
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        

        Qn2_sumofnaturalNosSqaures qn = new Qn2_sumofnaturalNosSqaures();
        int result = qn.sumOfNaturalNosSqaure_recursion(n);
        System.out.println("Result - "+ result);
    }

    public int sumOfNaturalNosSqaure_recursion(int n){
        if(n==1)
          return 1;
        else{
            return n*n + sumOfNaturalNosSqaure_recursion(n-1);
        }

        

    }
    
}
