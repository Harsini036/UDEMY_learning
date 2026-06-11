import java.util.*;

public class Qn1_sum{
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int y = sc.nextInt();

        Qn1_sum qn = new Qn1_sum();
        int result = qn.sum_recursion(x,y);
        System.out.println("Result - "+ result);
    }

    public int sum_recursion(int x,int y){
        if(x==0)
           return y;
        else
           return (1+sum_recursion(x-1, y));

    }
}