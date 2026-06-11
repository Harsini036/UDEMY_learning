public class MarketingCampaigns {

    public static int minSumOfWeeklyInputs(int[] costs, int weeks) {
        int left = getMax(costs);  // Minimum possible maximum cost
        int right = getSum(costs); // Maximum possible maximum cost

        // Perform binary search
        while (left < right) {
            int mid = (left + right) / 2;

            // If we can split the campaigns into weeks with max cost of 'mid'
            if (canDivide(costs, weeks, mid)) {
                right = mid; // Try to find a smaller maximum cost
            } else {
                left = mid + 1; // Increase the maximum cost
            }
        }

        // At this point, 'left' is the minimum possible maximum cost per week
        return left; // This will be the minimized maximum input cost
    }

    // Check if we can divide campaigns into 'weeks' with max cost of 'maxAllowed'
    private static boolean canDivide(int[] costs, int weeks, int maxAllowed) {
        int currentSum = 0;
        int countWeeks = 1; // Start with one week

        for (int cost : costs) {
            // If adding the current cost exceeds the maximum allowed for the week
            if (currentSum + cost > maxAllowed) {
                countWeeks++; // Start a new week
                currentSum = cost; // Reset current sum to current cost

                // If we exceed the number of allowed weeks, return false
                if (countWeeks > weeks) {
                    return false;
                }
            } else {
                currentSum += cost; // Accumulate the cost for the current week
            }
        }
        return true; // Successfully divided within the allowed weeks
    }

    // Helper function to get the maximum campaign cost
    private static int getMax(int[] costs) {
        int max = costs[0];
        for (int cost : costs) {
            if (cost > max) {
                max = cost;
            }
        }
        return max;
    }

    // Helper function to get the total sum of all campaign costs
    private static int getSum(int[] costs) {
        int sum = 0;
        for (int cost : costs) {
            sum += cost;
        }
        return sum;
    }

    public static void main(String[] args) {
        int[] costs = {1000, 500, 2000, 8000, 1500};
        int weeks = 3;
        System.out.println("Minimum sum of weekly inputs: " + minSumOfWeeklyInputs(costs, weeks));  // Expected Output: 9500
    }
}
