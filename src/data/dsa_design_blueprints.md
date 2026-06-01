# ALGOVERSE MASTER VISUAL LEARNING DESIGN SPECIFICATION
## The Developer's Gold Standard Guide for DSA Interactive Simulators

This document defines the high-fidelity UX/UI visual representations, animation guidelines, interactive controls, and code synchronization specs for every DSA pattern across the 6 Roadmap Levels of **Algoverse**. Fulfill each simulator with the same or higher visual richness as the reference **Sliding Window** module.

---

# LEVEL 1: ARRAY FUNDAMENTALS

## 1. Array Traversal
### A. Visual learning Design
* **Primary Visuals**: A horizontal strip representing an index-labeled array of integers. Active cursors styled as circular badges with label tags (`curr`, `i`, `next`) hovering above and below cells.
* **State Highlights**:
  * **Visited**: Faded with a subtle glassmorphism overlay.
  * **Active (Evaluation)**: High-contrast bounding box with a neon outer glow matching the theme's core primary color.
  * **Swap/Mutation**: Arced arrows showing pointer-based element swaps in-place.

### B. Animation Design
* **Pointer Advance**: Smooth linear x-translation using Framer Motion (`type: "spring", stiffness: 200, damping: 20`).
* **Element Swapping**: 3D rotation or vertical translation where swapping items rise up, slide horizontally past each other, and drop back into their target indices.
* **Scale Pulse**: 1.1x scale-up when an element is checked or matching a filter condition.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Input box to supply a custom array (comma-separated, max length 10).
  * "Reverse In-Place" mode, "Find Extrema" mode, and "Circular Scan" mode.
  * Adjust speed slider (0.5x, 1x, 2x, 4x).
* **Real-time Variables**:
  * `i`: Current index integer.
  * `arr[i]`: Current cell value.
  * `min_val` / `max_val`: Running extrema.
  * `direction`: Traverse direction indicator (`forward` / `backward`).

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  for i in range(len(arr)):
      current_val = arr[i]
      # process or swap elements
  ```
* **Step mapping**:
  * Line 1 highlights on step `INIT` and index transitions.
  * Line 2 highlights when evaluating/updating variables.

### E. Interview Prep Strategy
* **Pitfalls**: Highlighting off-by-one boundary risks.
* **Tip**: "Always verify boundary cases such as arrays of size 0, 1, or negative indexing."

---

## 2. Frequency Counting
### A. Visual learning Design
* **Primary Visuals**: Two concurrent structural components:
  1. An input string or array row.
  2. A dynamically populated vertical grid resembling a **Hash Table or Bucket Array** showing `Key -> Value` cards.
* **State Highlights**:
  * **Character Scan**: Element in input row scales up while a matching key card in the bucket list flashes green.
  * **Frequency Increment**: Number counter in the bucket card increments with an upwards counter-roll animation.

### B. Animation Design
* **Fly-in Effect**: When a character is scanned, a floating orb representing the character travels from the array row and drops directly into its bucket slot in the hash table.
* **Shake Alert**: If a frequency criteria fails (e.g., in anagram verification), the failing node shakes (`x: [-6, 6, -6, 0]`).

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Multi-input boxes for anagram checks (e.g., comparing "listen" and "silent").
  * Single input string block (max length 15 characters).
  * "Count Characters" vs "First Unique Char" mode toggles.
* **Real-time Variables**:
  * `char`: Current character under evaluation.
  * `hash_map`: Live JSON view of keys and card counts.
  * `unique_index`: Found index of first non-repeating character.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  counts = {}
  for char in s:
      counts[char] = counts.get(char, 0) + 1
  ```
* **Step mapping**:
  * Line 2 highlights during the input scanner step.
  * Line 3 highlights during bucket fly-in and frequency update steps.

### E. Interview Prep Strategy
* **Pitfalls**: Double-pass overhead on key lookups.
* **Tip**: "If keys are restricted to lowercase English, replace hash tables with a fixed integer array `int[26]` for maximum O(1) performance."

---

## 3. HashMap Lookup
### A. Visual learning Design
* **Primary Visuals**: A horizontal Input Array connected by animated curved Bezier paths to a dynamic vertical **HashMap Table** containing slots (`Hash Index | Key | Value | Next Pointer (Chaining)`).
* **State Highlights**:
  * **Key Scan**: The element lights up.
  * **Hash Calculation**: A small floating tooltip displays the formula (e.g., `hash(val) % size`) running over the key.
  * **Insertion**: Curved line draws from the element to the targeted bucket slot. If a collision occurs, the slot expands to show a linked chain (linked list).

### B. Animation Design
* **Beam Path**: A glowing light beam travels along the path from the array element to the mapped hash table slot.
* **Chain Expand**: Mapped slots expand smoothly with a spring spring transition when new collision chains are resolved.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Input array (up to 8 integers).
  * Target lookup input (e.g. for Two Sum finding).
  * Hash Function dropdown selector (e.g., `Value % TableSize`, `ASCII Sum % Size`).
