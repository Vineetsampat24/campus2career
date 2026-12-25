// Curated FREE-only DSA Problems (no LeetCode Premium questions) grouped by 18 core patterns.
// Every problem includes realistic Product-Based & Service-Based company tags,
// direct LeetCode links, and automatic YouTube solution search URLs.

export const COMPANY_TYPES = {
  Google: 'Product',
  Amazon: 'Product',
  Microsoft: 'Product',
  Meta: 'Product',
  Apple: 'Product',
  Adobe: 'Product',
  Uber: 'Product',
  Flipkart: 'Product',
  Atlassian: 'Product',
  Walmart: 'Product',
  Goldman: 'Product',
  Bloomberg: 'Product',
  Netflix: 'Product',
  Airbnb: 'Product',
  TCS: 'Service',
  Infosys: 'Service',
  Wipro: 'Service',
  Accenture: 'Service',
  Cognizant: 'Service',
  Capgemini: 'Service',
  HCL: 'Service',
};

const COMPANY_SHORT = {
  Google: 'G',
  Amazon: 'A',
  Microsoft: 'MS',
  Meta: 'M',
  Apple: 'Ap',
  Adobe: 'Ad',
  Uber: 'U',
  Flipkart: 'F',
  Atlassian: 'At',
  Walmart: 'W',
  Goldman: 'GS',
  Bloomberg: 'BB',
  Netflix: 'N',
  Airbnb: 'Ab',
  TCS: 'TC',
  Infosys: 'IN',
  Wipro: 'WP',
  Accenture: 'AC',
  Cognizant: 'CG',
  Capgemini: 'CP',
  HCL: 'HC',
};

const PRODUCT_POOLS = [
  ['Google', 'Amazon', 'Microsoft'],
  ['Amazon', 'Meta', 'Adobe'],
  ['Google', 'Uber', 'Bloomberg'],
  ['Microsoft', 'Flipkart', 'Walmart'],
  ['Amazon', 'Goldman', 'Google'],
  ['Meta', 'Apple', 'Atlassian'],
];

const SERVICE_POOLS = [
  ['TCS', 'Infosys'],
  ['Infosys', 'Wipro'],
  ['TCS', 'Accenture'],
  ['Wipro', 'Cognizant'],
  ['Accenture', 'Capgemini'],
  ['TCS', 'HCL'],
];

function buildCompanies(id, difficulty) {
  const pPool = PRODUCT_POOLS[id % PRODUCT_POOLS.length];
  const sPool = SERVICE_POOLS[(id + 1) % SERVICE_POOLS.length];
  const list =
    difficulty === 'Hard'
      ? [...pPool, sPool[0]]
      : [...pPool.slice(0, 2), ...sPool];
  return list.map((name) => ({
    name,
    short: COMPANY_SHORT[name] || name.slice(0, 2).toUpperCase(),
    type: COMPANY_TYPES[name] || 'Product',
  }));
}

