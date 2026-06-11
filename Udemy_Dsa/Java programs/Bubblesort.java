import java.util.*;

public class Bubblesort{
    public static void main(String args[]){
        int data[] = new int[]{8,7,6,5,4,3,2};
        Bubblesort bs = new Bubblesort();
        bs.bubbleSort(data);
        System.out.println(Arrays.toString(data));
    }

    public void bubbleSort(int[] data){
        for(int i=0;i<data.length-1;i++){
            for(int j=0;j<data.length-1-i;j++){
                if(data[j]>data[j+1]){
                int temp = data[j];
                data[j]=data[j+1];
                data[j+1]=temp;
                }
                
            }
            System.out.println(Arrays.toString(data));
        }
    }
}