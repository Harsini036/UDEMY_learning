import java.util.*;

public class InsertionSort {
    public static void main(String args[]){
        int[] a = new int[]{1,2,3,7,5,6,9};
        InsertionSort is = new InsertionSort();
        is.insertsortfunc(a);
    }

    public void insertsortfunc(int[] a){
        for(int i=0;i<a.length;i++){
            int current = a[i];
            int j = i-1;
            while(j>=0 && a[j]>current){
                a[j+1] = a[j];
                j--;
            }
            a[j+1]=current;
        }
        //System.out.println(Arrays.toString(a));
    }
    
}
