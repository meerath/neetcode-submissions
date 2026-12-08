class Solution:
    def maxArea(self, heights: List[int]) -> int:
        maxCap = 0
        i = 0
        j = len(heights) - 1
        while j >= i:
            cap = (j-i) * min(heights[i], heights[j])
            maxCap = max(maxCap, cap)
            if  heights[i] > heights[j]:
                j= j-1
            else : 
                i = i+1
        return maxCap  

        