* **Real-time Variables**:
  * `key`: Element being mapped.
  * `hash_index`: Mapped table index.
  * `target`: Two-sum remaining target element (`target - key`).
  * `status`: "Key Found!" / "Collision!" / "Inserting...".

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  seen = {}
  for i, num in enumerate(nums):
      diff = target - num
      if diff in seen:
          return [seen[diff], i]
      seen[num] = i
  ```
* **Step mapping**:
  * Line 3 highlights when looking up the target complement.
  * Line 4 highlights on matching pair identification.
  * Line 6 highlights on HashMap key entry insertion.

### E. Interview Prep Strategy
* **Pitfalls**: Modifying HashMap keys during iteration.
* **Tip**: "Think: Can I trade auxiliary space for time? A HashMap turns nested lookup algorithms from O(n²) to O(n)."

---

## 4. Prefix Sum
### A. Visual learning Design
* **Primary Visuals**: Stacked layout of two parallel arrays:
  1. **Original Array**: Static vertical bars whose heights reflect cell values.
  2. **Prefix Sum Array**: Dynamically rising bars representing cumulative totals.
* **State Highlights**:
  * **Accumulation Loop**: Cell `i` in the original array and cell `i-1` in the prefix array flash to highlight addition.
  * **Query Range**: Brackets span over the original array `[L..R]`. Cell `R` and `L-1` in the prefix array flash in high contrast (blue and red) showing subtractive subtraction.

### B. Animation Design
* **Liquid Pour**: The value bar of the current index "pours" its value liquid down into the corresponding prefix index bar, raising its height.
* **Subtract Flash**: Selecting a query range triggers a quick particle beam subtraction between prefix index values, displaying the final formula inside an overlay bubble.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom original array input.
  * Left Boundary `L` and Right Boundary `R` range query sliders.
  * Precompute button to step through total build.
* **Real-time Variables**:
  * `running_sum`: Accumulated running total.
  * `formula`: Synced equation block: `prefix[R] - prefix[L-1]`.
  * `query_result`: Calculated range sum.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  prefix = [0] * (len(arr) + 1)
  for i in range(len(arr)):
      prefix[i+1] = prefix[i] + arr[i]
  # Query [L, R]
  range_sum = prefix[R+1] - prefix[L]
  ```
* **Step mapping**:
  * Line 3 highlights during cumulative bar build step.
  * Line 5 highlights during range queries evaluation.

### E. Interview Prep Strategy
* **Pitfalls**: Off-by-one queries on index boundaries.
* **Tip**: "Always initialize the prefix array with size `N + 1` and set `prefix[0] = 0` to easily resolve ranges starting at index 0."

---

## 5. Sliding Window (Gold Standard Reference)
*Already fully implemented. Serves as the visual benchmark for pointer motion, range highlighting, variables synchronization, and narrations.*

---

## 6. Two Pointers
### A. Visual learning Design
* **Primary Visuals**: A horizontal sorted array with two distinct pointer labels (`Left` or `L` starting at index 0, and `Right` or `R` starting at index N-1).
* **State Highlights**:
  * **Pointer Nodes**: Positioned above (L) and below (R) elements with distinct color tags (L: Neon Orange, R: Neon Purple).
  * **Evaluation**: Active elements pointed by L and R pulse simultaneously.
  * **Comparison Panel**: Central scoreboard displaying `arr[L] + arr[R]` compared against target value.

### B. Animation Design
* **Pointer Steps**: L pointer slides forward (`x += blockWidth`), R pointer slides backward (`x -= blockWidth`) based on step directives.
* **Sum Comparison**: Dynamic comparison scales up matching elements while incorrect sums fade slightly to background.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Sortable integer array (pre-sorted automatically).
  * Target sum input field.
  * Manual step controls (Step Forward, Backwards, Auto Play, Pause).
