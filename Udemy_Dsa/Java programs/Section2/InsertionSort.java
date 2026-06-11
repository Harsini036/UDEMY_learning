import java.util.*;
public class InsertionSort {
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i=0;i<n;i++){
            arr[i] = sc.nextInt();
        }
        InsertionSort is = new InsertionSort();
        is.InsertionSortfunc(arr);
        System.out.println(Arrays.toString(arr));
    }

    public void InsertionSortfunc(int[] a){
        for(int i=0;i<a.length;i++){
            int current = a[i];
            int j=i-1;
            while((j>=0) && (a[j]>current)){
                a[j+1] = a[j];
                j--;
            }
            a[j+1]= current;
            System.out.println(Arrays.toString(a));
        }
        
    }
    
}
