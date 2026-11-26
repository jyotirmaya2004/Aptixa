import json

TOPICS = {
    'ds': '7a3d4682-47b5-43f3-89ad-4877cdf4c8a0',
    'algo': 'cf93bf3e-5aee-4876-81b1-13d16c6e1ce8',
    'dbms': '04f40867-fa7e-45c4-8e67-c0fb843bef42',
    'os': '01725f42-13c7-4058-8b26-281f73f0f80d',
    'net_lang': '6c74f586-0b3b-4491-82fa-d4ee82ed02d7',
}

questions = []

def add_q(topic, text, options, correct_idx, difficulty, exp, sol):
    assert len(options) == 4, f"Options length is {len(options)}"
    assert 0 <= correct_idx < 4, f"Invalid correct index {correct_idx}"
    assert difficulty in ['easy', 'medium', 'hard']
    marks = 1.0 if difficulty in ['easy', 'medium'] else 2.0
    neg_marks = 0.25 if difficulty in ['easy', 'medium'] else 0.5
    questions.append({
        'topic_id': TOPICS[topic],
        'question_text': text.strip(),
        'options': options,
        'correct_idx': correct_idx,
        'difficulty': difficulty,
        'marks': marks,
        'negative_marks': neg_marks,
        'explanation': exp.strip(),
        'solution': sol.strip()
    })

# ==================== TECH EASY (18 Questions) ====================
# Data Structures (4 Easy)
add_q('ds', 'Which data structure operates on a Last-In, First-Out (LIFO) order of element retrieval?',
      ['Queue', 'Stack', 'Linked List', 'Binary Tree'], 1, 'easy',
      "A Stack is the canonical LIFO data structure where elements pushed last are the first to be popped.",
      "Stack")

add_q('ds', 'What is the average time complexity for accessing an element in an array by its index?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, 'easy',
      "Array elements are stored in contiguous memory addresses; index-based access is achieved in constant time O(1).",
      "O(1)")

add_q('ds', 'Which data structure uses First-In, First-Out (FIFO) ordering?',
      ['Stack', 'Queue', 'Priority Queue', 'Max Heap'], 1, 'easy',
      "A Queue operates on the FIFO principle, where items inserted first are removed first.",
      "Queue")

add_q('ds', 'In a singly linked list, what reference does the final node hold in its next pointer?',
      ['Pointer to head', 'Pointer to previous node', 'NULL / null', 'Pointer to itself'], 2, 'easy',
      "In a linear singly linked list, the tail node's next pointer points to NULL, terminating traversal.",
      "NULL / null")

# Algorithms & Time Complexity (4 Easy)
add_q('algo', 'What is the worst-case time complexity of standard Binary Search on a sorted array of size $$n$$?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'easy',
      "Binary search halves the search space at each iteration: $$T(n) = T(n/2) + O(1) \\implies O(\\log n)$$.",
      "O(log n)")

add_q('algo', 'What is the best-case time complexity of Bubble Sort on an already sorted array with an early-exit flag?',
      ['O(1)', 'O(n)', 'O(n log n)', 'O(n^2)'], 1, 'easy',
      "With an early-exit swap detection flag, Bubble Sort verifies order in a single pass of $$O(n)$$ comparisons.",
      "O(n)")

add_q('algo', 'Which algorithmic paradigm does Merge Sort utilize?',
      ['Greedy approach', 'Divide and Conquer', 'Dynamic Programming', 'Backtracking'], 1, 'easy',
      "Merge Sort divides the array into halves, recursively sorts them, and merges the sorted sub-arrays.",
      "Divide and Conquer")

add_q('algo', 'What is the time complexity of pushing an element onto a stack implemented using a dynamic array (amortized)?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, 'easy',
      "Pushing to a dynamic array stack takes amortized constant time O(1).",
      "O(1)")

# DBMS (4 Easy)
add_q('dbms', 'What does the acronym "ACID" stand for in relational database management systems?',
      ['Atomicity, Consistency, Isolation, Durability', 'Accuracy, Concurrency, Integrity, Durability', 'Access, Control, Isolation, Distribution', 'Atomicity, Concurrency, Indexing, Design'], 0, 'easy',
      "ACID represents Atomicity, Consistency, Isolation, and Durability - the cornerstone transaction properties of RDBMS.",
      "Atomicity, Consistency, Isolation, Durability")

