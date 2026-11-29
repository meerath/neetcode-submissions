class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        if(cost.length == 0) return 0
        if(cost.length == 1) return cost[0]
        var dp= []
        dp[0] = cost[0]
        dp[1] =  cost[1]
        for(var i = 2 ; i <= cost.length ; i++){
            dp[i] = Math.min(cost[i] + dp[i-1] , cost[i] + dp[i-2])
        }

         return Math.min(dp[cost.length-1], dp[cost.length-2])
        // return dp[dp.length - 1]
    }
}
