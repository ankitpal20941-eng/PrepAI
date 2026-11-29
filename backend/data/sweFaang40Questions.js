module.exports = { SWE_FAANG_QUESTIONS: [
  {
    "id": "swe_q_1",
    "number": 1,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Trees & Traversals",
    "text": "Given a Binary Search Tree (BST), which traversal algorithm visits all nodes in non-decreasing sorted order?",
    "options": [
      {
        "id": "A",
        "text": "In-order traversal (Left, Root, Right)"
      },
      {
        "id": "B",
        "text": "Pre-order traversal"
      },
      {
        "id": "C",
        "text": "Post-order traversal"
      },
      {
        "id": "D",
        "text": "Level-order traversal"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "By BST definition, left subtrees contain keys smaller than the root, and right subtrees contain keys greater. In-order traversal visits left, root, right, outputting sorted keys."
  },
  {
    "id": "swe_q_2",
    "number": 2,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Dynamic Programming",
    "text": "What is the optimal time complexity to solve the 0/1 Knapsack problem with N items and weight capacity W using standard dynamic programming?",
    "options": [
      {
        "id": "A",
        "text": "O(N * W)"
      },
      {
        "id": "B",
        "text": "O(2^N)"
      },
      {
        "id": "C",
        "text": "O(N log W)"
      },
      {
        "id": "D",
        "text": "O(W^2)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "The 2D table DP[N+1][W+1] evaluates each state in O(1) time, yielding pseudo-polynomial time O(N * W)."
  },
  {
    "id": "swe_q_3",
    "number": 3,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Graphs & Shortest Path",
    "text": "Which shortest path algorithm can correctly detect negative-weight cycles in a directed graph?",
    "options": [
      {
        "id": "A",
        "text": "Bellman-Ford Algorithm"
      },
      {
        "id": "B",
        "text": "Dijkstra's Algorithm with Min-Heap"
      },
      {
        "id": "C",
        "text": "Kruskal's Algorithm"
      },
      {
        "id": "D",
        "text": "Prim's Algorithm"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Bellman-Ford relaxes edges V-1 times. A V-th iteration that yields further relaxation identifies a negative weight cycle."
  },
  {
    "id": "swe_q_4",
    "number": 4,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Heaps & Priority Queues",
    "text": "What is the worst-case time complexity to find the median of a continuous real-time data stream of N elements using two heaps (max-heap for lower half, min-heap for upper half)?",
    "options": [
      {
        "id": "A",
        "text": "O(log N) per insert and O(1) per median query"
      },
      {
        "id": "B",
        "text": "O(1) per insert and O(N) per query"
      },
      {
        "id": "C",
        "text": "O(N) per insert and O(1) per query"
      },
      {
        "id": "D",
        "text": "O(log N) for both"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Inserting into one of the two balanced heaps takes O(log N). Peek at the top(s) gives the median in O(1)."
  },
  {
    "id": "swe_q_5",
    "number": 5,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Tries & String Matching",
    "text": "Which properties are TRUE regarding a Trie (Prefix Tree) data structure? (Select all that apply)",
    "options": [
      {
        "id": "A",
        "text": "Search and insert time complexity is O(L), where L is the key length."
      },
      {
        "id": "B",
        "text": "Keys with common prefixes share path nodes, saving space for large dictionaries."
      },
      {
        "id": "C",
        "text": "Lookup time depends strictly on the total number of words N stored, not word length."
      },
      {
        "id": "D",
        "text": "It efficiently supports auto-complete and longest common prefix queries."
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": 0,
    "type": "MSQ",
    "explanation": "Trie operations depend only on key length L, not total words N. A, B, and D are correct characteristics."
  },
  {
    "id": "swe_q_6",
    "number": 6,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Sliding Window",
    "text": "What is the minimum number of character comparisons required to check if a string of length N is an anagram of a pattern of length K (K <= N) using a sliding window frequency map?",
    "options": [
      {
        "id": "A",
        "text": "O(N) total time"
      },
      {
        "id": "B",
        "text": "O(N * K)"
      },
      {
        "id": "C",
        "text": "O(N^2)"
      },
      {
        "id": "D",
        "text": "O(N log K)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "With a fixed alphabet (e.g. 26 characters), incrementing the incoming char and decrementing the outgoing char allows O(1) matching checks per window position, totaling O(N)."
  },
  {
    "id": "swe_q_7",
    "number": 7,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Sorting & Stability",
    "text": "Which of the following sorting algorithms is NOT stable in its standard in-place implementation?",
    "options": [
      {
        "id": "A",
        "text": "QuickSort"
      },
      {
        "id": "B",
        "text": "MergeSort"
      },
      {
        "id": "C",
        "text": "InsertionSort"
      },
      {
        "id": "D",
        "text": "TimSort"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Standard QuickSort swaps non-adjacent elements over the pivot partition boundary, violating stable ordering of identical elements."
  },
  {
    "id": "swe_q_8",
    "number": 8,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Bit Manipulation",
    "text": "What is the result of the bitwise expression `n & (n - 1)` for any positive integer n in two's complement arithmetic?",
    "options": [
      {
        "id": "A",
        "text": "Clears the lowest set bit of n"
      },
      {
        "id": "B",
        "text": "Inverts all bits of n"
      },
      {
        "id": "C",
        "text": "Multiplies n by 2"
      },
      {
        "id": "D",
        "text": "Isolates the highest set bit"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Subtracting 1 flips all bits after the lowest set bit (inclusive). ANDing with n zeros out that lowest set bit."
  },
  {
    "id": "swe_q_9",
    "number": 9,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Disjoint Set Union",
    "text": "With both Union by Rank and Path Compression optimizations, what is the amortized time complexity of M operations on a Disjoint Set Union (DSU) of N elements?",
    "options": [
      {
        "id": "A",
        "text": "O(M * α(N)) where α is the inverse Ackermann function"
      },
      {
        "id": "B",
        "text": "O(M log N)"
      },
      {
        "id": "C",
        "text": "O(M * N)"
      },
      {
        "id": "D",
        "text": "O(N log M)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Tarjan proved that Union by Rank + Path Compression operates in O(α(N)) amortized time per operation, virtually O(1) in practical computing."
  },
  {
    "id": "swe_q_10",
    "number": 10,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Binary Search",
    "text": "What is the index returned by standard `lower_bound` on sorted array `[2, 4, 6, 8, 10]` for target 7 (0-indexed)? (Enter integer index)",
    "correctAnswer": "3",
    "marks": 4,
    "negativeMarks": 0,
    "type": "NAT",
    "explanation": "`lower_bound` returns the index of the first element not less than target. For 7, the first element >= 7 is 8 at index 3."
  },
  {
    "id": "swe_q_11",
    "number": 11,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Linked Lists & Pointers",
    "text": "Floyd's Cycle-Finding Algorithm (Tortoise and Hare) uses two pointers moving at speed 1 and 2. If a cycle exists, what is the maximum number of iterations before they meet?",
    "options": [
      {
        "id": "A",
        "text": "O(N) where N is the total number of nodes"
      },
      {
        "id": "B",
        "text": "O(N^2)"
      },
      {
        "id": "C",
        "text": "O(log N)"
      },
      {
        "id": "D",
        "text": "Infinite in worst case"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "The distance between the two pointers decreases by 1 in each step once both enter the cycle of length C <= N, guaranteeing meeting within O(N)."
  },
  {
    "id": "swe_q_12",
    "number": 12,
    "subject": "Data Structures & Algorithms",
    "section": "Data Structures & Algorithms",
    "topic": "Recursion & Trees",
    "text": "In a full binary tree with L leaves, what is the total number of internal nodes with two children? (Enter formula or property: L - 1)",
    "correctAnswer": "L - 1",
    "marks": 4,
    "negativeMarks": 0,
    "type": "NAT",
    "explanation": "In any strictly binary tree where every node has 0 or 2 children, Number of leaves L = Internal nodes I + 1. Hence I = L - 1."
  },
  {
    "id": "swe_q_13",
    "number": 13,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "CAP Theorem",
    "text": "According to Eric Brewer's CAP Theorem, in the inevitable presence of a network partition (P) in a distributed system, what trade-off must be made?",
    "options": [
      {
        "id": "A",
        "text": "Choose either Consistency (C) or Availability (A)"
      },
      {
        "id": "B",
        "text": "Sacrifice Partition Tolerance"
      },
      {
        "id": "C",
        "text": "Maintain both C and A simultaneously"
      },
      {
        "id": "D",
        "text": "Sacrifice latency for throughput"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Network partitions are unavoidable in real networks. When a partition occurs, an architect must choose whether to cancel the operation (C) or proceed with stale data (A)."
  },
  {
    "id": "swe_q_14",
    "number": 14,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Consistent Hashing",
    "text": "Consistent Hashing is commonly used in distributed caches (like Memcached) and Dynamo-style databases because:",
    "options": [
      {
        "id": "A",
        "text": "Only K/N keys need to be remapped on average when a node is added or removed, where K is total keys and N is node count."
      },
      {
        "id": "B",
        "text": "All keys are redistributed uniformly across every node on any topology change."
      },
      {
        "id": "C",
        "text": "It completely eliminates the need for hash functions."
      },
      {
        "id": "D",
        "text": "It requires synchronous two-phase commits."
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Consistent hashing maps nodes and keys to a ring, ensuring only ~1/Nth of keys migrate upon node joins/departures, preventing cache stampedes."
  },
  {
    "id": "swe_q_15",
    "number": 15,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Rate Limiting Algorithms",
    "text": "Which rate-limiting algorithms are capable of handling sudden bursts of traffic gracefully while maintaining an average rate? (Select all that apply)",
    "options": [
      {
        "id": "A",
        "text": "Token Bucket Algorithm"
      },
      {
        "id": "B",
        "text": "Leaky Bucket Algorithm (with queue buffer)"
      },
      {
        "id": "C",
        "text": "Fixed Window Counter Algorithm"
      },
      {
        "id": "D",
        "text": "Sliding Window Log"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": 0,
    "type": "MSQ",
    "explanation": "Token Bucket allows bursts up to bucket capacity; Leaky Bucket buffers bursts; Sliding Window Log smoothly tracks rolling timestamps. Fixed window suffers edge boundary burst doubled rates."
  },
  {
    "id": "swe_q_16",
    "number": 16,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Message Queues",
    "text": "How does Apache Kafka achieve extremely high write throughput compared to traditional JMS brokers?",
    "options": [
      {
        "id": "A",
        "text": "Sequential append-only disk I/O and zero-copy data transfer (via OS sendfile)"
      },
      {
        "id": "B",
        "text": "Running entirely in volatile RAM without disk persistence"
      },
      {
        "id": "C",
        "text": "Using random disk seeks for instant partition indexing"
      },
      {
        "id": "D",
        "text": "Eliminating consumer pull models in favor of UDP broadcasts"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Kafka leverages sequential disk writes (which rival RAM sequential speeds) along with the OS page cache and zero-copy `sendfile` syscall."
  },
  {
    "id": "swe_q_17",
    "number": 17,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Load Balancing",
    "text": "Which layer of the OSI model does an AWS ALB (Application Load Balancer) operate on?",
    "options": [
      {
        "id": "A",
        "text": "Layer 7 (Application Layer - HTTP/HTTPS)"
      },
      {
        "id": "B",
        "text": "Layer 4 (Transport Layer - TCP/UDP)"
      },
      {
        "id": "C",
        "text": "Layer 3 (Network Layer - IP)"
      },
      {
        "id": "D",
        "text": "Layer 2 (Data Link Layer)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "AWS ALB is a Layer 7 load balancer that inspects HTTP headers, path-based routing, cookies, and TLS termination."
  },
  {
    "id": "swe_q_18",
    "number": 18,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Database Sharding",
    "text": "When sharding a relational database horizontally by User ID, what is the primary drawback when executing queries?",
    "options": [
      {
        "id": "A",
        "text": "Cross-shard joins and distributed transactions (2PC) become complex and slow"
      },
      {
        "id": "B",
        "text": "Storage capacity decreases"
      },
      {
        "id": "C",
        "text": "Indexes cannot be created within individual shards"
      },
      {
        "id": "D",
        "text": "Write throughput is strictly halved"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Sharding makes queries across multiple shards (scatter-gather) costly and makes distributed ACID transactions (two-phase commit) very expensive."
  },
  {
    "id": "swe_q_19",
    "number": 19,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Caching Patterns",
    "text": "In the 'Cache-Aside' (Lazy Loading) design pattern, what occurs during a cache miss on a read request?",
    "options": [
      {
        "id": "A",
        "text": "The application fetches data directly from the DB and writes it to the cache before returning."
      },
      {
        "id": "B",
        "text": "The cache automatically queries the database synchronously on its own."
      },
      {
        "id": "C",
        "text": "The DB pushes the updated row to the cache asynchronously."
      },
      {
        "id": "D",
        "text": "The request fails with a 404 cache error."
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "In Cache-Aside, the application code itself queries cache, misses, queries database, writes into cache, and returns the result."
  },
  {
    "id": "swe_q_20",
    "number": 20,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Consensus Protocols",
    "text": "Which consensus algorithm is specifically designed to be more understandable than Paxos and is widely used in etcd and Consul?",
    "options": [
      {
        "id": "A",
        "text": "Raft"
      },
      {
        "id": "B",
        "text": "Zab (ZooKeeper Atomic Broadcast)"
      },
      {
        "id": "C",
        "text": "Gossip Protocol"
      },
      {
        "id": "D",
        "text": "Two-Phase Commit"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Ongaro and Ousterhout created Raft as an equivalent to Paxos with explicit leader election, log replication, and safety decomposed for understandability."
  },
  {
    "id": "swe_q_21",
    "number": 21,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "CDN & Edge Computing",
    "text": "What HTTP header is commonly set by origin servers to control how long a Content Delivery Network (CDN) caches an asset?",
    "options": [
      {
        "id": "A",
        "text": "Cache-Control: public, s-maxage=3600"
      },
      {
        "id": "B",
        "text": "Access-Control-Allow-Origin: *"
      },
      {
        "id": "C",
        "text": "X-Forwarded-For"
      },
      {
        "id": "D",
        "text": "Transfer-Encoding: chunked"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "`s-maxage` specifically overrides `max-age` for shared intermediate caches like CDNs and proxies."
  },
  {
    "id": "swe_q_22",
    "number": 22,
    "subject": "System Design & Architecture",
    "section": "System Design & Architecture",
    "topic": "Circuit Breaker Pattern",
    "text": "In the Circuit Breaker design pattern, what state allows a limited number of test requests to pass through to determine if the downstream service has recovered?",
    "options": [
      {
        "id": "A",
        "text": "Half-Open"
      },
      {
        "id": "B",
        "text": "Closed"
      },
      {
        "id": "C",
        "text": "Open"
      },
      {
        "id": "D",
        "text": "Degraded"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "When in Half-Open state, trial requests are allowed through; if they succeed, the breaker returns to Closed (normal). If they fail, it trips back to Open."
  },
  {
    "id": "swe_q_23",
    "number": 23,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "Event Loop & Concurrency",
    "text": "What is the exact execution order of logs in the following JavaScript code?\n\n```js\nconsole.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);\n```",
    "options": [
      {
        "id": "A",
        "text": "1, 4, 3, 2"
      },
      {
        "id": "B",
        "text": "1, 2, 3, 4"
      },
      {
        "id": "C",
        "text": "1, 4, 2, 3"
      },
      {
        "id": "D",
        "text": "1, 3, 4, 2"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Synchronous code runs first (1, 4). Microtasks queue (Promise callback 3) empties before macrotask queue (setTimeout callback 2). Result: 1, 4, 3, 2."
  },
  {
    "id": "swe_q_24",
    "number": 24,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "React Reconciliation",
    "text": "Why should array index NOT be used as the `key` prop in React lists with dynamic reordering or deletion?",
    "options": [
      {
        "id": "A",
        "text": "It causes incorrect component state reuse, unneeded re-renders, and subtle DOM input bugs."
      },
      {
        "id": "B",
        "text": "React will throw a runtime fatal TypeError."
      },
      {
        "id": "C",
        "text": "It disables browser DOM caching."
      },
      {
        "id": "D",
        "text": "Keys must always be UUID strings."
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Keys identify items for the diffing algorithm. When using index, inserting or deleting items shifts indices, causing React to associate old uncontrolled state with new items."
  },
  {
    "id": "swe_q_25",
    "number": 25,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "React Hooks",
    "text": "Which of the following statements about `useCallback` and `useMemo` in React are TRUE? (Select all that apply)",
    "options": [
      {
        "id": "A",
        "text": "`useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`."
      },
      {
        "id": "B",
        "text": "Both memoize values across renders to prevent unnecessary re-computations or child re-renders."
      },
      {
        "id": "C",
        "text": "Overusing them everywhere has zero memory or computational overhead."
      },
      {
        "id": "D",
        "text": "Passing an empty dependency array `[]` retains the initial memoized reference forever."
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "D"
    ],
    "marks": 4,
    "negativeMarks": 0,
    "type": "MSQ",
    "explanation": "A, B, and D are correct. C is false because closures and dependency array comparisons incur memory and garbage collection overhead."
  },
  {
    "id": "swe_q_26",
    "number": 26,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "Closures & Scope",
    "text": "What will the following code print to the console?\n\n```js\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 10);\n}\n```",
    "options": [
      {
        "id": "A",
        "text": "3, 3, 3"
      },
      {
        "id": "B",
        "text": "0, 1, 2"
      },
      {
        "id": "C",
        "text": "undefined, undefined, undefined"
      },
      {
        "id": "D",
        "text": "0, 0, 0"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "`var` is function-scoped. When the callbacks fire, the single shared variable `i` has already incremented to 3, printing 3, 3, 3."
  },
  {
    "id": "swe_q_27",
    "number": 27,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "Prototypes & Inheritance",
    "text": "In JavaScript, what does `Object.create(proto)` return?",
    "options": [
      {
        "id": "A",
        "text": "A new object whose internal [[Prototype]] is set to `proto`"
      },
      {
        "id": "B",
        "text": "A deep clone of `proto`"
      },
      {
        "id": "C",
        "text": "A copy of prototype methods bound to window"
      },
      {
        "id": "D",
        "text": "An frozen immutable object"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "`Object.create(proto)` creates an empty object inheriting directly from `proto` on its prototype chain."
  },
  {
    "id": "swe_q_28",
    "number": 28,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "Web Performance & Core Web Vitals",
    "text": "Which Core Web Vital metric measures visual stability and unexpected layout shifts during page load?",
    "options": [
      {
        "id": "A",
        "text": "CLS (Cumulative Layout Shift)"
      },
      {
        "id": "B",
        "text": "LCP (Largest Contentful Paint)"
      },
      {
        "id": "C",
        "text": "INP (Interaction to Next Paint)"
      },
      {
        "id": "D",
        "text": "TTFB (Time to First Byte)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "CLS measures unexpected layout shifts of visible elements as content asynchronously loads."
  },
  {
    "id": "swe_q_29",
    "number": 29,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "Security & Web Auth",
    "text": "Which cookie flags should be set to prevent Cross-Site Scripting (XSS) from reading sensitive authentication tokens?",
    "options": [
      {
        "id": "A",
        "text": "HttpOnly; Secure; SameSite=Strict"
      },
      {
        "id": "B",
        "text": "Domain=*; Path=/"
      },
      {
        "id": "C",
        "text": "Expires=Session"
      },
      {
        "id": "D",
        "text": "CORS: Allow-All"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "`HttpOnly` blocks JavaScript `document.cookie` access, mitigating token theft via XSS; `Secure` enforces HTTPS; `SameSite=Strict` mitigates CSRF."
  },
  {
    "id": "swe_q_30",
    "number": 30,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "CSS Box Model & Rendering",
    "text": "When an element has `box-sizing: border-box`, setting `width: 300px; padding: 20px; border: 5px solid black;` results in what total rendered width on screen? (Enter integer in px)",
    "correctAnswer": "300",
    "marks": 4,
    "negativeMarks": 0,
    "type": "NAT",
    "explanation": "With `border-box`, padding and border are included within the specified width, so total width remains exactly 300px."
  },
  {
    "id": "swe_q_31",
    "number": 31,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "TypeScript Type System",
    "text": "In TypeScript, what is the key difference between the `unknown` type and the `any` type?",
    "options": [
      {
        "id": "A",
        "text": "`unknown` is type-safe: you cannot invoke methods or perform operations on it without narrowing/type-checking first."
      },
      {
        "id": "B",
        "text": "`any` enforces strict runtime checks while `unknown` does not."
      },
      {
        "id": "C",
        "text": "`unknown` cannot be assigned values of type string."
      },
      {
        "id": "D",
        "text": "There is no functional difference; they are aliases."
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "`unknown` is the type-safe counterpart of `any`. Any value can be assigned to `unknown`, but no properties can be accessed without explicit narrowing."
  },
  {
    "id": "swe_q_32",
    "number": 32,
    "subject": "JavaScript & Web Core",
    "section": "JavaScript & Web Core",
    "topic": "WebSockets vs SSE",
    "text": "When an application requires full-duplex, low-latency, bidirectional binary communication between client and server, which protocol is best suited?",
    "options": [
      {
        "id": "A",
        "text": "WebSockets (ws:// or wss://)"
      },
      {
        "id": "B",
        "text": "Server-Sent Events (SSE)"
      },
      {
        "id": "C",
        "text": "HTTP Long-Polling"
      },
      {
        "id": "D",
        "text": "HTTP/1.1 Keep-Alive"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "WebSockets provide bidirectional, low-overhead binary framing over a single TCP connection. SSE is strictly unidirectional (server-to-client)."
  },
  {
    "id": "swe_q_33",
    "number": 33,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "ACID & Isolation Levels",
    "text": "Which SQL transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but allows Phantom Reads in the SQL-92 standard?",
    "options": [
      {
        "id": "A",
        "text": "Repeatable Read"
      },
      {
        "id": "B",
        "text": "Read Committed"
      },
      {
        "id": "C",
        "text": "Read Uncommitted"
      },
      {
        "id": "D",
        "text": "Serializable"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Repeatable Read guarantees rows read will not change, preventing non-repeatable reads. However, range queries may still observe newly inserted phantom rows unless using Serializable."
  },
  {
    "id": "swe_q_34",
    "number": 34,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "B-Tree vs LSM-Tree",
    "text": "LSM-Trees (Log-Structured Merge-Trees) used in Cassandra and RocksDB are heavily optimized for:",
    "options": [
      {
        "id": "A",
        "text": "Extremely high write throughput via sequential disk writes (MemTable + SSTables)"
      },
      {
        "id": "B",
        "text": "Point reads without Bloom filters"
      },
      {
        "id": "C",
        "text": "Eliminating background compaction"
      },
      {
        "id": "D",
        "text": "In-place random page updates"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "LSM-Trees buffer writes in an in-memory MemTable and flush sequentially to immutable SSTables on disk, converting random writes into sequential writes."
  },
  {
    "id": "swe_q_35",
    "number": 35,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Database Indexing",
    "text": "Given a composite B-Tree index on `(country, state, city)`, which of the following query WHERE clauses can utilize the index efficiently? (Select all that apply)",
    "options": [
      {
        "id": "A",
        "text": "WHERE country = 'India' AND state = 'KA' AND city = 'Bengaluru'"
      },
      {
        "id": "B",
        "text": "WHERE country = 'India' AND state = 'KA'"
      },
      {
        "id": "C",
        "text": "WHERE country = 'India'"
      },
      {
        "id": "D",
        "text": "WHERE city = 'Bengaluru'"
      }
    ],
    "correctAnswer": [
      "A",
      "B",
      "C"
    ],
    "marks": 4,
    "negativeMarks": 0,
    "type": "MSQ",
    "explanation": "Composite indexes follow the Leftmost Prefix Rule. Queries specifying leading columns (A, B, C) use the index. Query D misses the leading column `country`."
  },
  {
    "id": "swe_q_36",
    "number": 36,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Distributed Transactions",
    "text": "In the Two-Phase Commit (2PC) protocol, what occurs if the Coordinator crashes permanently after sending 'Prepare' and receiving 'Vote Commit' from all cohorts?",
    "options": [
      {
        "id": "A",
        "text": "Cohorts can be blocked indefinitely in an uncertain state holding locks"
      },
      {
        "id": "B",
        "text": "Cohorts automatically rollback within 1 millisecond"
      },
      {
        "id": "C",
        "text": "Data is immediately committed by a majority quorum"
      },
      {
        "id": "D",
        "text": "The network partition resolves automatically"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "2PC is a blocking protocol. If the coordinator crashes before broadcasting Phase 2 decision, cohorts holding locks cannot safely commit or abort alone."
  },
  {
    "id": "swe_q_37",
    "number": 37,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Redis Data Structures",
    "text": "Which Redis data structure is optimal for maintaining a live real-time leaderboard sorted by user scores?",
    "options": [
      {
        "id": "A",
        "text": "Sorted Set (ZSET)"
      },
      {
        "id": "B",
        "text": "List"
      },
      {
        "id": "C",
        "text": "Hash"
      },
      {
        "id": "D",
        "text": "HyperLogLog"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Redis Sorted Sets (ZSET) map members to floating-point scores using a dual SkipList and HashTable, supporting O(log N) updates and range score queries."
  },
  {
    "id": "swe_q_38",
    "number": 38,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Replication Lag & Read Replicas",
    "text": "When a user posts a photo and immediately refreshes their feed but fails to see it due to asynchronous replication lag, which consistency model was violated?",
    "options": [
      {
        "id": "A",
        "text": "Read-Your-Writes (Monotonic Read) consistency"
      },
      {
        "id": "B",
        "text": "Eventual consistency"
      },
      {
        "id": "C",
        "text": "Causal consistency"
      },
      {
        "id": "D",
        "text": "Snapshot isolation"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "Read-Your-Writes ensures that once a user updates data, their own subsequent read requests observe that update (e.g. routing reads to master for recent writes)."
  },
  {
    "id": "swe_q_39",
    "number": 39,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Vector Databases & AI",
    "text": "Approximate Nearest Neighbor (ANN) search algorithms like HNSW (Hierarchical Navigable Small World) in vector databases operate in what average query time complexity?",
    "options": [
      {
        "id": "A",
        "text": "O(log N)"
      },
      {
        "id": "B",
        "text": "O(N)"
      },
      {
        "id": "C",
        "text": "O(N^2)"
      },
      {
        "id": "D",
        "text": "O(1)"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "HNSW builds multi-layer graphs where high layers skip long distances and low layers refine proximity, giving logarithmic O(log N) search scaling."
  },
  {
    "id": "swe_q_40",
    "number": 40,
    "subject": "Databases & Distributed Systems",
    "section": "Databases & Distributed Systems",
    "topic": "Bloom Filters",
    "text": "A Bloom Filter is a space-efficient probabilistic data structure that can yield which type of error?",
    "options": [
      {
        "id": "A",
        "text": "False Positives (reports item is present when it is not)"
      },
      {
        "id": "B",
        "text": "False Negatives (reports item is absent when it is present)"
      },
      {
        "id": "C",
        "text": "Both False Positives and False Negatives"
      },
      {
        "id": "D",
        "text": "Neither; it is 100% deterministic"
      }
    ],
    "correctAnswer": "A",
    "marks": 4,
    "negativeMarks": -1,
    "type": "MCQ",
    "explanation": "A Bloom filter guarantees zero false negatives (if it says absent, it is definitely absent), but hash collisions can cause false positives."
  }
] };