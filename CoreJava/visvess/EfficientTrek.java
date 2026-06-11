import java.util.*;

public class EfficientTrek {

    public static int efficientTrek(int[] trails, int record) {
        // The longest single trail is the minimum possible maximum
        int left = getMax(trails);
        // The total sum of all trails is the maximum possible maximum
        int right = getSum(trails);

        // Perform binary search between the longest single trail and the sum of all trails
        while (left < right) {
            int mid = left + (right - left) / 2;

            // Check if it's possible to partition trails into 'record' days with maxSumPerDay as 'mid'
            if (canPartition(trails, record, mid)) {
                right = mid;  // If feasible, try a smaller maximum sum
            } else {
                left = mid + 1;  // If not feasible, increase the limit
            }
        }

        // 'left' will be the minimum possible sum of the longest trails
        return left;
    }

    // Helper function to check if we can partition trails into 'record' days such that no day's sum exceeds maxSumPerDay
    private static boolean canPartition(int[] trails, int record, int maxSumPerDay) {
        int days = 1;
        int currentSum = 0;

        for (int trail : trails) {
            // If the current trail cannot be added to the current day's sum without exceeding maxSumPerDay
            if (currentSum + trail > maxSumPerDay) {
                days++;  // Start a new day
                currentSum = trail;  // This trail starts the new day
                if (days > record) {
                    return false;  // If too many days are required, it's not feasible
                }
            } else {
                currentSum += trail;  // Add the trail to the current day's sum
            }
        }

        return true;  // The partitioning is feasible within the allowed number of days
    }

    // Get the maximum element in the array (the lower bound for binary search)
    private static int getMax(int[] trails) {
        int max = trails[0];
        for (int trail : trails) {
            if (trail > max) {
                max = trail;
            }
        }
        return max;
    }

    // Get the sum of elements in the array (the upper bound for binary search)
    private static int getSum(int[] trails) {
        int sum = 0;
        for (int trail : trails) {
            sum += trail;
        }
        return sum;
    }

    // Example usage
    public static void main(String[] args) {
        int[] trails = {10, 5, 9, 3, 8, 15};
        int record = 2;

        System.out.println("Minimum sum of longest trails: " + efficientTrek(trails, record));  // Output should be 25
    }
}