* **Real-time Variables**:
  * `Left (L)`: Left index integer.
  * `Right (R)`: Right index integer.
  * `Current Sum`: `arr[L] + arr[R]`.
  * `Target`: Target sum value.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  left, right = 0, len(arr) - 1
  while left < right:
      curr_sum = arr[left] + arr[right]
      if curr_sum == target:
          return [left, right]
      elif curr_sum < target:
          left += 1
      else:
          right -= 1
  ```
* **Step mapping**:
  * Line 3 highlights during active addition.
  * Line 4-5 highlights on target matching steps.
  * Line 7 highlights when L pointer shifts right.
  * Line 9 highlights when R pointer shifts left.

### E. Interview Prep Strategy
* **Pitfalls**: Infinite loops due to wrong pointer update increments.
* **Tip**: "Use two pointers when search arrays are sorted to achieve optimal O(1) space and O(n) runtime."

---

# LEVEL 2: INTERMEDIATE ARRAYS

## 1. Fast & Slow Pointers
### A. Visual learning Design
* **Primary Visuals**: An interactive node-chain (Linked List) with a looping node path representing a cycle.
* **State Highlights**:
  * **Pointers**: `Slow` (Tortoise) circular badge, `Fast` (Hare) circular badge.
  * **Traversal Track**: Node backgrounds highlight briefly as pointers touch them. The Fast pointer moves double-tempo.
  * **Intersection Point**: Pointers pulse in bright hot-pink once they land on the same circular node, highlighting cycle detection.

### B. Animation Design
* **Double Step Jump**: Slow slides smoothly 1 node index. Fast jumps rapidly over intermediate nodes, sliding to the second successor with high-ease curves.
* **Cycle Lock**: Loop border flashes when a cycle intersection is locked.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Node list creator with target loop dropdown selector (e.g., loop node 5 back to node 2).
  * Play, Pause, Speed and reset dials.
* **Real-time Variables**:
  * `slow`: Slow node reference key.
  * `fast`: Fast node reference key.
  * `distance_slow`: Node steps taken by slow pointer.
  * `distance_fast`: Node steps taken by fast pointer.
  * `cycle_detected`: Boolean indicator.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  slow = fast = head
  while fast and fast.next:
      slow = slow.next
      fast = fast.next.next
      if slow == fast:
          return True  # Cycle detected
  ```
* **Step mapping**:
  * Line 3-4 highlights on pointer step shifts.
  * Line 5 highlights on comparative collision checking.

### E. Interview Prep Strategy
* **Pitfalls**: Null pointer reference crash by not verifying `fast.next`.
* **Tip**: "Always verify both `fast` and `fast.next` exist to avoid null pointer reference errors."

---

## 2. Binary Search
### A. Visual learning Design
* **Primary Visuals**: Sorted horizontal array blocks. Sub-ranges currently eliminated from search are greyed out, while active sub-ranges keep high-vibrancy lighting.
* **State Highlights**:
  * **Pointers**: `Low` (L), `Mid` (M), `High` (H) pointers mapped above index blocks.
  * **Mid Highlight**: Neon blue flashing on the designated `Mid` item during active evaluation.

### B. Animation Design
* **Half-Space Collapse**: Discarded index spans drop down slightly and fade smoothly (`opacity: 0.15`) as boundary values shift.
* **Pointer Snap**: Mid pointer calculates and snaps dynamically to its next logical index target.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom sorted array builder.
  * Target value lookup selector.
  * Play speed slider controls.
* **Real-time Variables**:
  * `low`: Current left search boundary index.
  * `high`: Current right search boundary index.
  * `mid`: Calculated mid-point.
  * `arr[mid]`: Element value compared with target.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  low, high = 0, len(arr) - 1
  while low <= high:
      mid = low + (high - low) // 2
      if arr[mid] == target:
          return mid
      elif arr[mid] < target:
          low = mid + 1
      else:
          high = mid - 1
  ```

### E. Interview Prep Strategy
* **Pitfalls**: Integer overflow calculations.
* **Tip**: "Avoid `(low + high) // 2`. Use `low + (high - low) // 2` to prevent overflow in standard strongly typed languages."

---

## 3. Merge Intervals
### A. Visual learning Design
* **Primary Visuals**: Horizontal time segments representing interval coordinates stacked vertically (e.g. `[1, 3]`, `[2, 6]`, `[8, 10]`).
* **State Highlights**:
  * **Scan Line**: Vertical golden bar moving left-to-right scanning start times.
  * **Overlaps**: Intersecting intervals flash neon red.
  * **Merged Block**: Unifying intervals morph into a single larger bar with a glowing green border.

### B. Animation Design
* **Merge Transition**: Overlapping interval bars translate towards each other and morph smoothly using Framer Motion layout transitions into a consolidated bar block.
* **Pre-sort Slide**: Shuffling unsorted interval lists visually into start-time sorted arrays before starting.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Dynamic interval slider cards (drag to set start/end times).
  * Random interval list generator.
