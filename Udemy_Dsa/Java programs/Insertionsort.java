import java.util.*;
public class Insertionsort {
    public static void main(String args[]){
        int data[] = new int[]{5,6,4,3,2};
        int data1[] = new int[]{5,6,4,3,2,10,12,1};
        Insertionsort bs = new Insertionsort();
        bs.insertionSort(data);
        System.out.println(Arrays.toString(data));
    }

    public void insertionSort(int[] data){
        for(int i=0;i<data.length-1;i++){
            for(int j=i+1;j>0;j--){
                if(data[j] < data[j-1]){
                    int temp = data[j];
                    data[j]= data[j-1];
                    data[j-1]= temp;
                }
                
            }
            System.out.println(Arrays.toString(data));
        }
            
        }
    }
    

