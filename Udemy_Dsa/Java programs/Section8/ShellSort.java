import java.util.*;

public class ShellSort {

    public void shellSortFunc(int[] array1){

        int knuthNo = getMaxKnuthNo(array1.length);
        while(knuthNo >= 1){
            
            for(int i=0;i<knuthNo;i++){ 
                int gap = knuthNo;
                //int startIndex = i;
                /* while(i < array1.length){
                    int current = array1[i];
                    int j = i - knuthNo;
                    while(j>=0 && array1[j]>current){
                        array1[j+knuthNo] = array1[j];
                        j -= knuthNo;
                    }
                    array1[j+knuthNo] = current;
                    i += knuthNo;
                } */
                insertionSortForShell(array1,i,gap);

            }
            knuthNo = (knuthNo-1)/3;
            //System.out.println("knuth no :" + knuthNo);
        }
        //System.out.print(Arrays.toString(array1)+ " ");

    }

    public static void insertionSortForShell(int[] array1,int startIndex,int gap){
        int i = startIndex;
        while(i < array1.length){
            int current = array1[i];
                    int j = i - gap;
                    while(j>=0 && array1[j]>current){
                        array1[j+gap] = array1[j];
                        j -= gap;
                    }
                    array1[j+gap] = current;
                    i += gap;
        }
    }

    public int getMaxKnuthNo(int length){
        int h=1;
        while(h < length){
            h = 3 * h + 1;
        }
        //System.out.println("knuth no : "+ ((h-1)/3));
        return (h-1)/3;
    }
    public static void main(String args[]){
        
        int size = 100000;
        int[] array1 = new int[size];
        int[] array2 = new int[size];

        ShellSort ss = new ShellSort();
        InsertionSort is = new InsertionSort();
        Random rand = new Random();

        int upperbound = 10000;

        for(int i=0;i<array1.length;i++){
            array1[i] = rand.nextInt(upperbound);
            array2[i] = array1[i];
        }

        //using shell_sort
        long start_time = System.currentTimeMillis();
        ss.shellSortFunc(array1);
        long end_time = System.currentTimeMillis();
        System.out.println("Time taken for shell sort : "+(end_time - start_time));

        //normal insersion sort
        long start_time1 = System.currentTimeMillis();
        is.insertsortfunc(array2);
        long end_time1 = System.currentTimeMillis();
        System.out.println("Time taken for insertion sort : "+(end_time1 - start_time1));


    }
    
}