* **Real-time Variables**:
  * `current_interval`: Set interval under review.
  * `last_merged`: Active boundary tracking sum values.
  * `overlap_detected`: Boolean display.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  intervals.sort(key=lambda x: x[0])
  merged = [intervals[0]]
  for curr in intervals[1:]:
      last = merged[-1]
      if curr[0] <= last[1]:
          last[1] = max(last[1], curr[1])
      else:
          merged.append(curr)
  ```

### E. Interview Prep Strategy
* **Pitfalls**: Forgetting sorting operations beforehand.
* **Tip**: "Ensure you sort by interval start coordinates first, reducing the merge pass to a clean linear O(n) runtime."

---

## 4. Cyclic Sort
### A. Visual learning Design
* **Primary Visuals**: An unsorted array with integers from range 1 to N. Target landing zones are highlighted underneath.
* **State Highlights**:
  * **Mismatch Node**: Active index block is highlighted in red.
  * **Swap Path**: Curved neon lines indicating current value target mapping path.
  * **Matched Node**: Block turns green when value matches index correctly (`arr[i] == i + 1`).

### B. Animation Design
* **Double Block Swap**: Swapped elements elevate, cross paths, and scale down slightly into their landing indices, accompanied by a dynamic spring spring transition.
* **Scan Sweep**: A green sweep line slides over nodes that are already sorted.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Scrambled permutation builder (numbers 1 to N).
  * Missing number finder option toggles.
* **Real-time Variables**:
  * `i`: Current array scan index.
  * `correct_idx`: Target swap index (`arr[i] - 1`).
  * `arr[i]`: Swapping value.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  i = 0
  while i < len(nums):
      correct_idx = nums[i] - 1
      if nums[i] != nums[correct_idx]:
          nums[i], nums[correct_idx] = nums[correct_idx], nums[i]
      else:
          i += 1
  ```

### E. Interview Prep Strategy
* **Pitfalls**: Infinite loops when encountering duplicates.
* **Tip**: "Only swap when `nums[i] !== nums[nums[i]-1]`. Swapping equal elements causes an infinite loop."

---

## 5. Monotonic Stack
### A. Visual learning Design
* **Primary Visuals**: Stacked layout of two parallel panels:
  1. Horizontal Array representing bar values (e.g. Next Greater Element).
  2. Vertical Stack showing active values stacked on top of each other.
* **State Highlights**:
  * **Pop Action**: Stack elements being discarded glow red, translating out of stack.
  * **Push Action**: Dynamic blue card drops into stack from above.
  * **Relation Link**: Connecting neon lines from stack to matching elements in target array.

### B. Animation Design
* **LIFO Stack Drop**: Blocks slide down into the stack vertically. Popped items are thrown to the left with an ease-out arc.
* **Index Pointer**: Active index advances, highlighting value comparisons.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom integer list input (max 8 values).
  * Mode toggles: "Next Greater Element" vs "Histogram".
* **Real-time Variables**:
  * `curr_index`: Scanned array element index.
  * `stack_state`: Live list of indices inside stack.
  * `ans_array`: Dynamic output results list.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  stack = []
  ans = [-1] * len(arr)
  for i in range(len(arr)):
      while stack and arr[stack[-1]] < arr[i]:
          idx = stack.pop()
          ans[idx] = arr[i]
      stack.append(i)
  ```

### E. Interview Prep Strategy
* **Pitfalls**: Selecting incorrect monotonic order.
* **Tip**: "Use a decreasing stack to find the next greater element, and an increasing stack to find the next smaller element."

---

## 6. Heap / Priority Queue
### A. Visual learning Design
* **Primary Visuals**: Dual-representation split pane:
  1. **Binary Tree Representation**: Tree structure displaying heap parent-child relationships.
  2. **Array Index Representation**: Flat array listing node keys.
* **State Highlights**:
  * **Heap Violations**: Flashing red outline on parent-child nodes violating heap order properties.
  * **Bubble Up / Down Path**: Dynamic path highlight indicating element swap routes.

### B. Animation Design
* **Bubble Swap**: Node cells rotate around their shared visual center during parent-child swaps in both the tree and flat array views.
* **Extract Redraw**: Root node dissolves, replacement node drops into root, and shifts downward step-by-step.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Dynamic Min-Heap vs Max-Heap toggle.
  * Insert value button, Extract min/max button.
* **Real-time Variables**:
  * `heap_size`: Element count.
  * `last_inserted`: Value just added.
  * `violating_indices`: Live index pairs needing correction.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  def bubble_down(arr, i):
      left, right = 2*i + 1, 2*i + 2
      smallest = i
      # swap and recurse if child is smaller
  ```

### E. Interview Prep Strategy
* **Pitfalls**: O(n log n) insertion overhead.
* **Tip**: "Building a heap from scratch using Floyd\'s algorithm runs in O(n), whereas successive insertions run in O(n log n)."

---

# LEVEL 3: LINKED LISTS

## 1. Linked List Basics
### A. Visual learning Design
* **Primary Visuals**: Sequentially linked circular nodes (`Val | NextPointer`) with dynamic arrow pointers.
* **State Highlights**:
  * **Pointers**: `Head`, `Tail`, and `Curr` pointing to list locations.
  * **Severed Link**: Arrow path splits and dissolves into dust when deleted.
  * **New Node Insertion**: Intermediate nodes shift right to make space for incoming nodes.

### B. Animation Design
* **Stretching Links**: Connection arrows stretch, bend, or redirect to point to newly inserted nodes.
* **Traversal Fade**: Nodes light up as they are visited and fade back to the theme color as pointers pass.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * "Insert Node at Index", "Delete Node at Index", and "Append/Prepend" controls.
  * Value fields to add custom nodes.