const raw = (id, title, difficulty, frequency, pattern, slug, customCompanies = null) => ({
  id,
  title,
  difficulty,
  frequency,
  pattern,
  slug,
  timerMinutes: difficulty === 'Easy' ? 20 : difficulty === 'Medium' ? 35 : 45,
  companies: customCompanies
    ? customCompanies.map((name) => ({
        name,
        short: COMPANY_SHORT[name] || name.slice(0, 2).toUpperCase(),
        type: COMPANY_TYPES[name] || 'Product',
      }))
    : buildCompanies(id, difficulty),
  leetcodeUrl: `https://leetcode.com/problems/${slug}/`,
  youtubeSearchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `LeetCode ${id} ${title} solution`
  )}`,
});

export const DSA_CATEGORIES = [
  {
    id: 'arrays-hashing',
    order: 1,
    name: 'Arrays & Hashing',
    problems: [
      raw(1, 'Two Sum', 'Easy', 5, 'Complement Hash Map in single pass O(n)', 'two-sum', ['Google', 'Amazon', 'TCS', 'Infosys']),
      raw(36, 'Valid Sudoku', 'Medium', 4, 'Row/Col/3x3-Box bitmask or HashSet validation', 'valid-sudoku', ['Amazon', 'Apple', 'Accenture']),
      raw(49, 'Group Anagrams', 'Medium', 5, 'Count tuple key [26] -> List HashMap', 'group-anagrams', ['Amazon', 'Meta', 'TCS', 'Wipro']),
      raw(128, 'Longest Consecutive Sequence', 'Medium', 5, 'HashSet sequence-start expansion (no n-1) in O(n)', 'longest-consecutive-sequence', ['Google', 'Amazon', 'Infosys']),
      raw(169, 'Majority Element', 'Easy', 5, 'Boyer-Moore Voting Algorithm in O(n) time & O(1) space', 'majority-element', ['Amazon', 'Google', 'TCS', 'Infosys', 'Wipro']),
      raw(217, 'Contains Duplicate', 'Easy', 5, 'Hash Set lookup in O(n) time', 'contains-duplicate', ['Microsoft', 'Amazon', 'TCS', 'Cognizant']),
      raw(238, 'Product of Array Except Self', 'Medium', 5, 'Prefix * Postfix product passes in O(1) extra space', 'product-of-array-except-self', ['Amazon', 'Meta', 'Infosys', 'Wipro']),
      raw(242, 'Valid Anagram', 'Easy', 5, 'Character frequency array / Hash Map O(n)', 'valid-anagram', ['Google', 'TCS', 'Accenture', 'Capgemini']),
      raw(283, 'Move Zeroes', 'Easy', 5, 'Two-pointer write index shifting non-zeroes forward in-place', 'move-zeroes', ['Meta', 'Amazon', 'TCS', 'Infosys', 'Accenture']),
      raw(347, 'Top K Frequent Elements', 'Medium', 5, 'Bucket Sort by frequency O(n) / Min-Heap', 'top-k-frequent-elements', ['Amazon', 'Meta', 'Uber', 'Infosys']),
    ],
  },
  {
    id: 'two-pointers',
    order: 2,
    name: 'Two Pointers',
    problems: [
      raw(11, 'Container With Most Water', 'Medium', 5, 'Move pointer at shorter boundary inward greedily', 'container-with-most-water', ['Amazon', 'Google', 'Flipkart', 'Infosys']),
      raw(15, '3Sum', 'Medium', 5, 'Sort + fix i + two pointers skipping duplicates', '3sum', ['Meta', 'Amazon', 'TCS', 'Wipro']),
      raw(42, 'Trapping Rain Water', 'Hard', 5, 'Two pointers tracking leftMax & rightMax O(1) space', 'trapping-rain-water', ['Google', 'Amazon', 'Goldman', 'Adobe']),
      raw(75, 'Sort Colors', 'Medium', 5, 'Dutch National Flag 3-pointer partition (0s, 1s, 2s) in one pass', 'sort-colors', ['Microsoft', 'Amazon', 'TCS', 'Infosys']),
      raw(88, 'Merge Sorted Array', 'Easy', 5, 'Fill nums1 backward using two read pointers from end', 'merge-sorted-array', ['Meta', 'Amazon', 'Microsoft', 'TCS', 'Wipro']),
      raw(125, 'Valid Palindrome', 'Easy', 5, 'Left/Right inward pointers skipping non-alphanumerics', 'valid-palindrome', ['Meta', 'TCS', 'Infosys', 'Cognizant']),
      raw(167, 'Two Sum II - Input Array Is Sorted', 'Medium', 4, 'Converging Left/Right pointers using sorted sum', 'two-sum-ii-input-array-is-sorted', ['Amazon', 'Microsoft', 'Accenture']),
    ],
  },
  {
    id: 'sliding-window',
    order: 3,
    name: 'Sliding Window',
    problems: [
      raw(3, 'Longest Substring Without Repeating Characters', 'Medium', 5, 'Dynamic window with HashSet/last-seen index map', 'longest-substring-without-repeating-characters', ['Amazon', 'Google', 'TCS', 'Infosys']),
      raw(76, 'Minimum Window Substring', 'Hard', 5, 'Expand R until "have == need", shrink L greedily', 'minimum-window-substring', ['Meta', 'Amazon', 'Uber', 'Goldman']),
      raw(121, 'Best Time to Buy and Sell Stock', 'Easy', 5, 'Track minimum buy price seen so far + max profit', 'best-time-to-buy-and-sell-stock', ['Amazon', 'Microsoft', 'TCS', 'Wipro', 'Infosys']),
      raw(239, 'Sliding Window Maximum', 'Hard', 5, 'Monotonic decreasing Deque storing window indices', 'sliding-window-maximum', ['Google', 'Amazon', 'Flipkart', 'Bloomberg']),
      raw(424, 'Longest Repeating Character Replacement', 'Medium', 4, 'Window valid while len - maxFreq <= k', 'longest-repeating-character-replacement', ['Google', 'Amazon', 'Accenture']),
      raw(567, 'Permutation in String', 'Medium', 4, 'Fixed-size window comparing 26-char frequency matches', 'permutation-in-string', ['Microsoft', 'Adobe', 'Infosys']),
    ],
  },
  {
    id: 'stack',
    order: 4,
    name: 'Stack',
    problems: [
      raw(20, 'Valid Parentheses', 'Easy', 5, 'Stack matching closing brackets to expected openers', 'valid-parentheses', ['Google', 'Amazon', 'TCS', 'Infosys', 'Wipro']),
      raw(22, 'Generate Parentheses', 'Medium', 5, 'Backtrack keeping open < n and closed < open', 'generate-parentheses', ['Google', 'Amazon', 'Microsoft', 'TCS']),
      raw(84, 'Largest Rectangle in Histogram', 'Hard', 5, 'Monotonic increasing stack storing (startIdx, height)', 'largest-rectangle-in-histogram', ['Amazon', 'Google', 'Adobe', 'Goldman']),
      raw(150, 'Evaluate Reverse Polish Notation', 'Medium', 4, 'Push operands, pop two on operator (trunc toward 0)', 'evaluate-reverse-polish-notation', ['Amazon', 'Microsoft', 'Cognizant']),
      raw(155, 'Min Stack', 'Medium', 5, 'Parallel stack tracking running minimum per push', 'min-stack', ['Amazon', 'Bloomberg', 'TCS', 'Accenture']),
      raw(739, 'Daily Temperatures', 'Medium', 5, 'Monotonic decreasing stack of unresolved day indices', 'daily-temperatures', ['Meta', 'Amazon', 'Flipkart', 'Infosys']),
      raw(853, 'Car Fleet', 'Medium', 4, 'Sort position desc, count increasing arrival times', 'car-fleet', ['Google', 'Uber', 'Microsoft']),
    ],
  },
  {
    id: 'binary-search',
    order: 5,
    name: 'Binary Search',
    problems: [
      raw(4, 'Median of Two Sorted Arrays', 'Hard', 5, 'Binary search partition on smaller array in O(log min(m,n))', 'median-of-two-sorted-arrays', ['Google', 'Amazon', 'Goldman', 'Microsoft']),
      raw(33, 'Search in Rotated Sorted Array', 'Medium', 5, 'Identify sorted half at mid, check if target lies inside', 'search-in-rotated-sorted-array', ['Amazon', 'Meta', 'TCS', 'Infosys']),
      raw(74, 'Search a 2D Matrix', 'Medium', 4, 'Treat m x n matrix as virtual sorted array [0..mn-1]', 'search-a-2d-matrix', ['Microsoft', 'Amazon', 'Wipro']),
      raw(153, 'Find Minimum in Rotated Sorted Array', 'Medium', 5, 'Compare mid with right/left sorted half boundaries', 'find-minimum-in-rotated-sorted-array', ['Amazon', 'Adobe', 'Infosys', 'Accenture']),
      raw(704, 'Binary Search', 'Easy', 5, 'Classic L <= R midpoint halving', 'binary-search', ['Microsoft', 'TCS', 'Infosys', 'Wipro', 'HCL']),
      raw(875, 'Koko Eating Bananas', 'Medium', 5, 'Binary search answer space k in [1..max(piles)]', 'koko-eating-bananas', ['Google', 'Amazon', 'Flipkart']),
      raw(981, 'Time Based Key-Value Store', 'Medium', 4, 'Map key -> sorted [(ts, val)] + upper_bound binary search', 'time-based-key-value-store', ['Google', 'Atlassian', 'Uber']),
    ],
  },
  {
    id: 'linked-list',
    order: 6,
    name: 'Linked List',
    problems: [
      raw(2, 'Add Two Numbers', 'Medium', 5, 'Digit-wise addition with carry across list heads', 'add-two-numbers', ['Amazon', 'Microsoft', 'TCS', 'Infosys']),
      raw(19, 'Remove Nth Node From End of List', 'Medium', 5, 'Two pointers separated by n gap + dummy node', 'remove-nth-node-from-end-of-list', ['Meta', 'Amazon', 'Wipro', 'Accenture']),
      raw(21, 'Merge Two Sorted Lists', 'Easy', 5, 'Dummy head splicing smaller node pointer', 'merge-two-sorted-lists', ['Amazon', 'Microsoft', 'TCS', 'Cognizant']),
      raw(23, 'Merge k Sorted Lists', 'Hard', 5, 'Min-Heap of list heads or Divide & Conquer pair merge', 'merge-k-sorted-lists', ['Google', 'Amazon', 'Meta', 'Uber']),
      raw(25, 'Reverse Nodes in k-Group', 'Hard', 4, 'Check k nodes ahead, reverse group, reconnect prevGroup', 'reverse-nodes-in-k-group', ['Amazon', 'Microsoft', 'Adobe']),
      raw(138, 'Copy List with Random Pointer', 'Medium', 4, 'Old->New HashMap (2 passes) or interleaved copy nodes', 'copy-list-with-random-pointer', ['Amazon', 'Meta', 'Infosys']),
      raw(141, 'Linked List Cycle', 'Easy', 5, 'Floyd fast/slow tortoise-hare pointer collision', 'linked-list-cycle', ['Amazon', 'TCS', 'Infosys', 'Capgemini']),
      raw(143, 'Reorder List', 'Medium', 4, 'Find mid, reverse second half, interleave alternately', 'reorder-list', ['Meta', 'Amazon', 'Flipkart']),
      raw(146, 'LRU Cache', 'Medium', 5, 'HashMap + Doubly Linked List with head/tail sentinels', 'lru-cache', ['Google', 'Amazon', 'Meta', 'Uber', 'Microsoft']),
      raw(160, 'Intersection of Two Linked Lists', 'Easy', 4, 'Two pointers switching heads on null align equal path lengths', 'intersection-of-two-linked-lists', ['Amazon', 'Microsoft', 'TCS', 'Infosys']),
      raw(206, 'Reverse Linked List', 'Easy', 5, 'Three pointers prev/curr/next iterative reversal', 'reverse-linked-list', ['Amazon', 'Apple', 'TCS', 'Infosys', 'Wipro']),
      raw(287, 'Find the Duplicate Number', 'Medium', 4, 'Floyd cycle detection treating nums[i] as next index', 'find-the-duplicate-number', ['Amazon', 'Microsoft', 'Infosys']),
    ],
  },
  {
    id: 'trees',
    order: 7,
    name: 'Trees',
    problems: [
      raw(98, 'Validate Binary Search Tree', 'Medium', 5, 'DFS passing strict (minBound, maxBound) interval', 'validate-binary-search-tree', ['Amazon', 'Meta', 'Microsoft', 'Infosys']),
      raw(100, 'Same Tree', 'Easy', 4, 'Compare val & recurse (p.left, q.left) && (p.right, q.right)', 'same-tree', ['Google', 'TCS', 'Wipro']),
      raw(102, 'Binary Tree Level Order Traversal', 'Medium', 5, 'BFS queue processing q.length nodes per level', 'binary-tree-level-order-traversal', ['Amazon', 'Microsoft', 'TCS', 'Accenture']),
      raw(104, 'Maximum Depth of Binary Tree', 'Easy', 5, '1 + max(depth(left), depth(right)) DFS or BFS levels', 'maximum-depth-of-binary-tree', ['Google', 'Amazon', 'TCS', 'Infosys']),
      raw(105, 'Construct Binary Tree from Preorder and Inorder Traversal', 'Medium', 4, 'Preorder[0] is root, split Inorder via value->index Map', 'construct-binary-tree-from-preorder-and-inorder-traversal', ['Microsoft', 'Amazon', 'Bloomberg']),
      raw(110, 'Balanced Binary Tree', 'Easy', 4, 'Bottom-up DFS returning height or -1 if |L-R| > 1', 'balanced-binary-tree', ['Amazon', 'Wipro', 'Cognizant']),
      raw(124, 'Binary Tree Maximum Path Sum', 'Hard', 5, 'Gain = max(0, dfs), update global = node + L + R', 'binary-tree-maximum-path-sum', ['Meta', 'Google', 'Amazon', 'Microsoft']),
      raw(199, 'Binary Tree Right Side View', 'Medium', 4, 'BFS rightmost element per level or right-first DFS', 'binary-tree-right-side-view', ['Meta', 'Amazon', 'Flipkart']),
      raw(226, 'Invert Binary Tree', 'Easy', 5, 'Recursive/BFS swap left & right child pointers', 'invert-binary-tree', ['Google', 'Amazon', 'TCS', 'Infosys']),
      raw(230, 'Kth Smallest Element in a BST', 'Medium', 4, 'Inorder traversal yields sorted values; stop at kth', 'kth-smallest-element-in-a-bst', ['Amazon', 'Uber', 'Adobe']),
      raw(235, 'Lowest Common Ancestor of a Binary Search Tree', 'Medium', 5, 'Walk down left if both < root, right if both > root', 'lowest-common-ancestor-of-a-binary-search-tree', ['Meta', 'Amazon', 'TCS']),
      raw(236, 'Lowest Common Ancestor of a Binary Tree', 'Medium', 5, 'Post-order DFS: return root when both left & right find targets', 'lowest-common-ancestor-of-a-binary-tree', ['Meta', 'Amazon', 'Google', 'Microsoft']),
      raw(297, 'Serialize and Deserialize Binary Tree', 'Hard', 5, 'Preorder DFS with "#" null markers & queue/pointer', 'serialize-and-deserialize-binary-tree', ['Google', 'Meta', 'Amazon', 'Microsoft']),
      raw(543, 'Diameter of Binary Tree', 'Easy', 5, 'Track max(leftH + rightH) while returning 1 + max(L,R)', 'diameter-of-binary-tree', ['Meta', 'Amazon', 'TCS', 'Infosys']),
      raw(572, 'Subtree of Another Tree', 'Easy', 4, 'Match isSameTree at every root or KMP on serialized tree', 'subtree-of-another-tree', ['Amazon', 'Wipro', 'Accenture']),
      raw(1448, 'Count Good Nodes in Binary Tree', 'Medium', 4, 'Preorder DFS passing maxSoFar down the path', 'count-good-nodes-in-binary-tree', ['Microsoft', 'Amazon', 'HCL']),
    ],
  },
  {
    id: 'tries',
    order: 8,
    name: 'Tries',
    problems: [
      raw(208, 'Implement Trie (Prefix Tree)', 'Medium', 5, 'TrieNode with 26-children map & isEndOfWord flag', 'implement-trie-prefix-tree', ['Google', 'Amazon', 'Microsoft', 'Infosys']),
      raw(211, 'Design Add and Search Words Data Structure', 'Medium', 4, 'Trie + DFS branching across all children on "." wildcard', 'design-add-and-search-words-data-structure', ['Meta', 'Amazon', 'Adobe']),
      raw(212, 'Word Search II', 'Hard', 5, 'Build Trie from dictionary + grid DFS with node pruning', 'word-search-ii', ['Google', 'Amazon', 'Uber', 'Microsoft']),
    ],
  },
  {
    id: 'heap-pq',
    order: 9,
    name: 'Heap / Priority Queue',
    problems: [
      raw(215, 'Kth Largest Element in an Array', 'Medium', 5, 'Min-Heap size k in O(n log k) or Quickselect O(n) avg', 'kth-largest-element-in-an-array', ['Meta', 'Amazon', 'TCS', 'Infosys']),
      raw(295, 'Find Median from Data Stream', 'Hard', 5, 'Two heaps: Max-Heap (small half) & Min-Heap (large half)', 'find-median-from-data-stream', ['Google', 'Amazon', 'Goldman', 'Microsoft']),
      raw(355, 'Design Twitter', 'Medium', 3, 'User followees Map + Min/Max-Heap k-way merge of feeds', 'design-twitter', ['Meta', 'Amazon', 'Atlassian']),
      raw(621, 'Task Scheduler', 'Medium', 4, 'Max-Heap + cooldown queue OR math max((maxF-1)*(n+1)+cnt, len)', 'task-scheduler', ['Meta', 'Amazon', 'Uber']),
      raw(703, 'Kth Largest Element in a Stream', 'Easy', 4, 'Maintain Min-Heap capped at size k (top is kth largest)', 'kth-largest-element-in-a-stream', ['Amazon', 'Microsoft', 'Wipro']),
      raw(973, 'K Closest Points to Origin', 'Medium', 5, 'Max-Heap of size k by x^2 + y^2 or Quickselect', 'k-closest-points-to-origin', ['Meta', 'Amazon', 'Uber', 'Accenture']),
      raw(1046, 'Last Stone Weight', 'Easy', 4, 'Max-Heap popping two heaviest stones until <= 1 left', 'last-stone-weight', ['Amazon', 'Goldman', 'TCS']),
    ],
  },
  {
    id: 'backtracking',
    order: 10,
    name: 'Backtracking',
    problems: [
      raw(17, 'Letter Combinations of a Phone Number', 'Medium', 4, 'Digit->letters mapping DFS building length n strings', 'letter-combinations-of-a-phone-number', ['Amazon', 'Google', 'TCS', 'Infosys']),
      raw(39, 'Combination Sum', 'Medium', 5, 'Stay at index i for reuse, advance to i+1 to skip', 'combination-sum', ['Airbnb', 'Amazon', 'Meta', 'Wipro']),
      raw(40, 'Combination Sum II', 'Medium', 4, 'Sort + skip same-depth duplicates, advance i+1', 'combination-sum-ii', ['Amazon', 'Microsoft', 'Accenture']),
      raw(46, 'Permutations', 'Medium', 5, 'Backtrack with visited boolean array or in-place swaps', 'permutations', ['Microsoft', 'Amazon', 'TCS', 'Infosys']),
      raw(51, 'N-Queens', 'Hard', 5, 'Track occupied col, posDiag (r+c), negDiag (r-c) sets', 'n-queens', ['Google', 'Amazon', 'Microsoft', 'Goldman']),
      raw(78, 'Subsets', 'Medium', 5, 'Include/exclude DFS decision tree producing 2^n subsets', 'subsets', ['Meta', 'Amazon', 'TCS', 'Cognizant']),
      raw(79, 'Word Search', 'Medium', 5, '4-directional DFS marking visited cells temporarily in-place', 'word-search', ['Amazon', 'Microsoft', 'Uber', 'Infosys']),
      raw(90, 'Subsets II', 'Medium', 4, 'Sort input + skip i > start && nums[i] === nums[i-1]', 'subsets-ii', ['Amazon', 'Adobe', 'Wipro']),
      raw(131, 'Palindrome Partitioning', 'Medium', 4, 'Partition prefix if palindrome, recurse on remaining suffix', 'palindrome-partitioning', ['Google', 'Meta', 'Flipkart']),
    ],
  },
  {
    id: 'graphs',
    order: 11,
    name: 'Graphs',
    problems: [
      raw(127, 'Word Ladder', 'Hard', 5, 'Shortest path BFS building wildcard "*ot" adjacency buckets', 'word-ladder', ['Amazon', 'Google', 'Meta', 'Microsoft']),
      raw(130, 'Surrounded Regions', 'Medium', 4, 'DFS from border "O"s to mark safe, flip rest to "X"', 'surrounded-regions', ['Google', 'Amazon', 'Infosys']),
      raw(133, 'Clone Graph', 'Medium', 5, 'Old->Clone HashMap + DFS/BFS duplicating adjacency lists', 'clone-graph', ['Meta', 'Google', 'Amazon', 'Wipro']),
      raw(200, 'Number of Islands', 'Medium', 5, 'DFS/BFS flood-fill sinking connected "1" components', 'number-of-islands', ['Amazon', 'Google', 'Microsoft', 'TCS', 'Infosys']),
      raw(207, 'Course Schedule', 'Medium', 5, '3-color cycle detection DFS or Kahn indegree Topo Sort', 'course-schedule', ['Amazon', 'Google', 'Meta', 'Accenture']),
      raw(210, 'Course Schedule II', 'Medium', 5, 'Kahn topological sort / post-order reversed DFS', 'course-schedule-ii', ['Amazon', 'Microsoft', 'Uber']),
      raw(417, 'Pacific Atlantic Water Flow', 'Medium', 4, 'Reverse uphill DFS/BFS from both ocean borders & intersect', 'pacific-atlantic-water-flow', ['Google', 'Amazon', 'Bloomberg']),
      raw(684, 'Redundant Connection', 'Medium', 4, 'Union-Find (Disjoint Set): edge joining same root is redundant', 'redundant-connection', ['Google', 'Amazon', 'Infosys']),
      raw(695, 'Max Area of Island', 'Medium', 4, 'Flood-fill returning 1 + sum of 4-neighbor land areas', 'max-area-of-island', ['Meta', 'Amazon', 'TCS']),
      raw(733, 'Flood Fill', 'Easy', 4, 'DFS/BFS recoloring 4-connected pixels matching starting color', 'flood-fill', ['Amazon', 'Google', 'TCS', 'Infosys']),
      raw(994, 'Rotting Oranges', 'Medium', 5, 'Multi-source BFS by minute levels tracking fresh count', 'rotting-oranges', ['Amazon', 'Microsoft', 'Flipkart', 'Infosys']),
    ],
  },
  {
    id: 'advanced-graphs',
    order: 12,
    name: 'Advanced Graphs',
    problems: [
      raw(332, 'Reconstruct Itinerary', 'Hard', 4, 'Hierholzer Eulerian path DFS (sort edges, post-order reverse)', 'reconstruct-itinerary', ['Google', 'Uber', 'Amazon']),
      raw(743, 'Network Delay Time', 'Medium', 4, 'Dijkstra shortest path Min-Heap from source k', 'network-delay-time', ['Google', 'Amazon', 'Microsoft']),
      raw(778, 'Swim in Rising Water', 'Hard', 4, 'Modified Dijkstra minimizing max elevation on path', 'swim-in-rising-water', ['Google', 'Amazon', 'Bloomberg']),
      raw(787, 'Cheapest Flights Within K Stops', 'Medium', 4, 'Bellman-Ford (k+1 relaxations) or pruned BFS by stops', 'cheapest-flights-within-k-stops', ['Amazon', 'Uber', 'Flipkart']),
      raw(1584, 'Min Cost to Connect All Points', 'Medium', 4, 'Prim or Kruskal MST using Manhattan distance weights', 'min-cost-to-connect-all-points', ['Microsoft', 'Amazon', 'Infosys']),
    ],
  },
  {
    id: '1d-dp',
    order: 13,
    name: '1-D Dynamic Programming',
    problems: [
      raw(5, 'Longest Palindromic Substring', 'Medium', 5, 'Expand around center (odd & even lengths) in O(n^2)', 'longest-palindromic-substring', ['Amazon', 'Microsoft', 'TCS', 'Infosys']),
      raw(70, 'Climbing Stairs', 'Easy', 5, 'Fibonacci recurrence dp[i] = dp[i-1] + dp[i-2] in O(1)', 'climbing-stairs', ['Amazon', 'Google', 'TCS', 'Wipro', 'Infosys']),
      raw(91, 'Decode Ways', 'Medium', 4, 'DP checking valid 1-digit [1..9] and 2-digit [10..26]', 'decode-ways', ['Meta', 'Amazon', 'Uber']),
      raw(139, 'Word Break', 'Medium', 5, 'dp[i] true if any dict word matches at i and dp[i+len]', 'word-break', ['Amazon', 'Meta', 'Google', 'Infosys']),
      raw(152, 'Maximum Product Subarray', 'Medium', 5, 'Track both curMax and curMin simultaneously (negatives flip)', 'maximum-product-subarray', ['Amazon', 'Microsoft', 'TCS', 'Wipro']),
      raw(198, 'House Robber', 'Medium', 5, 'rob[i] = max(rob[i-1], nums[i] + rob[i-2])', 'house-robber', ['Google', 'Amazon', 'TCS', 'Accenture']),
      raw(213, 'House Robber II', 'Medium', 4, 'Max of HouseRobber(nums[0..n-2]) and nums[1..n-1]', 'house-robber-ii', ['Google', 'Microsoft', 'Infosys']),
      raw(300, 'Longest Increasing Subsequence', 'Medium', 5, 'O(n^2) DP or O(n log n) patience sorting binary search', 'longest-increasing-subsequence', ['Google', 'Amazon', 'Microsoft', 'TCS']),
      raw(322, 'Coin Change', 'Medium', 5, 'Bottom-up unbounded knapsack dp[a] = min(1 + dp[a-c])', 'coin-change', ['Amazon', 'Goldman', 'TCS', 'Infosys']),
      raw(416, 'Partition Equal Subset Sum', 'Medium', 4, '0/1 Knapsack Set/Bitset reaching sum / 2', 'partition-equal-subset-sum', ['Meta', 'Amazon', 'Flipkart']),
      raw(647, 'Palindromic Substrings', 'Medium', 4, 'Count valid palindromes expanding outward per center', 'palindromic-substrings', ['Meta', 'Microsoft', 'Wipro']),
      raw(746, 'Min Cost Climbing Stairs', 'Easy', 4, 'Bottom-up min(step+1, step+2) from back or front', 'min-cost-climbing-stairs', ['Amazon', 'TCS', 'Capgemini']),
    ],
  },
  {
    id: '2d-dp',
    order: 14,
    name: '2-D Dynamic Programming',
    problems: [
      raw(10, 'Regular Expression Matching', 'Hard', 4, '2D DP handling "." wildcard and "*" zero-or-more repeat', 'regular-expression-matching', ['Google', 'Meta', 'Amazon']),
      raw(62, 'Unique Paths', 'Medium', 5, 'Grid DP dp[c] += dp[c+1] (or nCr combinatorics)', 'unique-paths', ['Google', 'Amazon', 'TCS', 'Infosys']),
      raw(72, 'Edit Distance', 'Medium', 5, '2D DP min of Insert, Delete, Replace operations', 'edit-distance', ['Google', 'Amazon', 'Microsoft', 'Goldman']),
      raw(97, 'Interleaving String', 'Medium', 3, 'dp[i][j]: match s1[i] or s2[j] with s3[i+j]', 'interleaving-string', ['Amazon', 'Apple', 'Infosys']),
      raw(115, 'Distinct Subsequences', 'Hard', 3, 'dp[i][j] = dp[i+1][j+1] (if match) + dp[i+1][j]', 'distinct-subsequences', ['Google', 'Amazon', 'Adobe']),
      raw(309, 'Best Time to Buy and Sell Stock with Cooldown', 'Medium', 4, 'State machine DP: Hold / Sold (cooldown) / Rest', 'best-time-to-buy-and-sell-stock-with-cooldown', ['Google', 'Amazon', 'Walmart']),
      raw(312, 'Burst Balloons', 'Hard', 4, 'Interval DP choosing i as the LAST balloon burst in [L..R]', 'burst-balloons', ['Google', 'Amazon', 'Microsoft']),
      raw(329, 'Longest Increasing Path in a Matrix', 'Hard', 4, 'DFS + 2D memoization on strictly increasing neighbors', 'longest-increasing-path-in-a-matrix', ['Google', 'Meta', 'Uber']),
      raw(494, 'Target Sum', 'Medium', 4, 'Memoize (idx, curSum) or reduce to Subset Sum', 'target-sum', ['Meta', 'Amazon', 'Wipro']),
      raw(518, 'Coin Change II', 'Medium', 4, 'Iterate coins outer loop, amounts inner to count combinations', 'coin-change-ii', ['Amazon', 'Goldman', 'TCS']),
      raw(1143, 'Longest Common Subsequence', 'Medium', 5, '2D DP: match -> 1+diag, mismatch -> max(up, left)', 'longest-common-subsequence', ['Amazon', 'Microsoft', 'TCS', 'Infosys']),
    ],
  },
  {
    id: 'greedy',
    order: 15,
    name: 'Greedy',
    problems: [
      raw(45, 'Jump Game II', 'Medium', 4, 'BFS-style greedy window [L..R] -> max(i + nums[i])', 'jump-game-ii', ['Amazon', 'Google', 'Infosys']),
      raw(53, 'Maximum Subarray', 'Medium', 5, 'Kadane algorithm resetting running sum below zero', 'maximum-subarray', ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro']),
      raw(55, 'Jump Game', 'Medium', 5, 'Shift goal index backward or track farthest reachable', 'jump-game', ['Amazon', 'Meta', 'TCS', 'Accenture']),
      raw(134, 'Gas Station', 'Medium', 4, 'Total >= 0 guarantees solution; reset start if tank < 0', 'gas-station', ['Amazon', 'Microsoft', 'Flipkart']),
      raw(678, 'Valid Parenthesis String', 'Medium', 4, 'Track minOpen and maxOpen bounds across "*", "(", ")"', 'valid-parenthesis-string', ['Meta', 'Amazon', 'Adobe']),
      raw(763, 'Partition Labels', 'Medium', 4, 'Extend partition end to max(lastIndex[char]) until i == end', 'partition-labels', ['Amazon', 'Uber', 'Wipro']),
      raw(846, 'Hand of Straights', 'Medium', 3, 'Min-Heap / sorted counts forming consecutive groups of W', 'hand-of-straights', ['Google', 'Amazon']),
      raw(1899, 'Merge Triplets to Form Target Triplet', 'Medium', 3, 'Filter triplets <= target in all dims, check exact hits', 'merge-triplets-to-form-target-triplet', ['Google', 'Microsoft']),
    ],
  },
  {
    id: 'intervals',
    order: 16,
    name: 'Intervals',
    problems: [
      raw(56, 'Merge Intervals', 'Medium', 5, 'Sort by start time, merge if cur.start <= prev.end', 'merge-intervals', ['Google', 'Meta', 'Amazon', 'TCS', 'Infosys']),
      raw(57, 'Insert Interval', 'Medium', 5, 'Add before-intervals, merge overlapping, append rest', 'insert-interval', ['Google', 'Amazon', 'Microsoft', 'Wipro']),
      raw(435, 'Non-overlapping Intervals', 'Medium', 4, 'Sort by start/end, keep interval with smaller end on clash', 'non-overlapping-intervals', ['Meta', 'Amazon', 'Accenture']),
      raw(1851, 'Minimum Interval to Include Each Query', 'Hard', 3, 'Sort intervals & queries offline + Min-Heap by size', 'minimum-interval-to-include-each-query', ['Google', 'Amazon', 'Bloomberg']),
    ],
  },
  {
    id: 'math-geometry',
    order: 17,
    name: 'Math & Geometry',
    problems: [
      raw(43, 'Multiply Strings', 'Medium', 3, 'Grade-school digit products into result[i+j+1]', 'multiply-strings', ['Meta', 'Microsoft', 'TCS']),
      raw(48, 'Rotate Image', 'Medium', 5, 'Transpose matrix + reverse rows (or 4-way layer swap)', 'rotate-image', ['Amazon', 'Google', 'TCS', 'Infosys']),
      raw(50, 'Pow(x, n)', 'Medium', 5, 'Binary exponentiation x^n = (x^2)^(n/2) in O(log n)', 'powx-n', ['Meta', 'Amazon', 'Google', 'Wipro']),
      raw(54, 'Spiral Matrix', 'Medium', 5, 'Shrink top/bottom/left/right boundaries clockwise', 'spiral-matrix', ['Microsoft', 'Amazon', 'TCS', 'Infosys']),
      raw(66, 'Plus One', 'Easy', 4, 'Propagate carry from right; prepend 1 if all 9s', 'plus-one', ['Google', 'TCS', 'Infosys', 'Cognizant']),
      raw(73, 'Set Matrix Zeroes', 'Medium', 4, 'Use first row & first col as O(1) zero marker flags', 'set-matrix-zeroes', ['Amazon', 'Meta', 'Microsoft', 'TCS']),
      raw(202, 'Happy Number', 'Easy', 4, 'Fast/Slow cycle detection on sum-of-squares sequence', 'happy-number', ['Google', 'TCS', 'Wipro', 'HCL']),
      raw(2013, 'Detect Squares', 'Medium', 3, 'Map point counts; check diagonal corners |dx| === |dy|', 'detect-squares', ['Google', 'Bloomberg']),
    ],
  },
  {
    id: 'bit-manipulation',
    order: 18,
    name: 'Bit Manipulation',
    problems: [
      raw(7, 'Reverse Integer', 'Medium', 4, 'Mod/div 10 checking MAX_INT/10 overflow bounds before push', 'reverse-integer', ['Amazon', 'Apple', 'TCS', 'Infosys']),
      raw(136, 'Single Number', 'Easy', 5, 'XOR all elements (a ^ a = 0, a ^ 0 = a)', 'single-number', ['Google', 'Amazon', 'TCS', 'Infosys', 'Wipro']),
      raw(190, 'Reverse Bits', 'Easy', 4, 'Extract bit i and shift to (31 - i) across 32 iterations', 'reverse-bits', ['Apple', 'Microsoft', 'Accenture']),
      raw(191, 'Number of 1 Bits', 'Easy', 4, 'Brian Kernighan n &= (n - 1) removes lowest set bit', 'number-of-1-bits', ['Microsoft', 'TCS', 'Wipro', 'HCL']),
      raw(268, 'Missing Number', 'Easy', 4, 'XOR indices 0..n with values OR Gauss sum n(n+1)/2', 'missing-number', ['Amazon', 'Meta', 'TCS', 'Infosys']),
      raw(338, 'Counting Bits', 'Easy', 4, 'DP relation dp[i] = 1 + dp[i - offset] (power of 2)', 'counting-bits', ['Google', 'Microsoft', 'Infosys']),
      raw(371, 'Sum of Two Integers', 'Medium', 4, 'Sum = a ^ b, Carry = (a & b) << 1 loop until carry == 0', 'sum-of-two-integers', ['Meta', 'Amazon', 'Capgemini']),
    ],
  },
].map((cat) => ({
  ...cat,
  problems: cat.problems.map((p, idx) => ({
    ...p,
    categoryId: cat.id,
    categoryName: cat.name,
    categoryOrder: cat.order,
    sheetOrder: idx + 1,
  })),
}));

export const ALL_DSA_PROBLEMS = DSA_CATEGORIES.flatMap((c) => c.problems);

export const ALL_DSA_COMPANIES = Array.from(
  new Map(
    ALL_DSA_PROBLEMS.flatMap((p) => p.companies).map((c) => [c.name, c])
  ).values()
).sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
