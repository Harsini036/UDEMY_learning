import java.util.*;

public class CountingSort{
    public static void main(String args[]){
        /* Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); */

        int array[] = new int[]{2,1,10,2,9,2,1,8,7,1,10};
        //System.out.println(array.length);
        CountingSort cs = new CountingSort();
        cs.countingSortFunc(array);
    }


    //counting sort implementation
    public void countingSortFunc(int a[]){
        int temp[] = new int[10];

        for(int i=0;i<a.length;i++){ //filling the temp array
            temp[a[i]-1]++; 
        }
        int k=0;
        for(int i=0;i<temp.length;i++){
            for(int j=0;j<temp[i];j++){
                a[k++] = i+1;
            }
        }

        System.out.println("After counting sort :");
        System.out.println(Arrays.toString(a));
    }
}