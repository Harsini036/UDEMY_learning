import java.util.*;

public class SelectionSort{
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i=0;i<n;i++){
            arr[i] = sc.nextInt();
        }
        SelectionSort ss = new SelectionSort();
        ss.SelectionSortfunc(arr);
        System.out.println(Arrays.toString(arr));
    }

    public void SelectionSortfunc(int[] a){
        for(int i=0;i<a.length-1;i++){
            int minIndex = i;
            for(int j=i+1;j<a.length;j++)
               if(a[j]<a[minIndex])
                  minIndex=j;
            int temp = a[minIndex];
            a[minIndex] = a[i];
            a[i] = temp;
            System.out.println(Arrays.toString(a));
        }
        
            
        }

    

}