add_q('dbms', 'Which SQL clause is used to eliminate duplicate rows from a query result set?',
      ['UNIQUE', 'DISTINCT', 'FILTER', 'GROUP'], 1, 'easy',
      "The `SELECT DISTINCT` clause eliminates redundant duplicate rows from output.",
      "DISTINCT")

add_q('dbms', 'Which key uniquely identifies each record in a database table and cannot contain NULL values?',
      ['Foreign Key', 'Primary Key', 'Candidate Key', 'Super Key'], 1, 'easy',
      "A Primary Key enforces unique entity identification and rejects NULL values.",
      "Primary Key")

add_q('dbms', 'What SQL command is used to delete all rows from a table without logging individual row deletions?',
      ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'], 2, 'easy',
      "`TRUNCATE TABLE` deallocates table pages quickly without logging row-level deletions.",
      "TRUNCATE")

# Operating Systems (3 Easy)
add_q('os', 'What state does a process transition to immediately after it is created and admitted by the long-term scheduler?',
      ['Running', 'Ready', 'Waiting / Blocked', 'Terminated'], 1, 'easy',
      "A newly admitted process enters the Ready queue awaiting CPU allocation by the short-term scheduler.",
      "Ready")

add_q('os', 'Which part of the Operating System is loaded permanently into main memory and controls system resources?',
      ['Shell', 'Kernel', 'Compiler', 'Bootloader'], 1, 'easy',
      "The Kernel is the core program that resides in memory and manages CPU, memory, and devices.",
      "Kernel")

add_q('os', 'What condition occurs when two or more processes are unable to proceed because each is waiting for the other to release a resource?',
      ['Starvation', 'Deadlock', 'Thrashing', 'Paging'], 1, 'easy',
      "Deadlock is a permanent blocking situation where processes wait cyclically for resources held by each other.",
      "Deadlock")

# Networking & Languages (3 Easy)
add_q('net_lang', 'In the OSI model, at which layer does IP (Internet Protocol) routing take place?',
      ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Application Layer'], 1, 'easy',
      "IP packet routing and logical addressing operate at Layer 3 (Network Layer).",
      "Network Layer")

add_q('net_lang', 'What is the default port number used for standard unencrypted HTTP web traffic?',
      ['21', '22', '80', '443'], 2, 'easy',
      "Standard HTTP operates on port 80; HTTPS operates on port 443.",
      "80")

add_q('net_lang', 'In Object-Oriented Programming, what term describes bundling data and methods into a single protective unit?',
      ['Inheritance', 'Encapsulation', 'Polymorphism', 'Abstraction'], 1, 'easy',
      "Encapsulation binds data attributes and associated operations into an object, hiding internal representation.",
      "Encapsulation")

# ==================== TECH MEDIUM (16 Questions) ====================
# Data Structures (3 Med)
add_q('ds', 'What is the maximum number of nodes in a binary tree of height $$h$$ (where a tree with a single root has height 0)?',
      ['$$2^h$$', '$$2^{h+1} - 1$$', '$$2^h - 1$$', '$$2^{h-1}$$'], 1, 'medium',
      "A full binary tree of height $$h$$ contains $$\\sum_{i=0}^h 2^i = 2^{h+1} - 1$$ nodes.",
      "$$2^{h+1} - 1$$")

add_q('ds', 'In a min-heap with $$n$$ elements, what is the time complexity to extract the minimum element?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'medium',
      "Extracting the root takes O(1), but restoring the heap invariant (heapify-down) takes $$O(\\log n)$$ time.",
      "O(log n)")

add_q('ds', 'What is the worst-case time complexity of searching for an element in an unbalanced Binary Search Tree (BST)?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'medium',
      "If elements are inserted in sorted order, the BST degenerates into a linear linked list with $$O(n)$$ search time.",
      "O(n)")

# Algorithms & Time Complexity (4 Med)
add_q('algo', 'What is the worst-case time complexity of QuickSort when a naive pivot strategy is applied to a sorted array?',
      ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'], 2, 'medium',
      "A naive pivot (e.g. first or last element) on sorted input produces completely skewed partitions of size $$0$$ and $$n-1$$, yielding $$O(n^2)$$ time.",
      "O(n^2)")

