public class MinWeeklyInput {
    public static int minWeeklyInput(int[] costs, int weeks) {
        int n = costs.length;
        int[] dp = new int[n + 1];
        dp[0] = 0;

        for (int i = 1; i <= n; i++) {
            dp[i] = Integer.MAX_VALUE;
            for (int j = 1; j <= Math.min(i, weeks); j++) {
                int maxCost = 0;
                for (int k = i - j; k < i; k++) {
                    maxCost = Math.max(maxCost, costs[k]);
                }
                if (i - j == 0) {
                    dp[i] = Math.min(dp[i], maxCost);
                } else {
                    dp[i] = Math.min(dp[i], dp[i - j] + maxCost);
                }
            }
        }

        return dp[n];
    }

    public static void main(String[] args) {
        int[] costs = {1000, 500, 2000, 8000, 1500};
        int weeks = 3;
        System.out.println(minWeeklyInput(costs, weeks)); // Output: 9500
    }
}