* **Real-time Variables**:
  * `curr`: Active node value and next memory reference.
  * `list_size`: Total node count.
  * `target_index`: Input position coordinates.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  curr = head
  while curr:
      # traverse or manipulate
      curr = curr.next
  ```

---

## 2. Linked List Reversal
### A. Visual learning Design
* **Primary Visuals**: Sequential circular nodes connected by linear arrow indicators pointing left-to-right.
* **State Highlights**:
  * **Pointers**: `Prev` (neon blue), `Curr` (neon green), `Next` (neon yellow).
  * **Active Reversal**: The pointer arrow between `Curr` and `Curr.next` reverses its direction to point to `Prev` node in high-contrast pink.

### B. Animation Design
* **Arrow Flip**: The connector arrow rotates 180 degrees dynamically in-place.
* **Pointers Step Forward**: `Prev`, `Curr`, and `Next` labels transition forward together smoothly.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Linked list size slider (4 to 8 nodes).
  * Auto-reversal simulator speed dials.
* **Real-time Variables**:
  * `prev`: Prev node key/value.
  * `curr`: Curr node key/value.
  * `next`: Next node key/value.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  prev, curr = None, head
  while curr:
      nxt = curr.next
      curr.next = prev
      prev = curr
      curr = nxt
  ```

---

## 3. List Cycle Detection
### A. Visual learning Design
* **Primary Visuals**: Cyclic-linked list. Fast and Slow pointer icons track the loop.
* **State Highlights**:
  * **Visited Set table**: Shows node memory addresses.
  * **Pointer Collision**: High-vibrancy explosion effect on fast/slow pointer overlap.

### B. Animation Design
* **Pointer Chase**: Fast pointer loops around cycles, repeatedly passing the slow pointer until they land on the same node index.
* **Table Entry Highlight**: Mapped memory entries flash in the lookup table when nodes are visited.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom cycle index builder.
  * Mode: "Two Pointers" vs "Visited Set Table".
* **Real-time Variables**:
  * `slow`: Slow node key.
  * `fast`: Fast node key.
  * `is_cyclic`: Boolean.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  # Tortoise and Hare detection logic
  if slow == fast:
      return True
  ```

---

## 4. Dummy Node Pattern
### A. Visual learning Design
* **Primary Visuals**: List nodes prefixed by a dashed virtual node labeled `Dummy (Val: -1 / Null)`.
* **State Highlights**:
  * **Dummy Pointer**: Points to standard head node.
  * **Edge case**: Displays head removal step without breaking pointer traversal routines.

### B. Animation Design
* **Dummy anchor**: Dummy node remains static at the left margin, acting as a stable reference while subsequent nodes swap or dissolve.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * "Remove Head", "Remove Nth from End" operations.
* **Real-time Variables**:
  * `dummy.next`: Current list start reference.
  * `curr`: Active search index.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  dummy = ListNode(0, head)
  curr = dummy
  # perform deletions/merges
  return dummy.next
  ```

---

## 5. Merge Lists
### A. Visual learning Design
* **Primary Visuals**: Two separate horizontal lists of sorted nodes. Below them is an empty merged list.
* **State Highlights**:
  * **Comparison Focus**: Head nodes of both active lists are highlighted in yellow.
  * **Stitch Link**: Arrows draw from the merged list tail to the smaller of the two checked nodes.

### B. Animation Design
* **Node Pull**: The smaller node separates from its original list and slides down into the merged list tail block.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Two custom sorted input list fields.
  * Auto-step merge button.
* **Real-time Variables**:
  * `p1`: Pointer 1 node.
  * `p2`: Pointer 2 node.
  * `merged_tail`: Pointer to tail of merged list.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  if l1.val < l2.val:
      tail.next = l1
      l1 = l1.next
  ```

---

## 6. K-Group Reversal
### A. Visual learning Design
* **Primary Visuals**: Long list segment split visually into segmented boxes of size k.
* **State Highlights**:
  * **Active Block**: Highlighted with a dotted bounding box.
  * **Group Reversal**: Inner nodes reverse pointer arrows sequentially within the block.

### B. Animation Design
* **Reversal Rotation**: Block elements rotate around a central axis while reversing their inner pointers.
* **Outer Link Stitch**: Connecting arrows from predecessor groups snap to the new group head.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom list length and group size `K` inputs.
* **Real-time Variables**:
  * `group_head`: Boundary tracker.
  * `k`: Segment size.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  # Complex k-group pointer reversals
  curr = head
  # count k, reverse sub-segment
  ```

---

# LEVEL 4: TREES

## 1. Tree DFS
### A. Visual learning Design
* **Primary Visuals**: Binary Tree layout with circles representing nodes. A sidebar displays the recursive **Call Stack**.
* **State Highlights**:
  * **Call Stack Card**: Displays active function calls (e.g. `dfs(node_5)`).
  * **Path Highlight**: Visited nodes and edges are connected by glowing neon paths.