add_q('algo', 'Using the Master Theorem, solve the recurrence relation $$T(n) = 2T(n/2) + O(n)$$.',
      ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 1, 'medium',
      "Here $$a=2, b=2, f(n)=O(n)$$. Since $$\\log_b a = \\log_2 2 = 1$$, $$f(n) = \\Theta(n^{\\log_b a}) = \\Theta(n)$$. By Case 2, $$T(n) = \\Theta(n \\log n)$$.",
      "O(n log n)")

add_q('algo', 'Dijkstra\'s shortest path algorithm implemented with a min-priority queue (binary heap) runs in what time complexity for a graph with $$V$$ vertices and $$E$$ edges?',
      ['O(V^2)', 'O((V + E) log V)', 'O(V E)', 'O(E log E)'], 1, 'medium',
      "Dijkstra with a binary heap performs $$V$$ extract-min operations and at most $$E$$ decrease-key operations, running in $$O((V + E) \\log V)$$.",
      "O((V + E) log V)")

add_q('algo', 'What is the minimum number of comparisons needed in the worst case to find the minimum and maximum of an array of $$n$$ elements simultaneously?',
      ['$$2n - 2$$', '$$\\lceil 3n/2 \\rceil - 2$$', '$$n \\log n$$', '$$n - 1$$'], 1, 'medium',
      "By pairing elements and comparing them in pairs, min and max can be found in $$\\lceil 3n/2 \\rceil - 2$$ comparisons.",
      "$$\\lceil 3n/2 \\rceil - 2$$")

# DBMS (3 Med)
add_q('dbms', 'A relation is in BCNF (Boyce-Codd Normal Form) if and only if for every non-trivial functional dependency $$X \\to Y$$:',
      ['Y is a prime attribute', 'X is a superkey', 'X is a candidate key and Y is atomic', 'Y is a subset of X'], 1, 'medium',
      "BCNF strictly requires that the determinant $$X$$ of every non-trivial functional dependency must be a superkey.",
      "X is a superkey")

add_q('dbms', 'What type of schedule avoids cascading aborts in concurrent transaction execution?',
      ['Strict schedule', 'Cascadeless schedule', 'Serial schedule', 'Recoverable schedule'], 1, 'medium',
      "A Cascadeless schedule guarantees that a transaction reads only values written by committed transactions, preventing cascade rollbacks.",
      "Cascadeless schedule")

add_q('dbms', 'Which tree data structure is most widely used for disk-based database index storage due to high fanout and shallow depth?',
      ['Binary Search Tree', 'AVL Tree', 'B+ Tree', 'Red-Black Tree'], 2, 'medium',
      "B+ Trees store all records at leaf nodes linked sequentially and feature massive branching factors that minimize disk I/O.",
      "B+ Tree")

# Operating Systems (3 Med)
add_q('os', 'Which CPU scheduling algorithm can lead to the "convoy effect" where short processes queue behind a long CPU-bound process?',
      ['Shortest Job First (SJF)', 'Round Robin (RR)', 'First-Come, First-Served (FCFS)', 'Multilevel Feedback Queue'], 2, 'medium',
      "In FCFS, when a long process hogs the CPU, all subsequent short I/O-bound processes wait idly, causing the convoy effect.",
      "First-Come, First-Served (FCFS)")

add_q('os', 'What is "Belady\'s Anomaly" in page replacement algorithms?',
      ['Page fault rate increases as the number of frames increases', 'Page fault rate decreases as frames increase', 'Processes deadlock due to page starvation', 'Memory allocation fails for large pages'], 0, 'medium',
      "Belady's Anomaly describes situations (such as in FIFO page replacement) where allocating more physical frames actually causes more page faults.",
      "Page fault rate increases as the number of frames increases")

add_q('os', 'Which system call in POSIX compliant operating systems is used by a parent process to create an exact duplicate child process?',
      ['exec()', 'fork()', 'wait()', 'clone()'], 1, 'medium',
      "`fork()` creates a new child process with a duplicated address space and descriptor table from the parent.",
      "fork()")

