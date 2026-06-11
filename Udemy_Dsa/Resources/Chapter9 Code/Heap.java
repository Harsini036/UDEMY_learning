import java.util.Arrays; //heap (max element - 1st)

public class Heap{
	private int[] heap;
	int size;
	int curr = -1;

	public Heap(int size){
		this.heap = new int[size];
		this.size = size;
	}

	public boolean isFull(){
		if(this.heap.length==size-1)
		return true;
		else return false;
	}

	public void insert(int data){
		if(isFull()) System.out.println("Heap full");
		else{
			this.heap[++curr] = data;
			percolateUp(curr);
		}
	}

	public void percolateUp(int curr){
		int parent = (curr-1)/2;
		while(parent >= 0 && heap[parent] < heap[curr]){
			int temp = heap[parent];
		    heap[parent] = heap[curr];
			heap[curr] = temp;
			curr = parent;
			parent = (curr-1)/2;
		}
		
	}

	public void deleteRoot(){
		int root = heap[0];
		heap[0] = heap[curr--];
		heap[curr+1] = 0;
		System.out.println("Root element removed :" + root);
		percolateDown(0,-1);

	}

	public void percolateDown(int start,int end){
		if(end < 0) end = curr;
		while(start<=end){
			int leftChild = 2 * start + 1;
			int rightChild = 2* start + 2;
			if(leftChild <= end){
				int swapchild;
				if(rightChild>end){
					swapchild = leftChild;
				}
				else{
					swapchild = (heap[leftChild] > heap[rightChild]) ? leftChild :rightChild;
				}
				if(heap[start] < heap[swapchild]){
					int temp = heap[start] ;
					heap[start] = heap[swapchild];
					heap[swapchild] = temp;
				}
				else{
					break;
				}
				start = swapchild;
			}
			else{
				break;
			}

		}
	}

	@Override
	public String toString() {
		return Arrays.toString(this.heap);
	}

	public void heapSort(){
		for(int i=0;i<curr;i++){
			int max = heap[0];
			heap[0] = heap[curr-i];
			heap[curr-i] = max; //max element to the end
			percolateDown(0, curr-i-1); 


		}
		
	}

	public void Heapify(int[] data) {
		Heap heap2 = new Heap(15);
		for(int i=0;i<data.length;i++){
			heap2.insert(data[i]);
		}
		heap2.heapSort();
		System.out.println(heap2);
		
	}

	public static void main(String args[]){
		//Heap heap1 = new Heap(10);
		Heap Heap1 = new Heap(10);
		Heap1.insert(10);
		Heap1.insert(15);
		Heap1.insert(27);
		Heap1.insert(5);
		Heap1.insert(2);
		Heap1.insert(21);
        Heap1.deleteRoot();
		Heap1.deleteRoot();
		Heap1.heapSort();
		System.out.println(Heap1);
		Heap1.Heapify(new int[]{73,16,40,1,46,28,12,21,22,44,66,90,7});
		
		
	}
}