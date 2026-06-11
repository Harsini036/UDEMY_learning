import java.util.*;
public class Qn3_Anagrams {
    public static void main(String args[]){ //Time complexity - O(n)
        Scanner sc = new Scanner(System.in);

        String s1 = sc.next();
        
        String s2 = sc.next();
        
        Qn3_Anagrams qn = new Qn3_Anagrams();
        //with extra space
        
        boolean result = qn.isAnagram(s1,s2);
        if(result)
           System.out.println("Is anagram");
        else
        System.out.println("Not an anagram");

    
    }


    public boolean isAnagram(String s1,String s2){
        //base case
        if(s1.length() != s2.length()){
            return false;
        }

        int[] ascii = new int[128];
        char ch;
        int x;
        for(int i=0;i<s1.length();i++){
            ch = s1.charAt(i);
            x = ch; //char to int
            ascii[x]++;
            ch = s2.charAt(i);
            x = ch; //char to int
            ascii[x]--;

        }

        // for(int i=0;i<s2.length();i++){
        //     ch = s2.charAt(i);
        //     x = ch; //char to int
        //     ascii[x]++;

        // }

        //in ascii int -> for anagrams values should be either 0 or 2

        for(int z : ascii){
            if(z!=0){
                return false;
            }
        }
        return true;

    }

    
}