### B. Animation Design
* **Node Pulse**: Node expands slightly when entering the stack and shrinks when popped (backtracking).
* **Recursion Trail**: The traversal path glides along parent-child edges like a glowing pulse.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Tree customizer (add/remove nodes, max depth 4).
  * Pre-order, In-order, and Post-order traversal dropdowns.
* **Real-time Variables**:
  * `stack_depth`: Height of call stack.
  * `visited_list`: Ordered list of processed nodes.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  def dfs(node):
      if not node: return
      visit(node)
      dfs(node.left)
      dfs(node.right)
  ```

---

## 2. Tree BFS
### A. Visual learning Design
* **Primary Visuals**: Binary Tree layout paired with a horizontal **FIFO Queue** strip at the bottom.
* **State Highlights**:
  * **Level Lines**: Dotted horizontal bounds dividing tree levels.
  * **Queue States**: Active level nodes reside inside queue cells with clear level labels.

### B. Animation Design
* **Queue In/Out**: Nodes slide out of the queue from the left and sweep down. Their children enter the queue from the right with a smooth slide transition.
* **Level Sweep**: Dynamic spotlight shifts from level to level.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Tree builder tool.
  * Play, pause, step forward/backward buttons.
* **Real-time Variables**:
  * `queue`: Live list of queued nodes.
  * `current_level`: Active height value.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  queue = deque([root])
  while queue:
      node = queue.popleft()
      if node.left: queue.append(node.left)
  ```

---

## 3. Tree Traversals
*Integrates DFS and BFS configurations into a single tree visualizer, highlighting Pre-order (Node-L-R), In-order (L-Node-R), and Post-order (L-R-Node) visitation paths side-by-side.*

---

## 4. Lowest Common Ancestor (LCA)
### A. Visual learning Design
* **Primary Visuals**: Binary Tree. Target nodes P and Q are highlighted in high-contrast purple and yellow.
* **State Highlights**:
  * **Search Path**: DFS search paths climbing from P and Q are traced in matching colors.
  * **LCA Node**: Flashes neon green where paths first intersect.

### B. Animation Design
* **Path Merge**: Glowing trails scale upward from target nodes, converging at the LCA node.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Tree selector, node target node pickers for P and Q.
* **Real-time Variables**:
  * `p`, `q`: Targeted nodes.
  * `lca`: Found shared ancestor.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  left = self.lowestCommonAncestor(root.left, p, q)
  right = self.lowestCommonAncestor(root.right, p, q)
  if left and right: return root
  ```

---

## 5. Tree Construction
### A. Visual learning Design
* **Primary Visuals**: Split-pane layout:
  1. Horizontal Traversal Arrays (e.g. Preorder & Inorder).
  2. Growing Binary Tree diagram.
* **State Highlights**:
  * **Pivot Scan**: Active root element highlighted in the preorder list.
  * **Split Boundaries**: Sliding boundaries split the inorder array into left and right sub-ranges.

### B. Animation Design
* **Node Grow**: A node pops out of the preorder list and spawns as a tree node, growing its left/right child branch lines.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Pre-loaded traversal list selector.
* **Real-time Variables**:
  * `preorder_val`: Current pivot value.
  * `inorder_bounds`: Active `[left_bound, right_bound]` indexes.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  root_val = preorder[pre_idx]
  mid = inorder_map[root_val]
  root.left = build(left, mid - 1)
  ```

---

# LEVEL 5: GRAPHS

## 1. Graph DFS
### A. Visual learning Design
* **Primary Visuals**: Network graph (nodes and undirected/directed edges). A sidebar lists the **Visited Set** and the **Recursion Stack**.
* **State Highlights**:
  * **Active Node**: Neon green border pulse.
  * **Visited Set**: Circular indicators entering a grid table.
  * **Backtracking Edge**: Edge turns dotted red as path search retreats.

### B. Animation Design
* **Depth Advance**: Traversal glides down node connections. Redundant paths to visited nodes trigger a quick alert flash before retreating.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Graph editor (click to draw nodes, drag to add edges).
* **Real-time Variables**:
  * `visited`: Live unique set of keys.
  * `stack`: Live active node stack list.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  def dfs(node, visited):
      visited.add(node)
      for neighbor in graph[node]:
          if neighbor not in visited:
              dfs(neighbor, visited)
  ```

---

## 2. Graph BFS
### A. Visual learning Design
* **Primary Visuals**: Network graph, horizontal **FIFO Queue** strip, and **Visited Set** display.
* **State Highlights**:
  * **Wavefront Wave**: Visited nodes light up in concentric "ripple" colors radiating from the start node.

### B. Animation Design
* **Radial Spread**: Outer nodes slide into the queue as parent nodes are dequeued, expanding the visited boundary radially.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Graph editor, start node picker.
* **Real-time Variables**:
  * `queue`: Deque elements tracking neighbor scans.
  * `shortest_path_dict`: Live node distance map.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  # Breadth-first neighbor expansion loops
  if neighbor not in visited:
      visited.add(neighbor)
      queue.append(neighbor)
  ```

