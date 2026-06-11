import java.util.*;
public class QuickSort {
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i=0;i<n;i++){
            arr[i] = sc.nextInt();
        }
        QuickSort is = new QuickSort();
        is.QuickSortfunc(arr,0,arr.length-1);
        System.out.println(Arrays.toString(arr));
    }

    public void QuickSortfunc(int[] a,int start,int end){
        if(start < end){
            int pivot = partition(a,start,end);
            QuickSortfunc(a, start, pivot-1);
            QuickSortfunc(a, pivot+1, end);
        }
        
}

     public int partition(int[] a,int start,int end){
        int temp;
        int pivot = a[end];
        int i=start;
        for(int j=start;j<end;j++){
            if(a[j] <= pivot){
                temp = a[i];
                a[i] = a[j];
                a[j] = temp;
                i++;
            }
        }
        temp = a[i];
        a[i] = a[end];
        a[end]= temp;

       return i;
        
     }
     


    
}
