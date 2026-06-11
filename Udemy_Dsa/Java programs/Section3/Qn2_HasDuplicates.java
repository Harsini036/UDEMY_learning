import java.util.*;

public class Qn2_HasDuplicates{ //Time complexity -> O(n) with extra space
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);

        String s1 = sc.next();
        Qn2_HasDuplicates qn = new Qn2_HasDuplicates();

        //with extra space
        System.out.println("Method 1 ");
        boolean result = qn.hasDuplicateChars(s1);
        if(result)
           System.out.println("Has duplicates");
        else
        System.out.println("Doesn't have duplicates");

        //without extra space           //Time complexity -> O(nlogn)
        System.out.println("Method 2 ");
        result = qn.hasDuplicate(s1);
        if(result)
           System.out.println("Has duplicates");
        else
        System.out.println("Doesn't have duplicates");
    }

    public boolean hasDuplicateChars(String s){
        boolean flag = false;
        int[] ascii = new int[128];//no of ascii char
        char[] char_array = s.toCharArray();
        int x;
        for(char ch : char_array){
            x = ch;
            //System.out.println("ascii value of char : " +x);
            ascii[x] = ascii[x]+1;
            //System.out.println(ascii[x]);
        }
        for(int i=0;i<128;i++){
            //char a = (char)i;
            //System.out.println("Index : " + i + " char present : "+ a);
            if(ascii[i]>1){
                flag = true;
            }
        }
        return flag;
    }



    public boolean hasDuplicate(String s){
        
        char[] char_array = s.toCharArray();
        Arrays.sort(char_array);
        for(int i=0;i<char_array.length-1;i++){
            if(char_array[i]==char_array[i+1])
               return true;
            else 
               continue;

        }
        return false;
        
        
    }
}