# Networking & Languages (3 Med)
add_q('net_lang', 'In the TCP three-way handshake, what flags are set in the second packet transmitted from server to client?',
      ['SYN', 'ACK', 'SYN-ACK', 'FIN-ACK'], 2, 'medium',
      "The client sends `SYN`, the server responds with `SYN-ACK`, and the client confirms with `ACK`.",
      "SYN-ACK")

add_q('net_lang', 'What is the purpose of the Subnet Mask in IPv4 networking?',
      ['To encrypt packet payloads', 'To distinguish the Network ID portion from the Host ID portion', 'To assign DNS hostnames', 'To identify MAC hardware addresses'], 1, 'medium',
      "The Subnet Mask performs bitwise AND masking with an IP address to determine the network prefix and host address.",
      "To distinguish the Network ID portion from the Host ID portion")

add_q('net_lang', 'In Java, what is the consequence of declaring a variable as `final`?',
      ['It cannot be accessed outside the package', 'Its value cannot be reassigned once initialized', 'It is stored in the native stack instead of the heap', 'It is automatically serialized'], 1, 'medium',
      "A `final` variable in Java is an immutable constant that cannot be rebound or reassigned after initialization.",
      "Its value cannot be reassigned once initialized")

# ==================== TECH HARD (21 Questions) ====================
# Data Structures (5 Hard)
add_q('ds', 'What is the worst-case rotation count required to rebalance an AVL tree following a single deletion?',
      ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'hard',
      "Unlike insertion (which requires at most 2 rotations, O(1)), deletion in an AVL tree can trigger rebalancing cascades up to the root, requiring $$O(\\log n)$$ rotations.",
      "O(log n)")

add_q('ds', 'In a Red-Black Tree with $$n$$ internal nodes, what is the maximum possible height (measured as edges from root to furthest leaf)?',
      ['$$\\log_2(n+1)$$', '$$2 \\log_2(n+1)$$', '$$3 \\log_2(n)$$', '$$n/2$$'], 1, 'hard',
      "By the Red-Black Tree height theorem, the longest path has at most twice the length of the shortest path, guaranteeing height $$h \\le 2 \\log_2(n+1)$$.",
      "$$2 \\log_2(n+1)$$")

add_q('ds', 'What is the amortized time complexity of the `find` operation with path compression and union by rank in a Disjoint Set Union (DSU)?',
      ['O(1)', '$$O(\\alpha(n))$$', 'O(log n)', 'O(n)'], 1, 'hard',
      "Using path compression and union by rank, operations run in $$O(\\alpha(n))$$ where $$\\alpha$$ is the inverse Ackermann function, practically $$< 5$$.",
      "$$O(\\alpha(n))$$")

add_q('ds', 'A Trie containing $$N$$ distinct strings of maximum length $$L$$ over an alphabet of size $$\\Sigma$$ requires what worst-case space complexity?',
      ['$$O(N \\times L \\times \\Sigma)$$', '$$O(N + L)$$', '$$O(N \\log \\Sigma)$$', '$$O(\\Sigma^L)$$'], 0, 'hard',
      "Each node can store an array of size $$\\Sigma$$, with up to $$N \\times L$$ total transition nodes, requiring $$O(N \\cdot L \\cdot \\Sigma)$$ space.",
      "$$O(N \\times L \\times \\Sigma)$$")

add_q('ds', 'What is the time complexity to find the Lowest Common Ancestor (LCA) of two nodes in a tree using Binary Lifting after an $$O(N \\log N)$$ preprocessing phase?',
      ['O(1)', 'O(log N)', 'O(sqrt(N))', 'O(N)'], 1, 'hard',
      "Binary Lifting precomputes $$2^k$$-th ancestors in $$O(N \\log N)$$, allowing LCA queries to be evaluated in $$O(\\log N)$$ time.",
      "O(log N)")

# Algorithms & Time Complexity (4 Hard)
add_q('algo', 'What is the tight asymptotic time complexity of the Floyd-Warshall all-pairs shortest path algorithm on a graph with $$V$$ vertices?',
      ['O(V^2)', 'O(V^2 log V)', 'O(V^3)', 'O(2^V)'], 2, 'hard',
      "Floyd-Warshall executes three nested loops from 1 to $$V$$, testing $$dist[i][j] = \\min(dist[i][j], dist[i][k] + dist[k][j])$$, running in $$\\Theta(V^3)$$.",
      "O(V^3)")