---

## 3. Topological Sort
### A. Visual learning Design
* **Primary Visuals**: Directed Acyclic Graph (DAG) representing task schedules, paired with an **Indegree Map** panel.
* **State Highlights**:
  * **Zero Indegree Nodes**: Nodes flash neon yellow as their indegrees drop to 0.
  * **Sort Strip**: Nodes slide down sequentially into a flat timeline grid representing the final order.

### B. Animation Design
* **Edge Dissolve**: When a node is processed, its outgoing edges dissolve with a fading laser animation, dropping child node indegree counters.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Custom task dependency graph builder.
* **Real-time Variables**:
  * `indegrees`: Map of node -> remaining dependency count.
  * `zero_queue`: Queue holding nodes with 0 dependencies.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  for neighbor in graph[node]:
      indegree[neighbor] -= 1
      if indegree[neighbor] == 0:
          queue.append(neighbor)
  ```

---

## 4. Union Find
### A. Visual learning Design
* **Primary Visuals**: Disconnected node groups scattered across the canvas. Below is the **Parent Array** table.
* **State Highlights**:
  * **Find Operation**: Highlight path climbing from target node up to group root.
  * **Union Operation**: Connection line draws between group roots, joining the disjoint sets.

### B. Animation Design
* **Path Compression**: Dynamic jump where intermediate nodes disconnect from parents and re-attach directly to the group root.
* **Group Snap**: Connected components align visually.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Add custom nodes, "Union(A, B)" and "Find(A)" inputs.
* **Real-time Variables**:
  * `parents`: Parent index map array.
  * `ranks`: Sub-tree tree ranks.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  def find(i):
      if parent[i] == i: return i
      parent[i] = find(parent[i])  # Path compression
      return parent[i]
  ```

---

## 5. Shortest Path (Dijkstra)
### A. Visual learning Design
* **Primary Visuals**: Weighted network graph, **Min-Heap Queue**, and **Shortest Distances Table**.
* **State Highlights**:
  * **Edge Weight**: Numerical labels on connections.
  * **Relaxation**: Node distance labels update to lower values, flashing green.

### B. Animation Design
* **Edge Pulse**: Laser pulses travel along paths to neighbors, updating their distance values in real-time.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Weighted graph builder, source/destination pickers.
* **Real-time Variables**:
  * `heap`: Live queue tracking `(distance, node)` pairs.
  * `distances`: Active minimum path cost table.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  if dist + weight < distances[neighbor]:
      distances[neighbor] = dist + weight
      heappush(pq, (distances[neighbor], neighbor))
  ```

---

# LEVEL 6: ADVANCED PATTERNS

## 1. Backtracking
### A. Visual learning Design
* **Primary Visuals**: **Recursion Tree** paired with a Chessboard or Matrix Board layout.
* **State Highlights**:
  * **Invalid State**: Row/Cell flashes red.
  * **Reversion (Undo)**: The state (e.g. Queen piece placed) dissolves as the search backtracks.

### B. Animation Design
* **Branch Step**: Traversal lines slide down to child branches. On failure, the trail retracts backward up the branch to the parent node.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Mode toggles: "N-Queens Solver", "Permutations Generator".
* **Real-time Variables**:
  * `recursion_level`: Active branch depth.
  * `current_solutions`: Successful solution count.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  path.append(candidate)
  backtrack(next_idx)
  path.pop()  # Undo choice step
  ```

---

## 2. Recursion
*Provides generic call stack tracking, demonstrating basic base case triggers and stack frames accumulation.*

---

## 3. Dynamic Programming
### A. Visual learning Design
* **Primary Visuals**: Split-pane layout:
  1. **Recursion Tree**: Shows duplicate sub-problem computations.
  2. **Memoization Table (1D or 2D grid)**: Displays stored state results.
* **State Highlights**:
  * **Repeated Calculation**: Red outlines flag duplicate tree node calls.
  * **Memo Table Hit**: The visual table flashes green, intercepting tree calls and returning stored values instantly.

### B. Animation Design
* **Memo Hit Jump**: Pointer path shoots from the tree node directly to the Memo Table cell, pulling the result back.
* **Table Cell Write**: Values write into table cells with a neon slide-in.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Mode: "Fibonacci Memo", "Knapsack Grid".
  * Grid customizer tools.
