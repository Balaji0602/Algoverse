import type { Pattern } from '../types';

export const patterns: Pattern[] = [
  // ==========================================
  // LEVEL 1: ARRAY FUNDAMENTALS
  // ==========================================
  {
    id: 'traversal',
    name: 'Array Traversal',
    description: 'Master linear exploration, multi-pass scans, and boundary handling in sequential structures.',
    longDescription: `Array Traversal forms the absolute bedrock of algorithmic thinking. It involves visiting, evaluating, and mutating elements sequentially or multi-directionally in an array. This pattern covers single-pass scans, reverse traversals, circular traversal, and multi-pass reduction.`,
    difficulty: 'Easy',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-blue',
    icon: '🏃',
    tags: ['Array', 'Iteration', 'Basic'],
    useCases: [
      'Finding local extrema (min/max)',
      'Reversing elements in-place',
      'Rotations and multi-pass element rearrangement',
      'Circular buffer simulation'
    ],
    commonMistakes: [
      'Off-by-one errors at array boundaries (0 and n-1)',
      'Infinite loops during circular traversal index step calculations',
      'Modifying array size during sequential iteration'
    ],
    interviewTips: [
      'Always check boundaries first: empty array, size 1, or negative indices',
      'To prevent nested scans, think about keeping a single running counter or accumulator'
    ],
    hasVisualizer: true
  },
  {
    id: 'frequency-counting',
    name: 'Frequency Counting',
    description: 'Track frequency counts of array elements or string characters in near-constant time.',
    longDescription: `Frequency Counting uses static arrays (e.g., char count buckets for strings) or dynamic hash tables to store, inspect, and evaluate the cardinality and counts of values, avoiding quadratic nested scans.`,
    difficulty: 'Easy',
    problemCount: 5,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    accentClass: 'accent-teal',
    icon: '📊',
    tags: ['Array', 'Hash Map', 'Counting'],
    useCases: [
      'Anagram validation',
      'First unique character in a string',
      'Majority element identification',
      'Element frequency intersection checks'
    ],
    commonMistakes: [
      'Using a dynamic hash map when a fixed-size integer array of size 26 or 256 is much faster',
      'Forgetting to decrement frequency counts when matching occurrences'
    ],
    interviewTips: [
      'If keys are uppercase/lowercase English letters, utilize a fixed integer array size 26/128 for O(1) space efficiency.'
    ],
    hasVisualizer: true
  },
  {
    id: 'hashmap',
    name: 'HashMap Lookup',
    description: 'Map unique keys to values for instant O(1) searches, insertions, and lookups.',
    longDescription: `HashMap Lookup enables instantaneous search, insert, and delete operations by mapping unique elements to indices using hashing functions. This is the cornerstone of optimizing O(n²) nested comparisons to O(n) runtime complexity.`,
    difficulty: 'Easy',
    problemCount: 7,
    timeComplexity: 'O(n) / O(1)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-green',
    icon: '#️⃣',
    tags: ['Hash Table', 'Lookup', 'Optimization'],
    useCases: [
      'Two Sum (one-pass lookup)',
      'Subarray sum equals K',
      'Isomorphic strings validation',
      'Group anagrams'
    ],
    commonMistakes: [
      'Assuming hash map lookup is ALWAYS perfectly instant; watch out for heavy collision edge cases',
      'Mutating hash keys while they reside in the dictionary'
    ],
    interviewTips: [
      'Trade space for time: if you see nested loops doing lookups, use a Hash Map to drop the lookup to O(1).'
    ],
    hasVisualizer: true
  },
  {
    id: 'prefix-sum',
    name: 'Prefix Sum',
    description: 'Precompute running totals to answer interval range sum queries in O(1) constant time.',
    longDescription: `Prefix Sum is a technique that constructs an auxiliary array where each index stores the cumulative sum of elements up to that point. This allows any range query [L, R] to be calculated instantly in O(1) via prefix_sum[R] - prefix_sum[L-1].`,
    difficulty: 'Easy',
    problemCount: 8,
    timeComplexity: 'O(n) precompute, O(1) query',
    spaceComplexity: 'O(n) or O(1) in-place',
    accentClass: 'accent-purple',
    icon: '➕',
    tags: ['Array', 'Precomputation', 'Math'],
    useCases: [
      'Static subarray range sum queries',
      'Subarray sum divisible by K',
      'Product of array except self',
      '2D grid range sum calculations'
    ],
    commonMistakes: [
      'Forgetting to add a dummy element (0) at prefix[0] to handle queries starting at index 0',
      'Integer overflow when cumulative totals exceed 32-bit limits'
    ],
    interviewTips: [
      'Always ask if the input is static or dynamic. If dynamic, look towards Segment Tree or Fenwick Tree instead.'
    ],
    hasVisualizer: true
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    description: 'Efficiently process contiguous subarrays or substrings using a moving window.',
    longDescription: `The Sliding Window technique maintains a window (subarray/substring) and slides it across the data structure. Instead of recomputing from scratch for each window position, we add the new element entering the window and remove the element leaving — achieving O(n) time instead of O(n·k).`,
    difficulty: 'Medium',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-blue',
    icon: '🪟',
    tags: ['Array', 'String', 'Hash Map'],
    useCases: [
      'Finding maximum/minimum sum subarray of size k',
      'Longest substring without repeating characters',
      'Smallest subarray with a target sum',
      'Anagram detection in strings'
    ],
    commonMistakes: [
      'Forgetting to shrink the window from the left',
      'Off-by-one errors on window boundaries',
      'Using nested loops instead of the sliding technique',
      'Not handling edge cases for empty input'
    ],
    interviewTips: [
      'Ask: "Is the window size fixed or variable?" — determines which sliding window variant to use',
      'Fixed window: maintain exact k elements; Variable: use two pointers with a condition',
      'Always think about what state to maintain in the window (sum, count, set)',
      'Common patterns: max/min value, longest/shortest length, count of valid windows'
    ],
    hasVisualizer: true
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    description: 'Use two indices to traverse data from different positions simultaneously.',
    longDescription: `Two Pointers uses two index variables that move through the data at different speeds or directions. It's ideal for sorted arrays and problems requiring pair-finding, partitioning, or merge operations.`,
    difficulty: 'Easy',
    problemCount: 8,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-green',
    icon: '👆',
    tags: ['Array', 'String', 'Sorting'],
    useCases: [
      'Two Sum in sorted array',
      'Remove duplicates in-place',
      'Container with most water',
      'Valid Palindrome verification'
    ],
    commonMistakes: [
      'Not sorting the array first when sorting is required for correctness',
      'Infinite loops due to incorrect pointer boundary steps'
    ],
    interviewTips: [
      'Use when the array is sorted or can be sorted',
      'Think: one pointer from each end vs. same direction'
    ],
    hasVisualizer: true
  },

  // ==========================================
  // LEVEL 2: INTERMEDIATE ARRAYS
  // ==========================================
  {
    id: 'fast-slow-pointers',
    name: 'Fast & Slow Pointers',
    description: 'Traverse linked structures or cyclic sequences at different speeds to detect cycles.',
    longDescription: `Fast and Slow Pointers (Hare & Tortoise) uses two pointers that advance through sequences at different rates (typically one step vs. two steps). If a cycle exists, the fast pointer will eventually catch up and meet the slow pointer.`,
    difficulty: 'Medium',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-pink',
    icon: '🐢',
    tags: ['Linked List', 'Cycle', 'Pointers'],
    useCases: [
      'Linked list cycle detection',
      'Finding the middle node of a linked list',
      'Happy number evaluation',
      'Start index of list cycle'
    ],
    commonMistakes: [
      'Accessing `.next` on a null reference from the fast pointer',
      'Failing to handle cyclic detection with dynamic sequences (e.g., Happy Numbers)'
    ],
    interviewTips: [
      'Fast pointer moves twice as fast as slow pointer. Always check `fast !== null` and `fast.next !== null` before moving.'
    ],
    hasVisualizer: true
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    description: 'Efficiently search sorted collections by halving the search space each iteration.',
    longDescription: `Binary Search eliminates half of the remaining candidates with each comparison. Works on sorted arrays and can be applied to search spaces beyond arrays (e.g., answer spaces).`,
    difficulty: 'Medium',
    problemCount: 10,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-cyan',
    icon: '🔍',
    tags: ['Array', 'Divide & Conquer'],
    useCases: [
      'Search in sorted array',
      'Find first/last occurrence',
      'Minimize maximum value',
      'Capacity optimization problems'
    ],
    commonMistakes: [
      'Integer overflow with mid calculation (use `lo + (hi - lo) // 2` instead of `(lo + hi) // 2`)',
      'Wrong boundary conditions (lo <= hi vs lo < hi)'
    ],
    interviewTips: [
      'Identify if the answer space is monotonic (sorted/binary decision trend)',
      'Template: lo=0, hi=n-1, mid=(lo+hi)//2'
    ],
    hasVisualizer: true
  },
  {
    id: 'merge-intervals',
    name: 'Merge Intervals',
    description: 'Sort and merge overlapping intervals to consolidate time ranges or schedules.',
    longDescription: `Merge Intervals deals with sorting and consolidating overlapping ranges or schedules represented as pairs [Start, End]. Sorting intervals by their start time allows overlapping pairs to be merged in a single linear pass.`,
    difficulty: 'Medium',
    problemCount: 5,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) or O(1) in-place',
    accentClass: 'accent-orange',
    icon: '🔀',
    tags: ['Sorting', 'Intervals', 'Greedy'],
    useCases: [
      'Merging overlapping calendar events',
      'Inserting new interval into sorted set',
      'Interval list intersection',
      'Meeting rooms allocation'
    ],
    commonMistakes: [
      'Failing to sort the intervals by start time first',
      'Edge cases like perfectly adjacent bounds `[1, 2]` and `[2, 3]`'
    ],
    interviewTips: [
      'Sorting by start time is almost always the prerequisite. Keep the current active interval and merge as you scan forward.'
    ],
    hasVisualizer: true
  },
  {
    id: 'cyclic-sort',
    name: 'Cyclic Sort',
    description: 'Sort arrays containing integers in a specific range in linear O(n) time with zero extra space.',
    longDescription: `Cyclic Sort solves sorting problems when the numbers are within a fixed range (typically 1 to N or 0 to N). By swapping numbers to their correct target index (e.g. value 'x' goes to index 'x-1'), sorting completes in O(n) time.`,
    difficulty: 'Medium',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-yellow',
    icon: '🔄',
    tags: ['Array', 'Sorting', 'In-place'],
    useCases: [
      'Finding the missing number in a range',
      'Find all duplicates in an array',
      'Find the first missing positive number',
      'Corrupt pair finding'
    ],
    commonMistakes: [
      'Infinite loops when handling duplicate values that refuse to advance (always check if the current element is ALREADY at its correct spot before swapping)'
    ],
    interviewTips: [
      'If elements are in the range 1 to N or 0 to N, think about cyclic sort immediately for a zero extra space solution.'
    ],
    hasVisualizer: true
  },
  {
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    description: 'Maintain a stack in sorted order to efficiently find next greater/smaller elements.',
    longDescription: `Monotonic Stack maintains elements in a strictly increasing or decreasing order. When a new element violates the monotonic property, we pop elements until the property is restored, solving "next greater element" and histogram problems efficiently.`,
    difficulty: 'Hard',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-pink',
    icon: '📈',
    tags: ['Stack', 'Monotonic', 'Array'],
    useCases: [
      'Next greater element',
      'Largest rectangle in histogram',
      'Daily temperatures calculation',
      'Online stock span'
    ],
    commonMistakes: [
      'Confusing when to use increasing vs decreasing monotonic stack'
    ],
    interviewTips: [
      'Increasing stack → next smaller element; Decreasing stack → next greater element'
    ],
    hasVisualizer: true
  },
  {
    id: 'heap',
    name: 'Heap / Priority Queue',
    description: 'Efficiently access the minimum or maximum element using a heap data structure.',
    longDescription: `A heap is a complete binary tree satisfying the heap property. Min-heaps give O(1) access to minimum; max-heaps to maximum. Used for scheduling, top-K problems.`,
    difficulty: 'Medium',
    problemCount: 8,
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    accentClass: 'accent-orange',
    icon: '📊',
    tags: ['Heap', 'Priority Queue', 'Sorting'],
    useCases: [
      'K largest elements',
      'Merge K sorted lists',
      'Find median from data stream',
      'Task scheduler'
    ],
    commonMistakes: [
      'Using max-heap when min-heap is needed',
      'Not handling duplicate values correctly'
    ],
    interviewTips: [
      'Think: "Do I need repeated access to min/max?" → heap',
      'Python: heapq is min-heap'
    ],
    hasVisualizer: true
  },

  // ==========================================
  // LEVEL 3: LINKED LISTS
  // ==========================================
  {
    id: 'linked-list-basics',
    name: 'Linked List Basics',
    description: 'Master fundamentals of pointer manipulation, node traversal, insertion, and deletion.',
    longDescription: `Linked Lists are recursive node structures holding references to successive elements. Developing a deep mastery of pointer assignments, structural connections, and traversal logic is critical before attempting advanced linked list patterns.`,
    difficulty: 'Easy',
    problemCount: 5,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-teal',
    icon: '🔗',
    tags: ['Linked List', 'Pointers', 'Basic'],
    useCases: [
      'Inserting a node in a sorted list',
      'Deleting a node given only a direct reference',
      'Finding the middle node',
      'Appending/Prepending elements'
    ],
    commonMistakes: [
      'Losing node references mid-swap, causing broken list links',
      'Null pointer crashes by not guarding next references'
    ],
    interviewTips: [
      'Draw the nodes on paper with arrows. Trace exactly where pointers move before writing code.'
    ],
    hasVisualizer: true
  },
  {
    id: 'linked-list-reversal',
    name: 'Linked List Reversal',
    description: 'Invert pointer directions to reverse singly or doubly linked lists.',
    longDescription: `Pointer Reversal reverses list nodes in place by shifting references. This classic pattern changes next pointers to point to previous nodes instead of successors, tracking references using Prev, Curr, and Next.`,
    difficulty: 'Medium',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-purple',
    icon: '↩️',
    tags: ['Linked List', 'In-place', 'Pointers'],
    useCases: [
      'Reverse singly linked list',
      'Reverse sub-segment of linked list',
      'Palindrome linked list validation',
      'Reorder list'
    ],
    commonMistakes: [
      'Forgetting to update the tail pointer to point to null, causing cycles',
      'Disconnecting parts of the list and losing track of head references'
    ],
    interviewTips: [
      'Maintain three pointers: prev, curr, and next. Slide them in a cycle to reverse nodes one by one.'
    ],
    hasVisualizer: true
  },
  {
    id: 'cycle-detection',
    name: 'List Cycle Detection',
    description: 'Find circular loops in singly linked list pointer links.',
    longDescription: `Cycle Detection ensures list integrity by determining if a pointer trail loops back onto itself, using tortoise and hare meeting conditions or visited set tables.`,
    difficulty: 'Easy',
    problemCount: 4,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-green',
    icon: '➰',
    tags: ['Linked List', 'Cycle', 'Pointers'],
    useCases: [
      'Linked List Cycle I (verification)',
      'Linked List Cycle II (cycle origin index)',
      'Detecting cycle in graph representation'
    ],
    commonMistakes: [
      'Failing to handle empty lists or single node lists without cycles'
    ],
    interviewTips: [
      'Once fast and slow pointers meet, reset slow pointer to the head node. Advancing both at 1 step per turn will cause them to meet exactly at the cycle start!'
    ],
    hasVisualizer: true
  },
  {
    id: 'dummy-node',
    name: 'Dummy Node Pattern',
    description: 'Simplify linked list head mutations and edge cases using an auxiliary header node.',
    longDescription: `Dummy Node pattern creates a mock node placed right before the actual head pointer ('dummy.next = head'). This simplifies node insertions, deletions, and consolidations, turning edge case code into simple, uniform operations.`,
    difficulty: 'Easy',
    problemCount: 6,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-blue',
    icon: '🛡️',
    tags: ['Linked List', 'Pointers', 'Edge Cases'],
    useCases: [
      'Remove Nth Node from end of list',
      'Merge two sorted lists',
      'Partition list around a value pivot',
      'Swap list nodes in pairs'
    ],
    commonMistakes: [
      'Forgetting to return `dummy.next` (returning dummy itself instead, including the mock node)',
      'Memory leaks in C++ by not freeing the dummy node allocation'
    ],
    interviewTips: [
      'Use a dummy node whenever the head of the list might change or be removed.'
    ],
    hasVisualizer: true
  },
  {
    id: 'merge-lists',
    name: 'Merge Lists',
    description: 'Consolidate multiple sorted list sequences into a single sorted linked list.',
    longDescription: `Merge Lists applies divide-and-conquer sorting strategies or Min-heaps to stitch together elements from pre-sorted lists, managing active references cleanly.`,
    difficulty: 'Medium',
    problemCount: 5,
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(log k) or O(1)',
    accentClass: 'accent-yellow',
    icon: '🧬',
    tags: ['Linked List', 'Divide & Conquer', 'Heap'],
    useCases: [
      'Merge Two Sorted Lists',
      'Merge K Sorted Lists',
      'Sort List using Merge Sort'
    ],
    commonMistakes: [
      'Assuming the original list nodes can be accessed without updating pointer tails',
      'Heap crashes when inserting null pointers or empty lists'
    ],
    interviewTips: [
      'For K sorted lists, utilize a Min-Heap (Priority Queue) to store active pointers of size K, yielding optimal O(n log k) runtime.'
    ],
    hasVisualizer: true
  },
  {
    id: 'k-group-reversal',
    name: 'K-Group Reversal',
    description: 'Reverse linked lists in continuous groups of size k, preserving loose sub-links.',
    longDescription: `K-Group Reversal reverses list sections in continuous sub-segments of size k. If a terminal group is smaller than k, it is left untouched. It is a highly challenging pointer-heavy pattern.`,
    difficulty: 'Hard',
    problemCount: 4,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-pink',
    icon: '⛓️',
    tags: ['Linked List', 'Pointers', 'Hard'],
    useCases: [
      'Reverse nodes in k-group',
      'Swap elements in pairs (equivalent to k=2)'
    ],
    commonMistakes: [
      'Splitting list blocks without stitching the boundary segments together',
      'Double-reversing trailing items when the list length is not a multiple of k'
    ],
    interviewTips: [
      'Verify that a block of size k exists BEFORE reversing it. Use helper routines to count remaining nodes.'
    ],
    hasVisualizer: true
  },

  // ==========================================
  // LEVEL 4: TREES
  // ==========================================
  {
    id: 'tree-dfs',
    name: 'Tree DFS',
    description: 'Explore tree branches deep down to leaf nodes recursively using a system stack.',
    longDescription: `Tree DFS (Depth-First Search) utilizes the call stack or an explicit stack structure to traverse tree branches deep down towards leaves before processing siblings, forming the basis of bottom-up evaluation.`,
    difficulty: 'Medium',
    problemCount: 9,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    accentClass: 'accent-green',
    icon: '🪜',
    tags: ['Tree', 'DFS', 'Recursion'],
    useCases: [
      'Maximum depth of binary tree',
      'Path Sum search',
      'Validate Binary Search Tree',
      'Diameter of binary tree'
    ],
    commonMistakes: [
      'Failing to handle null tree node terminations (base cases)',
      'Returning global variable updates that pollute simultaneous search threads'
    ],
    interviewTips: [
      'Focus on the post-order base cases. Solve the sub-problems for left and right children, then resolve the current node.'
    ],
    hasVisualizer: true
  },
  {
    id: 'tree-bfs',
    name: 'Tree BFS',
    description: 'Visit tree nodes level by level horizontally using a queue FIFO queue.',
    longDescription: `Tree BFS (Breadth-First Search / Level-Order Traversal) traverses trees horizontally level by level, processing all children at height H before descending to H+1.`,
    difficulty: 'Medium',
    problemCount: 7,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(w)',
    accentClass: 'accent-cyan',
    icon: '🛝',
    tags: ['Tree', 'BFS', 'Queue'],
    useCases: [
      'Binary tree level order traversal',
      'Binary tree right side view',
      'Minimum depth of binary tree',
      'Level order average values'
    ],
    commonMistakes: [
      'Using dynamic arrays instead of constant-time FIFO queues (e.g. array shifts in JS are O(n))',
      'Not locking in active level sizes, which blends levels together in the queue'
    ],
    interviewTips: [
      'Always capture the level size (`let size = queue.length`) before iterating to process nodes of that specific level.'
    ],
    hasVisualizer: true
  },
  {
    id: 'tree-traversal',
    name: 'Tree Traversals',
    description: 'Systematically visit all tree nodes using Pre-order, In-order, and Post-order configurations.',
    longDescription: `Tree traversal algorithms systematically visit every node. DFS explores as deep as possible first; BFS explores level by level. Each order serves different purposes.`,
    difficulty: 'Medium',
    problemCount: 12,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h) DFS, O(w) BFS',
    accentClass: 'accent-green',
    icon: '🌲',
    tags: ['Tree', 'DFS', 'BFS', 'Stack', 'Queue'],
    useCases: [
      'Serialize/deserialize tree',
      'Path sum',
      'Lowest common ancestor',
      'Level order'
    ],
    commonMistakes: [
      'Confusing in-order with pre-order',
      'Not handling null nodes'
    ],
    interviewTips: [
      'In-order on BST gives sorted sequence',
      'BFS uses queue, DFS uses stack/recursion'
    ],
    hasVisualizer: true
  },
  {
    id: 'lowest-common-ancestor',
    name: 'Lowest Common Ancestor (LCA)',
    description: 'Find the lowest shared ancestor node for two target nodes in a tree.',
    longDescription: `LCA resolves hierarchy query patterns. By climbing from targets up towards the root (recursively or with parent links), we identify the lowest shared ancestor node where paths split.`,
    difficulty: 'Medium',
    problemCount: 4,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    accentClass: 'accent-indigo',
    icon: '👨‍👦‍👦',
    tags: ['Tree', 'Recursion', 'DFS'],
    useCases: [
      'LCA in Binary Tree',
      'LCA in Binary Search Tree (BST)',
      'Lowest common ancestor in general tree with parent pointers'
    ],
    commonMistakes: [
      'Searching the whole tree on BST when you can binary search values to locate ancestor paths'
    ],
    interviewTips: [
      'For BST, if both targets are larger than root, go right; if both are smaller, go left; otherwise, root IS the LCA!'
    ],
    hasVisualizer: true
  },
  {
    id: 'tree-construction',
    name: 'Tree Construction',
    description: 'Build valid binary trees from traversal outputs or serialization strings.',
    longDescription: `Tree Construction builds dynamic node graphs from traversal lists (e.g., preorder + inorder) or flat serialization structures, using recursive partition boundaries.`,
    difficulty: 'Hard',
    problemCount: 5,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-orange',
    icon: '🏗️',
    tags: ['Tree', 'Divide & Conquer', 'Hash Map'],
    useCases: [
      'Construct tree from Preorder and Inorder Traversal',
      'Construct tree from Postorder and Inorder Traversal',
      'Serialize and Deserialize Binary Tree'
    ],
    commonMistakes: [
      'O(n²) lookups when finding inorder partitions (use a hash map of value -> index beforehand to make this O(1))'
    ],
    interviewTips: [
      'Build mapping hash tables for in-order array indices upfront. This drops partition scans from O(n) to O(1).'
    ],
    hasVisualizer: true
  },

  // ==========================================
  // LEVEL 5: GRAPHS
  // ==========================================
  {
    id: 'graph-dfs',
    name: 'Graph DFS',
    description: 'Traverse arbitrary node networks deeply while tracking visited nodes to prevent cycles.',
    longDescription: `Graph DFS explores node networks deeply. Unlike trees, graphs contain arbitrary loops, cycles, and isolated regions, requiring a visited tracker (set/boolean array) to prevent infinite loops.`,
    difficulty: 'Medium',
    problemCount: 8,
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    accentClass: 'accent-purple',
    icon: '🕸️',
    tags: ['Graph', 'DFS', 'Visited Set'],
    useCases: [
      'Cycle detection in directed/undirected graphs',
      'Connected components verification',
      'Flood fill fill operations',
      'Island counting and boundary searches'
    ],
    commonMistakes: [
      'Failing to mark current nodes as visited before recursing, causing stack overflows',
      'Not resetting recursion paths during cycle detection'
    ],
    interviewTips: [
      'Cycle detection in directed graphs requires a backtracking path set, while undirected cycles only need a reference to parent nodes.'
    ],
    hasVisualizer: true
  },
  {
    id: 'graph-bfs',
    name: 'Graph BFS',
    description: 'Explore neighbor node shells level by level to identify shortest paths in unweighted graphs.',
    longDescription: `Graph BFS traverses networks by spreading neighbors level by level. It is the gold standard for finding the shortest path between two nodes in unweighted node graphs.`,
    difficulty: 'Medium',
    problemCount: 7,
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    accentClass: 'accent-blue',
    icon: '🌊',
    tags: ['Graph', 'BFS', 'Shortest Path'],
    useCases: [
      'Shortest path in unweighted graphs',
      'Rotting Oranges matrix spread simulation',
      'Word Ladder mutations count',
      '01 Matrix shortest cell distances'
    ],
    commonMistakes: [
      'Forgetting to mark nodes as visited AT THE TIME OF ENQUEUEING, which causes redundant node processing'
    ],
    interviewTips: [
      'Always use BFS for shortest paths in unweighted graphs. Trees and unweighted graphs yield clean linear time BFS guarantees.'
    ],
    hasVisualizer: true
  },
  {
    id: 'topological-sort',
    name: 'Topological Sort',
    description: 'Order dependency networks linearly (like task schedules) using directed edges.',
    longDescription: `Topological Sort orders vertices of a Directed Acyclic Graph (DAG) linearly such that for every directed edge U -> V, node U appears before V. Solved using DFS (Tarjan) or BFS (Kahn's indegree reduction).`,
    difficulty: 'Medium',
    problemCount: 6,
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    accentClass: 'accent-yellow',
    icon: '🗓️',
    tags: ['Graph', 'DAG', 'BFS', 'Kahn'],
    useCases: [
      'Course Schedule validation',
      'Task scheduler with prerequisites',
      'Package dependency resolution',
      'Build order solver'
    ],
    commonMistakes: [
      'Failing to detect cyclic dependencies, which renders sorting impossible',
      'Incorrect initial calculation of node indegrees'
    ],
    interviewTips: [
      'Kahn\'s algorithm uses a queue for nodes with 0 indegrees. If the sorted output length is less than V, a dependency cycle exists!'
    ],
    hasVisualizer: true
  },
  {
    id: 'union-find',
    name: 'Union Find',
    description: 'Track connected components and merge disjoint sets efficiently.',
    longDescription: `Union-Find (Disjoint Set Union) maintains a collection of disjoint sets, supporting union (merge two sets) and find (determine which set an element belongs to) in near O(1) time with path compression.`,
    difficulty: 'Medium',
    problemCount: 7,
    timeComplexity: 'O(α(n)) ≈ O(1)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-purple',
    icon: '🔗',
    tags: ['Graph', 'Connected Components', 'Kruskal'],
    useCases: [
      'Number of connected components',
      'Accounts merge',
      'Redundant connection search',
      "Kruskal's MST"
    ],
    commonMistakes: [
      'Not using path compression',
      'Not using union by rank'
    ],
    interviewTips: [
      'Use for "number of connected components" problems',
      'Always implement path compression'
    ],
    hasVisualizer: true
  },
  {
    id: 'shortest-path',
    name: 'Shortest Path (Dijkstra)',
    description: 'Find the minimum distance path across weighted networks using greedy distance relaxation.',
    longDescription: `Shortest Path algorithms (Dijkstra, Bellman-Ford) compute minimum cost routes over weighted node edges. Dijkstra relies on a Priority Queue to greedily relax node distances.`,
    difficulty: 'Hard',
    problemCount: 6,
    timeComplexity: 'O(E log V)',
    spaceComplexity: 'O(V)',
    accentClass: 'accent-pink',
    icon: '🧭',
    tags: ['Graph', 'Dijkstra', 'Heap'],
    useCases: [
      'Network delay time calculations',
      'Cheapest flights within K stops',
      'Path with maximum probability',
      'Maze traversals with weights'
    ],
    commonMistakes: [
      'Applying Dijkstra on graphs containing negative edge weights (requires Bellman-Ford instead)',
      'Not checking if a shorter distance is already processed before expanding nodes from queue'
    ],
    interviewTips: [
      'Dijkstra is greedy. Maintain a distance array filled with infinity. Always push pairs `(distance, node)` to the Priority Queue.'
    ],
    hasVisualizer: true
  },

  // ==========================================
  // LEVEL 6: ADVANCED PATTERNS
  // ==========================================
  {
    id: 'backtracking',
    name: 'Backtracking',
    description: 'Explore all possible solutions by building candidates and abandoning invalid paths.',
    longDescription: `Backtracking incrementally builds candidates to solutions and abandons a candidate ("backtracks") as soon as it determines the candidate cannot lead to a valid solution.`,
    difficulty: 'Hard',
    problemCount: 9,
    timeComplexity: 'O(2^n) or O(n!)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-orange',
    icon: '🌳',
    tags: ['Recursion', 'DFS', 'Constraint Satisfaction'],
    useCases: [
      'Permutations & combinations',
      'N-Queens constraint satisfaction',
      'Sudoku solver',
      'Word search in grids'
    ],
    commonMistakes: [
      'Not making a deep copy of states before recursing',
      'Missing the "unchoose" state reversal step after backtracking returns'
    ],
    interviewTips: [
      'Draw the recursion tree first',
      'Think: "choose, explore, unchoose"'
    ],
    hasVisualizer: true
  },
  {
    id: 'recursion',
    name: 'Recursion',
    description: 'Solve problems by having functions call themselves with smaller inputs.',
    longDescription: `Recursion breaks a problem into a base case (simplest form) and a recursive case that reduces towards the base case. Foundation for DFS, divide & conquer, and tree algorithms.`,
    difficulty: 'Easy',
    problemCount: 6,
    timeComplexity: 'Varies',
    spaceComplexity: 'O(depth)',
    accentClass: 'accent-teal',
    icon: '🔄',
    tags: ['Divide & Conquer', 'Tree', 'Stack'],
    useCases: [
      'Factorial computation',
      'Fibonacci numbers recursive sequence',
      'Tree traversals DFS',
      'Merge sort partition division'
    ],
    commonMistakes: [
      'Missing base case (causes infinite recursion and stack overflow)',
      'Redundant recursive branches without memoization'
    ],
    interviewTips: [
      'Always define the base case first',
      'Trust the recursion — assume the recursive call works'
    ],
    hasVisualizer: true
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    description: 'Solve complex problems by breaking them into overlapping subproblems with memoization.',
    longDescription: `DP optimizes recursive solutions by storing (memoizing) results of subproblems, avoiding redundant computation. Two approaches: top-down (memoization) and bottom-up (tabulation).`,
    difficulty: 'Hard',
    problemCount: 15,
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n) to O(n²)',
    accentClass: 'accent-purple',
    icon: '💎',
    tags: ['Memoization', 'Tabulation', 'Optimization'],
    useCases: [
      'Fibonacci calculations',
      '0/1 Knapsack optimization',
      'Longest common subsequence',
      'Coin change combinations counts'
    ],
    commonMistakes: [
      'Not identifying overlapping subproblems',
      'Wrong base cases',
      'Off-by-one in dp array dimensions'
    ],
    interviewTips: [
      'Start with brute force recursion, then add memoization',
      'Define the subproblem state clearly'
    ],
    hasVisualizer: true
  },
  {
    id: 'greedy',
    name: 'Greedy',
    description: 'Make locally optimal choices at each step to find a globally optimal solution.',
    longDescription: `Greedy algorithms make the best immediate choice at each step without reconsidering previous decisions. They work when greedy choice property and optimal substructure hold.`,
    difficulty: 'Medium',
    problemCount: 7,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    accentClass: 'accent-yellow',
    icon: '🏆',
    tags: ['Optimization', 'Sorting'],
    useCases: [
      'Activity selection schedules',
      'Huffman coding compressions',
      'Jump game indices steps',
      'Meeting rooms allocations'
    ],
    commonMistakes: [
      'Applying greedy when dynamic programming is required for correctness',
      'Not proving the greedy choice leads to globally optimal results'
    ],
    interviewTips: [
      'Prove the greedy choice leads to optimal solution',
      'Sort first, then greedily select'
    ],
    hasVisualizer: true
  },
  {
    id: 'trie',
    name: 'Trie',
    description: 'Prefix tree for efficient string search, autocomplete, and word dictionaries.',
    longDescription: `Trie (prefix tree) stores strings character by character in a tree structure. Each path from root to a node represents a prefix. Enables O(m) search where m is word length, regardless of dictionary size.`,
    difficulty: 'Hard',
    problemCount: 5,
    timeComplexity: 'O(m)',
    spaceComplexity: 'O(n·m)',
    accentClass: 'accent-teal',
    icon: '🔤',
    tags: ['Tree', 'String', 'Prefix'],
    useCases: [
      'Autocomplete dictionary systems',
      'Word search II grid solvers',
      'Longest common prefix searches',
      'Replace words prefixes'
    ],
    commonMistakes: [
      'Using a hash map instead of an array of child nodes when the alphabet is small',
      'Failing to mark node leaf completions with a boolean flag'
    ],
    interviewTips: [
      'Use array[26] for lowercase English letters for speed',
      'Mark end of word with boolean'
    ],
    hasVisualizer: true
  },
  {
    id: 'segment-tree',
    name: 'Segment Tree',
    description: 'Range query and point update data structure for arrays.',
    longDescription: `Segment Tree is a binary tree where each node stores aggregate info about a range of the array. Supports O(log n) range queries (sum, min, max) and O(log n) point or range updates.`,
    difficulty: 'Hard',
    problemCount: 4,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    accentClass: 'accent-indigo',
    icon: '🌐',
    tags: ['Tree', 'Range Query', 'Divide & Conquer'],
    useCases: [
      'Range sum query',
      'Range minimum query',
      'Lazy propagation updates'
    ],
    commonMistakes: [
      'Wrong index mapping (1-indexed vs 0-indexed)',
      'Forgetting lazy propagation'
    ],
    interviewTips: [
      'Build: O(n), Query: O(log n), Update: O(log n)',
      'Use for frequent range queries'
    ],
    hasVisualizer: true
  }
];

export const getPatternById = (id: string) => patterns.find(p => p.id === id);