add_q('algo', 'What is the polynomial-time solvability of the 0/1 Knapsack Problem with capacity $$W$$ and $$n$$ items using Dynamic Programming?',
      ['Polynomial time in input size', 'Pseudo-polynomial time O(n W)', 'Strongly polynomial time O(n log W)', 'Exponential time O(2^n)'], 1, 'hard',
      "Dynamic programming runs in $$O(n W)$$. Since $$W$$ requires $$\\log_2 W$$ bits to represent, $$O(n W)$$ is exponential in the input size of $$W$$, making it pseudo-polynomial.",
      "Pseudo-polynomial time O(n W)")

add_q('algo', 'In the Knuth-Morris-Pratt (KMP) string matching algorithm, what does the prefix function $$\\pi[i]$$ represent for pattern $$P$$?',
      ['Number of occurrences of character P[i]', 'Length of longest proper prefix of P[0..i] that is also a suffix of P[0..i]', 'Index of next matching character', 'Hash value of prefix P[0..i]'], 1, 'hard',
      "$$\\pi[i]$$ stores the length of the longest proper prefix of $$P[0..i]$$ that is simultaneously a proper suffix of $$P[0..i]$$.",
      "Length of longest proper prefix of P[0..i] that is also a suffix of P[0..i]")

add_q('algo', 'Which complexity class contains decision problems verifiable in polynomial time by a deterministic Turing machine?',
      ['P', 'NP', 'NP-Complete', 'PSPACE'], 1, 'hard',
      "NP (Nondeterministic Polynomial) is the class of decision problems for which a proposed solution certificate can be verified in polynomial time.",
      "NP")

# DBMS (4 Hard)
add_q('dbms', 'Under the Two-Phase Locking (2PL) protocol, what guarantees conflict serializability and eliminates cascading rollbacks?',
      ['Basic 2PL', 'Conservative 2PL', 'Strict 2PL', 'Rigorous 2PL'], 2, 'hard',
      "Strict 2PL holds all exclusive (X) locks until transaction commit/abort, ensuring conflict serializability and preventing cascading aborts.",
      "Strict 2PL")

add_q('dbms', 'What anomaly does the SQL isolation level "REPEATABLE READ" prevent that "READ COMMITTED" permits, and which anomaly can it still allow under ANSI SQL standards?',
      ['Prevents Dirty Read; allows Non-Repeatable Read', 'Prevents Non-Repeatable Read; allows Phantom Read', 'Prevents Phantom Read; allows Dirty Read', 'Prevents all anomalies'], 1, 'hard',
      "`REPEATABLE READ` prevents non-repeatable (fuzzy) reads of existing rows, but under standard ANSI definitions can still permit Phantom Reads (new rows inserted by concurrent transactions).",
      "Prevents Non-Repeatable Read; allows Phantom Read")

add_q('dbms', 'In relational database recovery, what does the ARIES protocol\'s Analysis pass accomplish during restart?',
      ['Writes changes back to disk pages', 'Reconstructs the Dirty Page Table (DPT) and Transaction Table at the time of crash', 'Rolls back all uncommitted transactions', 'Truncates the write-ahead log'], 1, 'hard',
      "The Analysis phase scans log forward from the latest checkpoint to reconstruct the active Transaction Table and Dirty Page Table.",
      "Reconstructs the Dirty Page Table (DPT) and Transaction Table at the time of crash")

add_q('dbms', 'Given a relation $$R(A, B, C, D, E)$$ with functional dependencies $$A \\to B, BC \\to D, E \\to C, D \\to A$$. What is the candidate key of $$R$$?',
      ['A', 'AE', 'BC', 'ADE'], 1, 'hard',
      "Attribute $$E$$ never appears on the right side of any dependency, so every candidate key must contain $$E$$.\nClosing $$AE$$: $$AE^+ = \\{A, E, B, C, D\\} = R$$. Thus $$AE$$ is a minimal candidate key.",
      "AE")

