import java.util.*;
public class MergeSort {
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i=0;i<n;i++){
            arr[i] = sc.nextInt();
        }
        MergeSort is = new MergeSort();
        is.MergeSortfunc(arr,0,arr.length-1);
        System.out.println(Arrays.toString(arr));
    }

    public void MergeSortfunc(int[] a,int start,int end){
        if(start < end){
            int mid = (start + end)/2;
            MergeSortfunc(a, start, mid);
            MergeSortfunc(a, mid+1, end);
            Merge(a,start,mid,end);
            System.out.println(Arrays.toString(a));
        }
}

public void Merge(int[] a,int start,int mid,int end){
    int n1 = mid - start +1;
    int n2 = end-mid;
    int left[] = new int[n1];
    int right[] = new int[n2];

    for(int i=0;i<n1;i++){
        left[i] = a[start+i];
    }

    for(int j=0;j<n2;j++){
        right[j] = a[mid+1+j];
    }
    System.out.println(Arrays.toString(left)+" "+ Arrays.toString(right));
    int i=0,j=0;
    int k=start;
    while(i<n1 && j<n2){
        if(left[i] < right[j]){
            a[k++] = left[i++];

        }
        else{
            a[k++]=right[j++];
        }
    }

    //copying remaining elements
    while(i<n1){
        a[k++] = left[i++];
    }

    while(j<n2){
        a[k++] = right[j++];
    }
}
    
}
