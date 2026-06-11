

import java.util.Arrays;

/**
 * Implementation of Heap using arrays
 */
public class AscendingHeap1 {
	private Integer[] AscendingHeap1;
	private int currentPosition = -1;
	
	public AscendingHeap1(int size) {
		this.AscendingHeap1 = new Integer[size];
	}
	
	public void insert(int item) {
		if (isFull()) 
			System.out.println("Heap is full!");
		this.AscendingHeap1[++currentPosition] = item;
		percolateUp(currentPosition);
	}
	
	public int deleteRoot() {
		int result = AscendingHeap1[0];
		AscendingHeap1[0] = AscendingHeap1[currentPosition--];
		AscendingHeap1[currentPosition+1] = null;
		percolateDown(0,-1);
		return result;
	}
	
	private void percolateDown(int index, int upto) {
		if (upto < 0) upto = currentPosition;
		while (index <= upto) {
			int leftChild = 2 * index + 1;
			int rightChild = 2 * index + 2;
			if (leftChild <= upto) {
				int childToSwap;
				if (rightChild > upto)
					childToSwap = leftChild;
				else
					childToSwap = (AscendingHeap1[leftChild] < AscendingHeap1[rightChild]) ? leftChild : rightChild;
				
				if (AscendingHeap1[index] > AscendingHeap1[childToSwap]) {
					int tmp = AscendingHeap1[index];
					AscendingHeap1[index] = AscendingHeap1[childToSwap];
					AscendingHeap1[childToSwap] = tmp;
				} else {
					break;
				}
				index = childToSwap;
			} else {
				break;
			}
			
		}
	}
	
	private void percolateUp(int index) {
		int i = (index-1)/2; //parent index
		while (i >= 0 && AscendingHeap1[i] > AscendingHeap1[index]) {
			int tmp = AscendingHeap1[i];
			AscendingHeap1[i] = AscendingHeap1[index];
			AscendingHeap1[index] = tmp;
			index = i;
			i = (index-1)/2;
		}
	}
	
	private boolean isFull() {
		return currentPosition == AscendingHeap1.length-1;
	}
	
	/**
	 * AscendingHeap1 Sort could be called in a AscendingHeap1 array, so we assume that this AscendingHeap1 was
	 * built up by calling insert repeatedly, and then we call AscendingHeap1Sort on it.
	 */
	public void AscendingHeap1Sort() {
		for (int i=0; i < currentPosition; i++) {
			int tmp = AscendingHeap1[0]; // min element
			AscendingHeap1[0] = AscendingHeap1[currentPosition-i]; // bring last element to the root
			AscendingHeap1[currentPosition-i] = tmp; // put min at the last of unsorted part
			percolateDown(0, currentPosition-i-1);
		}
	}
	
	@Override
	public String toString() {
		return Arrays.deepToString(this.AscendingHeap1);
	}
	
	//This builds a AscendingHeap1 from the given data array
	public static AscendingHeap1 AscendingHeap1ify(int[] data) {
		AscendingHeap1 AscendingHeap1 = new AscendingHeap1(data.length);
		for (int i=0; i < data.length; i++) {
			AscendingHeap1.insert(data[i]);
		}
		return AscendingHeap1;
	}
	
	public static void main(String[] args) {
		AscendingHeap1 AscendingHeap1 = new AscendingHeap1(10);
		AscendingHeap1.insert(10);
		AscendingHeap1.insert(15);
		AscendingHeap1.insert(27);
		AscendingHeap1.insert(5);
		AscendingHeap1.insert(2);
		AscendingHeap1.insert(21);
		System.out.println(AscendingHeap1.deleteRoot());
		AscendingHeap1.AscendingHeap1Sort();
		System.out.println(AscendingHeap1);
		AscendingHeap1 another = AscendingHeap1.AscendingHeap1ify(new int[]{73,16,40,1,46,28,12,21,22,44,66,90,7});
		another.AscendingHeap1Sort();
		System.out.println(another);
	}
}
 
    

