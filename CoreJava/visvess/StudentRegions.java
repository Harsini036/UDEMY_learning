import java.util.Stack;

public class StudentRegions {
    
    public static int sumOfRegions(int[] heights) {
        int n = heights.length;
        int[] left = new int[n];  // stores how far the region extends to the left
        int[] right = new int[n]; // stores how far the region extends to the right

        // Monotonic stack for finding the left limits
        Stack<Integer> stack = new Stack<>();
        for (int i = 0; i < n; i++) {
            // Keep popping from stack while heights of students in the stack are less than or equal to the current student's height
            while (!stack.isEmpty() && heights[stack.peek()] <= heights[i]) {
                stack.pop();
            }
            if (stack.isEmpty()) {
                left[i] = i + 1; // No taller student on the left
            } else {
                left[i] = i - stack.peek();
            }
            stack.push(i);
        }

        // Clear the stack for finding the right limits
        stack.clear();

        // Monotonic stack for finding the right limits
        for (int i = n - 1; i >= 0; i--) {
            // Keep popping from stack while heights of students in the stack are less than or equal to the current student's height
            while (!stack.isEmpty() && heights[stack.peek()] <= heights[i]) {
                stack.pop();
            }
            if (stack.isEmpty()) {
                right[i] = n - i; // No taller student on the right
            } else {
                right[i] = stack.peek() - i;
            }
            stack.push(i);
        }

        // Calculate the total sum of regions
        int sumOfRegions = 0;
        for (int i = 0; i < n; i++) {
            // Each student's region is determined by the number of students to the left and right where their height is the maximum
            sumOfRegions += left[i] + right[i] - 1;
        }

        return sumOfRegions;
    }

    public static void main(String[] args) {
        int[] heights = {1, 1, 1,1};
        System.out.println("Sum of regions: " + sumOfRegions(heights));  // Expected Output: 5
    }
}
