import java.util.*;
public class TowerOfHanoi {
    /*
     No of Disc - No of moves

     1 -> 1
     2 -> 3
     3 -> 7

     ...

     7 -> 127

     If n is no. of discs, then no. of moves involved is (2^n)-1 --> O(2^n) time complexity
     */
    public static void main(String args[]){
        TowerOfHanoi toh = new TowerOfHanoi();
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();
        int result = toh.moves(N,'A','C','B');
        System.out.println("No of Moves for moving " + N +" disc are "+result);
    }

    public int moves(int DiscNo,char from,char to,char inter){
        int noOfMoves = 1;
        if(DiscNo==1){
            System.out.println("Move Disc "+ DiscNo + " from "+ from + " to "+ to);
            return 1;
            
        }
        else{
            noOfMoves += moves(DiscNo-1, from, inter, to);
            System.out.println("Move Disc "+ DiscNo + " from "+ from + " to " + to);
            noOfMoves += moves(DiscNo-1, inter, to, from);
            


        }
        return noOfMoves;
        

        
    }
    
}