* **Real-time Variables**:
  * `dp_table`: Active memo dictionary grid.
  * `sub_problems_saved`: Saved recursive steps counter.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  if n in memo: return memo[n]
  memo[n] = fib(n-1) + fib(n-2)
  return memo[n]
  ```

---

## 4. Greedy
*Demonstrates dynamic optimal interval picking or weight selection, sorting inputs beforehand to select locally optimal choices.*

---

## 5. Trie (Prefix Tree)
### A. Visual learning Design
* **Primary Visuals**: Multi-branch Character Tree layout.
* **State Highlights**:
  * **Insert word**: Highlight character path nodes one by one.
  * **Word Complete Node**: Leaf nodes are marked with a distinct gold border (`isEndOfWord = true`).

### B. Animation Design
* **Character Spawn**: New branch nodes grow dynamically from parent keys with high-ease scale-up animations.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Input fields to "Insert Word", "Search Word", or "Search Prefix".
* **Real-time Variables**:
  * `prefix_searched`: Query string.
  * `match_found`: Boolean.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  for char in word:
      if char not in curr.children:
          curr.children[char] = TrieNode()
      curr = curr.children[char]
  curr.is_word = True
  ```

---

## 6. Segment Tree
### A. Visual learning Design
* **Primary Visuals**: Horizontal original array paired with a comprehensive **Balanced Segment Tree** above it.
* **State Highlights**:
  * **Range Bounds**: Node circles display their range (e.g. `[0..3]`) along with aggregate values (e.g. range sum `15`).
  * **Query Splitting**: Range query highlights root segments, splitting queries into left/right child overlaps.

### B. Animation Design
* **Tree Update**: Changing a value in the original array triggers a glowing pulse that travels up the tree, updating all ancestor node values.

### C. Interactive Simulator & User Controls
* **Interactive Playground**:
  * Original array editor.
  * Range Query bounds sliders `[L..R]`.
* **Real-time Variables**:
  * `range_query`: Input index boundaries.
  * `sum_result`: Calculated aggregate.

### D. Code Visualization Sync
* **Synced Code Block**:
  ```python
  def update(tree_idx, lo, hi, arr_idx, val):
      # bubble update values to parent nodes
  ```

---

# MOCK INTERVIEW MODE ARCHITECTURE

```
+-------------------------------------------------------------+
|  [algoverse]  Mock Interview: Minimum Window Substring     |
+-------------------------------------------------------------+
|  Problem Description           |  Code IDE Pane             |
|  Given two strings s and t...  |  def min_window(s, t):     |
|                                |      # Write code here     |
|  [Hint 1: Map frequencies]     |                            |
+--------------------------------+----------------------------+
|  Dynamic Visual Dry-Run Pane (Synchronized with IDE)        |
|  s: [ A ][ D ][ O ][ B ][ E ][ C ] ...   t: [ A ][ B ][ C ] |
|  [L]                           [R]                          |
+-------------------------------------------------------------+
|  Controls: [ Start ]  [ Trigger Hint ]  [ Run Complexity ] |
+-------------------------------------------------------------+
```

### A. Core Components
1. **Mock Code IDE Pane**: Monaco-editor pane for sandbox compilation.
2. **Dynamic Visual Dry-Run**: Linked simulator highlighting pointers and variables.
3. **Interview Panel**: Houses the countdown timer, hint levels, and post-evaluation dashboards.

### B. Hint System Flow
* **Level 1 (Concept Hint)**: Explains the pattern algorithm in plain English.
* **Level 2 (Animation Cue)**: Visualizes the next pointer shift or element highlight.
* **Level 3 (Dry-run step)**: Highlights the code line map to debug failing states.

### C. Post-Evaluation
* Evaluates code test cases.
* Generates a structural performance score card detailing time/space complexity analysis reports.

---

# PATTERN RECOGNITION TRAINER ARCHITECTURE

```
+-------------------------------------------------------------+
|  [algoverse]  Pattern Recognition Trainer (Score: 120 XP)   |
+-------------------------------------------------------------+
|  Problem Statement:                                         |
|  "Given an unsorted array of integers, return the length    |
|   of the longest consecutive elements sequence."            |
+-------------------------------------------------------------+
|  Identify the Core Pattern:                                 |
|  [ Sliding Window ]  [ HashMap Lookup ]  [ Two Pointers ]   |
|  [ Monotonic Stack]  [ Binary Search  ]  [ Merge Intervals] |
+-------------------------------------------------------------+
|  Feedback Panel:                                            |
|  (Appears after selection with visual clue highlights)      |
+-------------------------------------------------------------+
```

### A. Core Components
1. **Challenge Card**: Displays problem statements without naming the pattern.
2. **Tag Selection Deck**: Interactive cards representing roadmap patterns.
3. **Clue Highlight Engine**: Interactive text highlighting showing problem keywords (e.g. *consecutive*, *contiguous*, *sorted*) to train recognition skills.

### B. User Flow
1. User reads the problem.
2. Selects correct tag card.
3. If correct: Card turns green, awards XP, and displays a step-by-step visual breakdown of the matching pattern clues.
4. If incorrect: Card turns red, displays a hint, and encourages the user to try again.
