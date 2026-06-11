import java.util.*;
public class SelectionSort {
    public static void main(String args[]){
        int data[] = new int[]{5,6,4,3,2};
        SelectionSort bs = new SelectionSort();
        bs.selectionSort(data);
        System.out.println(Arrays.toString(data));
    }

    public void selectionSort(int[] data){
        for(int i=0;i<data.length-1;i++){
            for(int j=i+1;j<data.length;j++){
                if(data[i]>data[j]){
                int temp = data[j];
                data[j]=data[i];
                data[i]=temp;
                }
                
            }
            System.out.println(Arrays.toString(data));
        }
    }
    
}
