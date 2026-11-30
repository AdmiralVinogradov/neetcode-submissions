class Solution {
// время O(n): конструктор Set проходит по массиву один раз, add за O(1)
// память O(n): Set может хранить все n элементов
    hasDuplicate(nums: number[]): boolean {
        return (new Set<number>(nums)).size !== nums.length 
    }
}
