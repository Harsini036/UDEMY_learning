

import java.util.Arrays;

/**
 * Implementation of Heap using arrays
 */
public class Heap1 {
	private Integer[] Heap1;
	private int currentPosition = -1;
	
	public Heap1(int size) {
		this.Heap1 = new Integer[size];
	}
	
	public void insert(int item) {
		if (isFull()) 
			System.out.println("Heap is full!");
		this.Heap1[++currentPosition] = item;
		percolateUp(currentPosition);
	}
	
	public int deleteRoot() {
		int result = Heap1[0];
		Heap1[0] = Heap1[currentPosition--];
		Heap1[currentPosition+1] = null;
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
					childToSwap = (Heap1[leftChild] > Heap1[rightChild]) ? leftChild : rightChild;
				
				if (Heap1[index] < Heap1[childToSwap]) {
					int tmp = Heap1[index];
					Heap1[index] = Heap1[childToSwap];
					Heap1[childToSwap] = tmp;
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
		while (i >= 0 && Heap1[i] < Heap1[index]) {
			int tmp = Heap1[i];
			Heap1[i] = Heap1[index];
			Heap1[index] = tmp;
			index = i;
			i = (index-1)/2;
		}
	}
	
	private boolean isFull() {
		return currentPosition == Heap1.length-1;
	}
	
	/**
	 * Heap1 Sort could be called in a Heap1 array, so we assume that this Heap1 was
	 * built up by calling insert repeatedly, and then we call Heap1Sort on it.
	 */
	public void Heap1Sort() {
		for (int i=0; i < currentPosition; i++) {
			int tmp = Heap1[0]; // max element
			Heap1[0] = Heap1[currentPosition-i]; // bring last element to the root
			Heap1[currentPosition-i] = tmp; // put max at the last of unsorted part
			percolateDown(0, currentPosition-i-1);
		}
	}
	
	@Override
	public String toString() {
		return Arrays.deepToString(this.Heap1);
	}
	
	//This builds a Heap1 from the given data array
	public static Heap1 Heap1ify(int[] data) {
		Heap1 Heap1 = new Heap1(data.length);
		for (int i=0; i < data.length; i++) {
			Heap1.insert(data[i]);
		}
		return Heap1;
	}
	
	public static void main(String[] args) {
		Heap1 Heap1 = new Heap1(10);
		Heap1.insert(10);
		Heap1.insert(15);
		Heap1.insert(27);
		Heap1.insert(5);
		Heap1.insert(2);
		Heap1.insert(21);
//		System.out.println(Heap1.deleteRoot());
		Heap1.Heap1Sort();
		System.out.println(Heap1);
		Heap1 another = Heap1.Heap1ify(new int[]{73,16,40,1,46,28,12,21,22,44,66,90,7});
		another.Heap1Sort();
		System.out.println(another);
	}
}
