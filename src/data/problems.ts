import type { Problem } from '../types';

export const problems: Problem[] = [
  // ===================== SLIDING WINDOW =====================
  {
    id: 'max-sum-subarray-k',
    title: 'Maximum Sum Subarray of Size K',
    difficulty: 'Easy',
    patternId: 'sliding-window',
    description: `Given an array of integers and a number k, find the maximum sum of any contiguous subarray of size k.

**Example:**
- Input: arr = [2, 1, 5, 1, 3, 2], k = 3
- Output: 9
- Explanation: Subarray [5, 1, 3] has the maximum sum of 9.`,
    examples: [
      { input: 'arr = [2, 1, 5, 1, 3, 2], k = 3', output: '9', explanation: '[5, 1, 3] = 9' },
      { input: 'arr = [2, 3, 4, 1, 5], k = 2', output: '7', explanation: '[3, 4] = 7' },
    ],
    constraints: ['1 ≤ k ≤ arr.length ≤ 10⁵', '-10⁴ ≤ arr[i] ≤ 10⁴'],
    hints: [
      'Calculate the sum of the first k elements.',
      'Slide the window: subtract arr[i-k] and add arr[i].',
      'Track the maximum sum seen so far.',
    ],
    solutions: {
      python: `def max_sum_subarray(arr: list[int], k: int) -> int:
    window_sum = sum(arr[:k])
    max_sum = window_sum
    
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    
    return max_sum

# Time: O(n), Space: O(1)`,
      javascript: `function maxSumSubarray(arr, k) {
  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  let maxSum = windowSum;
  
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }
  
  return maxSum;
}`,
      java: `public int maxSumSubarray(int[] arr, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    int maxSum = windowSum;
    
    for (int i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`,
      cpp: `int maxSumSubarray(vector<int>& arr, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    int maxSum = windowSum;
    
    for (int i = k; i < arr.size(); i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = max(maxSum, windowSum);
    }
    return maxSum;
}`,
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    companies: ['Amazon', 'Google', 'Microsoft'],
    frequency: 5,
  },
  {
    id: 'average-subarray-k',
    title: 'Average of Subarrays of Size K',
    difficulty: 'Easy',
    patternId: 'sliding-window',
    description: `Given an array of integers and a number k, find the average of all contiguous subarrays of size k.`,
    examples: [
      { input: 'arr = [1, 3, 2, 6, -1, 4, 1, 8, 2], k = 5', output: '[2.2, 2.8, 2.4, 3.6, 2.8]' },
    ],
    constraints: ['1 ≤ k ≤ arr.length ≤ 10⁵'],
    hints: ['Compute the first window sum', 'Slide and divide by k each time'],
    solutions: {
      python: `def avg_subarrays(arr: list[int], k: int) -> list[float]:
    result = []
    window_sum = sum(arr[:k])
    result.append(window_sum / k)
    
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        result.append(window_sum / k)
    
    return result`,
      javascript: `function avgSubarrays(arr, k) {
  const result = [];
  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  result.push(windowSum / k);
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    result.push(windowSum / k);
  }
  return result;
}`,
      java: `public double[] avgSubarrays(int[] arr, int k) {
    double[] result = new double[arr.length - k + 1];
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    result[0] = (double) windowSum / k;
    for (int i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        result[i - k + 1] = (double) windowSum / k;
    }
    return result;
}`,
      cpp: `vector<double> avgSubarrays(vector<int>& arr, int k) {
    vector<double> result;
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    result.push_back((double)windowSum / k);
    for (int i = k; i < arr.size(); i++) {
        windowSum += arr[i] - arr[i - k];
        result.push_back((double)windowSum / k);
    }
    return result;
}`,
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    companies: ['Apple', 'Adobe'],
    frequency: 3,
  },
  {
    id: 'longest-substring-no-repeat',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    patternId: 'sliding-window',
    description: `Given a string s, find the length of the longest substring without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: '"abc" is the longest without repeating' },
      { input: 's = "bbbbb"', output: '1', explanation: '"b" is the only unique character' },
    ],
    constraints: ['0 ≤ s.length ≤ 5·10⁴', 's consists of English letters, digits, symbols, and spaces'],
    hints: ['Use a hash map to store the last seen index of each character', 'Move left pointer to max(left, last_seen + 1)'],
    solutions: {
      python: `def length_of_longest_substring(s: str) -> int:
    char_index = {}
    max_len = 0
    left = 0
    
    for right, char in enumerate(s):
        if char in char_index and char_index[char] >= left:
            left = char_index[char] + 1
        char_index[char] = right
        max_len = max(max_len, right - left + 1)
    
    return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {
  const charIndex = new Map();
  let maxLen = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    if (charIndex.has(s[right]) && charIndex.get(s[right]) >= left) {
      left = charIndex.get(s[right]) + 1;
    }
    charIndex.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      java: `public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> map = new HashMap<>();
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (map.containsKey(c) && map.get(c) >= left)
            left = map.get(c) + 1;
        map.put(c, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    unordered_map<char, int> charIndex;
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.size(); right++) {
        if (charIndex.count(s[right]) && charIndex[s[right]] >= left)
            left = charIndex[s[right]] + 1;
        charIndex[s[right]] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(m,n))',
    companies: ['Amazon', 'Google', 'Microsoft', 'Facebook', 'Apple'],
    frequency: 5,
  },
  {
    id: 'fruit-into-baskets',
    title: 'Fruit Into Baskets',
    difficulty: 'Medium',
    patternId: 'sliding-window',
    description: `You are visiting a farm with a row of fruit trees. You have two baskets and each basket can carry only one type of fruit. 
Starting from any tree, pick fruits from every tree (one fruit per tree) until you cannot, then stop.
Find the maximum number of fruits you can collect.`,
    examples: [
      { input: 'fruits = [1, 2, 1]', output: '3', explanation: 'Pick all three fruits' },
      { input: 'fruits = [0, 1, 2, 2]', output: '3', explanation: 'Pick fruits [1, 2, 2]' },
    ],
    constraints: ['1 ≤ fruits.length ≤ 10⁵', '0 ≤ fruits[i] < fruits.length'],
    hints: ['This is a "longest subarray with at most 2 distinct elements" problem', 'Use a hash map to count fruit types in window'],
    solutions: {
      python: `def total_fruit(fruits: list[int]) -> int:
    basket = {}
    left = 0
    max_fruits = 0
    
    for right, fruit in enumerate(fruits):
        basket[fruit] = basket.get(fruit, 0) + 1
        while len(basket) > 2:
            basket[fruits[left]] -= 1
            if basket[fruits[left]] == 0:
                del basket[fruits[left]]
            left += 1
        max_fruits = max(max_fruits, right - left + 1)
    
    return max_fruits`,
      javascript: `function totalFruit(fruits) {
  const basket = new Map();
  let left = 0, maxFruits = 0;
  for (let right = 0; right < fruits.length; right++) {
    basket.set(fruits[right], (basket.get(fruits[right]) || 0) + 1);
    while (basket.size > 2) {
      basket.set(fruits[left], basket.get(fruits[left]) - 1);
      if (basket.get(fruits[left]) === 0) basket.delete(fruits[left]);
      left++;
    }
    maxFruits = Math.max(maxFruits, right - left + 1);
  }
  return maxFruits;
}`,
      java: `public int totalFruit(int[] fruits) {
    Map<Integer, Integer> basket = new HashMap<>();
    int left = 0, maxFruits = 0;
    for (int right = 0; right < fruits.length; right++) {
        basket.merge(fruits[right], 1, Integer::sum);
        while (basket.size() > 2) {
            basket.merge(fruits[left], -1, Integer::sum);
            if (basket.get(fruits[left]) == 0) basket.remove(fruits[left]);
            left++;
        }
        maxFruits = Math.max(maxFruits, right - left + 1);
    }
    return maxFruits;
}`,
      cpp: `int totalFruit(vector<int>& fruits) {
    unordered_map<int,int> basket;
    int left = 0, maxFruits = 0;
    for (int right = 0; right < fruits.size(); right++) {
        basket[fruits[right]]++;
        while (basket.size() > 2) {
            if (--basket[fruits[left]] == 0) basket.erase(fruits[left]);
            left++;
        }
        maxFruits = max(maxFruits, right - left + 1);
    }
    return maxFruits;
}`,
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    companies: ['Google', 'Amazon'],
    frequency: 3,
  },
  {
    id: 'max-consecutive-ones',
    title: 'Maximum Consecutive Ones III',
    difficulty: 'Medium',
    patternId: 'sliding-window',
    description: `Given a binary array nums and an integer k, return the maximum number of consecutive 1s in the array if you can flip at most k 0s.`,
    examples: [
      { input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2', output: '6', explanation: 'Flip indices 5 and 10 to get 6 consecutive 1s' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵', 'nums[i] is 0 or 1', '0 ≤ k ≤ nums.length'],
    hints: ['Maintain a window with at most k zeros', 'When zeros exceed k, shrink from left'],
    solutions: {
      python: `def longest_ones(nums: list[int], k: int) -> int:
    left = 0
    zero_count = 0
    max_len = 0
    
    for right in range(len(nums)):
        if nums[right] == 0:
            zero_count += 1
        while zero_count > k:
            if nums[left] == 0:
                zero_count -= 1
            left += 1
        max_len = max(max_len, right - left + 1)
    
    return max_len`,
      javascript: `function longestOnes(nums, k) {
  let left = 0, zeroCount = 0, maxLen = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeroCount++;
    while (zeroCount > k) {
      if (nums[left] === 0) zeroCount--;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      java: `public int longestOnes(int[] nums, int k) {
    int left = 0, zeroCount = 0, maxLen = 0;
    for (int right = 0; right < nums.length; right++) {
        if (nums[right] == 0) zeroCount++;
        while (zeroCount > k) {
            if (nums[left] == 0) zeroCount--;
            left++;
        }
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
      cpp: `int longestOnes(vector<int>& nums, int k) {
    int left = 0, zeroCount = 0, maxLen = 0;
    for (int right = 0; right < nums.size(); right++) {
        if (nums[right] == 0) zeroCount++;
        while (zeroCount > k) {
            if (nums[left] == 0) zeroCount--;
            left++;
        }
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    companies: ['Amazon', 'Bloomberg', 'Google'],
    frequency: 4,
  },
  {
    id: 'minimum-window-substring',
    title: 'Minimum Window Substring',
    difficulty: 'Hard',
    patternId: 'sliding-window',
    description: `Given two strings s and t, return the minimum window in s which will contain all the characters in t. 
If there is no such window, return empty string "".`,
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: 'Smallest window containing A, B, and C' },
    ],
    constraints: ['1 ≤ s.length, t.length ≤ 10⁵', 's and t consist of uppercase and lowercase English letters'],
    hints: [
      'Use two frequency maps: required (from t) and window (current window)',
      'Track how many characters in window meet the required frequency',
      'Shrink window from left when all required chars are satisfied',
    ],
    solutions: {
      python: `from collections import Counter

def min_window(s: str, t: str) -> str:
    if not t: return ""
    required = Counter(t)
    have, need = 0, len(required)
    window = {}
    res = ""
    res_len = float("inf")
    left = 0
    
    for right, char in enumerate(s):
        window[char] = window.get(char, 0) + 1
        if char in required and window[char] == required[char]:
            have += 1
        while have == need:
            if (right - left + 1) < res_len:
                res = s[left:right+1]
                res_len = right - left + 1
            window[s[left]] -= 1
            if s[left] in required and window[s[left]] < required[s[left]]:
                have -= 1
            left += 1
    return res`,
      javascript: `function minWindow(s, t) {
  if (!t) return "";
  const required = {};
  for (const c of t) required[c] = (required[c] || 0) + 1;
  let have = 0, need = Object.keys(required).length;
  const window = {};
  let res = "", resLen = Infinity, left = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window[c] = (window[c] || 0) + 1;
    if (required[c] && window[c] === required[c]) have++;
    while (have === need) {
      if (right - left + 1 < resLen) { res = s.slice(left, right+1); resLen = res.length; }
      window[s[left]]--;
      if (required[s[left]] && window[s[left]] < required[s[left]]) have--;
      left++;
    }
  }
  return res;
}`,
      java: `public String minWindow(String s, String t) {
    int[] required = new int[128]; 
    for (char c : t.toCharArray()) required[c]++;
    int have = 0, need = t.length(), left = 0, minLen = Integer.MAX_VALUE, start = 0;
    int[] window = new int[128];
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (++window[c] <= required[c]) have++;
        while (have == need) {
            if (right - left + 1 < minLen) { minLen = right - left + 1; start = left; }
            if (--window[s.charAt(left)] < required[s.charAt(left)]) have--;
            left++;
        }
    }
    return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
}`,
      cpp: `string minWindow(string s, string t) {
    vector<int> required(128, 0), window(128, 0);
    for (char c : t) required[c]++;
    int have = 0, need = t.size(), left = 0, minLen = INT_MAX, start = 0;
    for (int right = 0; right < s.size(); right++) {
        if (++window[s[right]] <= required[s[right]]) have++;
        while (have == need) {
            if (right - left + 1 < minLen) { minLen = right - left + 1; start = left; }
            if (--window[s[left]] < required[s[left]]) have--;
            left++;
        }
    }
    return minLen == INT_MAX ? "" : s.substr(start, minLen);
}`,
    },
    timeComplexity: 'O(s + t)',
    spaceComplexity: 'O(s + t)',
    companies: ['Google', 'Amazon', 'Microsoft', 'Facebook', 'LinkedIn'],
    frequency: 5,
  },
];

export const getProblemsByPattern = (patternId: string) =>
  problems.filter(p => p.patternId === patternId);

export const getProblemById = (id: string) => problems.find(p => p.id === id);