# Operating Systems (4 Hard)
add_q('os', 'In the Banker\'s Algorithm for deadlock avoidance, what criteria must a state satisfy to be considered "safe"?',
      ['No processes are currently requesting resources', 'There exists at least one sequence of process executions that allows all processes to finish without deadlock', 'All allocated resources equal available resources', 'Total processes exceed total resource types'], 1, 'hard',
      "A state is safe if there exists a safe sequence $$\\langle P_1, P_2, \\dots, P_n \\rangle$$ such that each $$P_i$$'s maximum demand can be satisfied by currently available plus held resources.",
      "There exists at least one sequence of process executions that allows all processes to finish without deadlock")

add_q('os', 'What condition occurs when a system spends more time servicing page faults than executing user process instructions?',
      ['Starvation', 'Thrashing', 'Segmentation fault', 'Livelock'], 1, 'hard',
      "Thrashing occurs when the sum of working set sizes across active processes exceeds physical memory, causing constant page swapping.",
      "Thrashing")

add_q('os', 'Which hardware instruction enables race-condition-free implementation of spinlocks and mutual exclusion primitives in multi-core CPUs?',
      ['Branch on Zero', 'Test-and-Set / Compare-and-Swap (CAS)', 'Load Immediate', 'Shift Logical Left'], 1, 'hard',
      "Atomic hardware instructions like Compare-And-Swap (CAS) execute read-modify-write cycles indivisibly across cache coherence lines.",
      "Test-and-Set / Compare-and-Swap (CAS)")

add_q('os', 'In multi-level page tables, what is the role of the Inverted Page Table?',
      ['Maintains one entry per page for each process', 'Maintains one entry per physical frame in memory regardless of process count', 'Maps virtual addresses directly to disk blocks', 'Caches TLB misses in L2 hardware cache'], 1, 'hard',
      "An Inverted Page Table has one entry per physical page frame, indexed by frame number, drastically reducing page table memory footprint.",
      "Maintains one entry per physical frame in memory regardless of process count")

# Networking & Languages (4 Hard)
add_q('net_lang', 'In the TCP protocol, what mechanism handles flow control between sender and receiver?',
      ['Congestion Window (cwnd)', 'Receive Window (rwnd) advertised in TCP header', 'Slow Start Threshold (ssthresh)', 'Three-way Handshake'], 1, 'hard',
      "Flow control prevents receiver buffer overrun and is enforced by the receiver advertising its available buffer space via the `rwnd` header field.",
      "Receive Window (rwnd) advertised in TCP header")

add_q('net_lang', 'Which routing algorithm avoids routing loops by using the Bellman-Ford algorithm with split horizon and poison reverse?',
      ['Link-State (OSPF)', 'Distance-Vector (RIP)', 'Path-Vector (BGP)', 'Hierarchical Routing'], 1, 'hard',
      "Distance-Vector protocols (such as RIP) execute distributed Bellman-Ford and employ split horizon / poison reverse to prevent count-to-infinity loops.",
      "Distance-Vector (RIP)")

add_q('net_lang', 'What is the primary function of the ARP (Address Resolution Protocol) in local area networks?',
      ['Resolves domain names to IP addresses', 'Maps an IPv4 logical address to a physical MAC address on the local link', 'Translates private IP to public IP via NAT', 'Configures default gateway DHCP leases'], 1, 'hard',
      "ARP broadcasts on the local data link layer to map a 32-bit IPv4 address to its 48-bit physical MAC address.",
      "Maps an IPv4 logical address to a physical MAC address on the local link")

add_q('net_lang', 'In C++, what is the consequence of declaring a base class destructor as non-virtual when deleting an object through a base pointer?',
      ['Compiler syntax error', 'Undefined behavior and memory leak (derived destructor not invoked)', 'Automatic virtual conversion by linker', 'Base destructor is skipped'], 1, 'hard',
      "Deleting a derived instance through a base pointer without a `virtual` destructor invokes only the base destructor, leaking derived resources and causing undefined behavior.",
      "Undefined behavior and memory leak (derived destructor not invoked)")

print(f"Tech questions loaded: {len(questions)}")
diff_counts = {'easy': 0, 'medium': 0, 'hard': 0}
for q in questions:
    diff_counts[q['difficulty']] += 1
print(f"Tech difficulty counts: {diff_counts}")
