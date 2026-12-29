# 60-Day SDE-2 Preparation Plan

A day-wise execution plan covering a practical full-stack project, Java + JavaScript fundamentals, system design, and DSA.

## Daily budget

| Track                 |        Time |
| --------------------- | ----------: |
| Project (A)           |      90 min |
| DSA (D)               |      75 min |
| System design (C)     |      45 min |
| Java + JavaScript (B) |      30 min |
| **Total**             | **4 hours** |

**Important DSA rule:** The listed problems are a practice pool, not a requirement to rush through every problem. In 75 minutes, aim for 1–2 meaningful solves plus review. If a problem takes too long, record the exact gap and move on. Revisit failed, hinted, or slow problems using the revision schedule rather than repeatedly restarting the entire sheet.

## How to submit daily work

Suggested commit format:

```text
day-01: build personal task manager and solve array/hash-map problems
day-02: add authentication flow and revise two pointers
```

For each day, create a short note in the relevant folder. For DSA, record intuition, approach, complexity, edge cases, and whether you solved independently.

## DSA progression and graph-specific boundary

The sequence is deliberate: arrays/hash maps → two pointers → sliding window → binary search → linked lists → stacks/queues → trees → tries/grids → graph fundamentals → topological sorting → shortest paths → MST/DSU/advanced graph concepts → DP → mixed revision.

### Graphs: what to solve deeply

Solve representative problems and become implementation-ready for:

1. BFS and DFS traversals.
2. Connected components and grid traversal.
3. Undirected and directed cycle detection.
4. Bipartite graph detection.
5. Topological sort using Kahn's algorithm and DFS.
6. Dijkstra using a min-heap (roughly 3–4 representative problems).

### Graphs: what to understand after Dijkstra

For the remaining algorithms, learn the intuition, when to use them, Java implementation, complexity, and one dry run. Do not grind 5–10 variations per algorithm.

- Bellman-Ford: negative edges and negative-cycle detection.
- Floyd-Warshall: all-pairs shortest paths.
- Modified Dijkstra: Minimum Effort Path and similar state/edge-cost variations.
- Cheapest Flights Within K Stops and Count Ways to Arrive at Destination: recognize the changed constraints/state.
- DSU: path compression and union by size/rank.
- Prim's and Kruskal's: minimum spanning trees and when each is useful.
- SCC (Kosaraju) and Bridges: understand the core low-link/reachability idea and implementation.

**Graph completion standard:** BFS, DFS, cycle detection, bipartite detection, topological sort, and Dijkstra should be implementable without notes. Bellman-Ford, Floyd-Warshall, modified shortest paths, DSU/MST, SCC, and Bridges should be explainable and recognizable without excessive problem grinding.

---

## Day 01

**A — Project (90 min):** Personal task manager — React UI, Express CRUD API, PostgreSQL tasks and validation

**B — Java + JavaScript (30 min):** Java: classes, objects, constructors | JS: scope, let/const/var, primitive vs reference types

**C — System design (45 min):** URL shortener

**D — DSA (75 min):**

- Two Sum; Contains Duplicate; Valid Anagram

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 02

**A — Project (90 min):** Authentication — signup/login, password hashing, JWT access flow

**B — Java + JavaScript (30 min):** Java: encapsulation, access modifiers | JS: functions, closures

**C — System design (45 min):** Authentication and session management

**D — DSA (75 min):**

- Group Anagrams; Product of Array Except Self; Top K Frequent Elements

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 03

**A — Project (90 min):** Role-based dashboard — roles, permissions, protected routes and API middleware

**B — Java + JavaScript (30 min):** Java: inheritance, polymorphism | JS: this, call, apply, bind

**C — System design (45 min):** RBAC for a SaaS product

**D — DSA (75 min):**

- Valid Palindrome; Two Sum II; 3Sum

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 04

**A — Project (90 min):** File upload — React upload UI, Express multipart handling, Cloudinary

**B — Java + JavaScript (30 min):** Java: abstraction, interfaces | JS: promises, async/await

**C — System design (45 min):** Image/file upload service

**D — DSA (75 min):**

- Search Insert Position; Binary Search; Find First and Last Position

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 05

**A — Project (90 min):** Product catalogue — PostgreSQL schema, filtering, sorting, pagination

**B — Java + JavaScript (30 min):** Java: abstract class vs interface | JS: arrays and higher-order methods

**C — System design (45 min):** E-commerce catalogue

**D — DSA (75 min):**

- Container With Most Water; Trapping Rain Water; Remove Duplicates from Sorted Array

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 06

**A — Project (90 min):** Search/filter API — indexes, query parameters, debounced React search

**B — Java + JavaScript (30 min):** Java: collections overview | JS: Map, Set, object semantics

**C — System design (45 min):** Search autocomplete

**D — DSA (75 min):**

- Longest Substring Without Repeating Characters; Longest Repeating Character Replacement; Permutation in String

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 07

**A — Project (90 min):** Mini Kanban — drag/drop columns, task status and optimistic UI

**B — Java + JavaScript (30 min):** Java: List, Set, Map internals | JS: event loop and microtasks

**C — System design (45 min):** Task management board

**D — DSA (75 min):**

- Minimum Window Substring; Find All Anagrams in a String; Max Consecutive Ones III

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 08

**A — Project (90 min):** Comments and activity feed — relational modelling and cursor pagination

**B — Java + JavaScript (30 min):** Java: equals/hashCode, immutability | JS: prototypes and prototype chain

**C — System design (45 min):** Activity feed

**D — DSA (75 min):**

- Reverse Linked List; Merge Two Sorted Lists; Linked List Cycle

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 09

**A — Project (90 min):** Notification preferences — user settings and in-app notification list

**B — Java + JavaScript (30 min):** Java: exceptions and custom exceptions | JS: error handling and custom errors

**C — System design (45 min):** In-app notification system

**D — DSA (75 min):**

- Remove Nth Node From End; Reorder List; Add Two Numbers

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 10

**A — Project (90 min):** Admin analytics — aggregate SQL queries and dashboard charts

**B — Java + JavaScript (30 min):** Java: generics | JS: modules and destructuring

**C — System design (45 min):** Analytics dashboard

**D — DSA (75 min):**

- Valid Parentheses; Min Stack; Evaluate Reverse Polish Notation

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 11

**A — Project (90 min):** Shopping cart — cart items, quantity updates and price calculation

**B — Java + JavaScript (30 min):** Java: Comparator and Comparable | JS: map, filter, reduce

**C — System design (45 min):** Shopping cart

**D — DSA (75 min):**

- Daily Temperatures; Largest Rectangle in Histogram; Online Stock Span

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 12

**A — Project (90 min):** Checkout flow — address, order summary and server-side price validation

**B — Java + JavaScript (30 min):** Java: streams basics | JS: shallow vs deep copy

**C — System design (45 min):** Checkout and order placement

**D — DSA (75 min):**

- Merge Intervals; Insert Interval; Non-overlapping Intervals

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 13

**A — Project (90 min):** Inventory service — stock table, atomic decrement and low-stock warning

**B — Java + JavaScript (30 min):** Java: Optional, functional interfaces | JS: event delegation and DOM events

**C — System design (45 min):** Inventory management

**D — DSA (75 min):**

- Meeting Rooms; Meeting Rooms II; Koko Eating Bananas

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 14

**A — Project (90 min):** Order history — transactions, joins and pagination

**B — Java + JavaScript (30 min):** Java: JDBC and prepared statements | JS: fetch, AbortController

**C — System design (45 min):** Order history and read models

**D — DSA (75 min):**

- Search in Rotated Sorted Array; Find Minimum in Rotated Sorted Array; Capacity To Ship Packages Within D Days

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 15

**A — Project (90 min):** Review/hardening — validation, tests, logging and consistent API errors

**B — Java + JavaScript (30 min):** Java: JUnit concepts | JS: Jest/Vitest testing concepts

**C — System design (45 min):** Rate limiter

**D — DSA (75 min):**

- Time Based Key-Value Store; Find Median from Data Stream; Kth Largest Element in an Array

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 16

**A — Project (90 min):** REST API versioning — versioned routes, DTO mapping and consistent errors

**B — Java + JavaScript (30 min):** Java: JVM, JRE, JDK | JS: browser runtime vs Node runtime

**C — System design (45 min):** API gateway

**D — DSA (75 min):**

- Binary tree: Inorder Traversal; Maximum Depth; Same Tree

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 17

**A — Project (90 min):** Background job runner — job table, worker process and retry status

**B — Java + JavaScript (30 min):** Java: threads and Runnable | JS: worker threads and event loop

**C — System design (45 min):** Background job processing

**D — DSA (75 min):**

- Diameter of Binary Tree; Balanced Binary Tree; Invert Binary Tree

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 18

**A — Project (90 min):** Email simulation — templates, queue abstraction and delivery status

**B — Java + JavaScript (30 min):** Java: synchronization and locks | JS: Promise.all, allSettled, race, any

**C — System design (45 min):** Email delivery service

**D — DSA (75 min):**

- Binary Tree Level Order Traversal; Right Side View; Lowest Common Ancestor of a BST

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 19

**A — Project (90 min):** Webhook receiver — signature verification, event log and idempotency key

**B — Java + JavaScript (30 min):** Java: volatile and atomic types | JS: idempotency and retry patterns

**C — System design (45 min):** Webhook delivery platform

**D — DSA (75 min):**

- Validate Binary Search Tree; Kth Smallest Element in a BST; Construct Binary Tree from Preorder and Inorder

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 20

**A — Project (90 min):** Audit log — immutable events and searchable history

**B — Java + JavaScript (30 min):** Java: ExecutorService and thread pools | JS: streams and backpressure

**C — System design (45 min):** Audit logging system

**D — DSA (75 min):**

- Binary Tree Maximum Path Sum; Serialize and Deserialize Binary Tree; Subtree of Another Tree

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 21

**A — Project (90 min):** Real-time chat foundation — Socket.IO connection and one-to-one messages

**B — Java + JavaScript (30 min):** Java: CompletableFuture | JS: WebSocket lifecycle

**C — System design (45 min):** Real-time chat system

**D — DSA (75 min):**

- Maximum Width of Binary Tree; All Nodes Distance K in Binary Tree; Binary Tree Zigzag Level Order Traversal

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 22

**A — Project (90 min):** Group chat — rooms, membership and MongoDB message persistence

**B — Java + JavaScript (30 min):** Java: concurrent collections | JS: Node clustering and process model

**C — System design (45 min):** Group messaging

**D — DSA (75 min):**

- Implement Trie; Design Add and Search Words; Word Search

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 23

**A — Project (90 min):** Message delivery state — sent/delivered/read cursors and unread counts

**B — Java + JavaScript (30 min):** Java: deadlocks, thread safety | JS: race conditions and cancellation

**C — System design (45 min):** Message delivery and read receipts

**D — DSA (75 min):**

- Number of Islands; Max Area of Island; Clone Graph

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 24

**A — Project (90 min):** Chat attachments — Cloudinary upload, metadata and access checks

**B — Java + JavaScript (30 min):** Java: serialization basics | JS: buffers and streams

**C — System design (45 min):** Media storage and CDN delivery

**D — DSA (75 min):**

- Course Schedule; Course Schedule II; Find if Path Exists in Graph

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 25

**A — Project (90 min):** Chat search — text indexes, filters and pagination

**B — Java + JavaScript (30 min):** Java: SQL joins and indexes | JS: debouncing and throttling

**C — System design (45 min):** Message search

**D — DSA (75 min):**

- Rotting Oranges; Pacific Atlantic Water Flow; Is Graph Bipartite?

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 26

**A — Project (90 min):** Multi-tenant organizations — organization-scoped data and membership middleware

**B — Java + JavaScript (30 min):** Java: SOLID principles | JS: composition and module boundaries

**C — System design (45 min):** Multi-tenant SaaS architecture

**D — DSA (75 min):**

- Graph fundamentals: BFS; DFS; Number of Provinces

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 27

**A — Project (90 min):** Team/project permissions — resource-level authorization

**B — Java + JavaScript (30 min):** Java: Strategy and Factory | JS: dependency injection patterns

**C — System design (45 min):** Authorization for multi-tenant apps

**D — DSA (75 min):**

- Undirected cycle detection; Directed cycle detection; Redundant Connection (DSU introduction only)

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 28

**A — Project (90 min):** Redis caching — cache-aside for frequently read data

**B — Java + JavaScript (30 min):** Java: cache implementation and eviction | JS: caching and memoization

**C — System design (45 min):** Distributed cache

**D — DSA (75 min):**

- Bipartite graph BFS/DFS revision; Topological Sort using Kahn's algorithm; Topological Sort using DFS

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 29

**A — Project (90 min):** Distributed rate limiter — fixed window and token bucket simulation

**B — Java + JavaScript (30 min):** Java: atomicity and CAS | JS: distributed coordination concepts

**C — System design (45 min):** Distributed rate limiter

**D — DSA (75 min):**

- Course Schedule; Course Schedule II; Alien Dictionary (recognize ordering constraints; optional)

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 30

**A — Project (90 min):** Performance pass — query plans, indexes, React rendering and profiling

**B — Java + JavaScript (30 min):** Java: garbage collection | JS: memory leaks and profiling

**C — System design (45 min):** Highly available API service

**D — DSA (75 min):**

- Dijkstra with priority queue; Network Delay Time; Path With Minimum Effort (modified Dijkstra)

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 31

**A — Project (90 min):** Payment intent service — create intent, validate amount and persist state

**B — Java + JavaScript (30 min):** Java: BigDecimal and money representation | JS: floating-point precision

**C — System design (45 min):** Payment gateway

**D — DSA (75 min):**

- Dijkstra revision: shortest path in weighted graph; Cheapest Flights Within K Stops (bounded relaxations); Count Ways to Arrive at Destination

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 32

**A — Project (90 min):** Wallet ledger — immutable debit/credit entries and balance derivation

**B — Java + JavaScript (30 min):** Java: transaction boundaries | JS: transaction workflow and state machines

**C — System design (45 min):** Wallet and double-entry ledger

**D — DSA (75 min):**

- Bellman-Ford: understand negative edges/cycles, implement once; no problem grind

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 33

**A — Project (90 min):** Idempotent payment API — request keys and duplicate submission protection

**B — Java + JavaScript (30 min):** Java: isolation levels | JS: retries and idempotency keys

**C — System design (45 min):** Idempotent payment system

**D — DSA (75 min):**

- Floyd-Warshall: all-pairs shortest paths, implementation and complexity; one matrix walkthrough

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 34

**A — Project (90 min):** Payment reconciliation — compare internal transactions with provider records

**B — Java + JavaScript (30 min):** Java: JDBC transactions | JS: batch processing

**C — System design (45 min):** Payment reconciliation

**D — DSA (75 min):**

- Prim's MST: understand and implement; one small graph walkthrough

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 35

**A — Project (90 min):** Refund workflow — partial refunds, state transitions and audit history

**B — Java + JavaScript (30 min):** Java: enums and State pattern | JS: finite state machines

**C — System design (45 min):** Refunds and payment failure recovery

**D — DSA (75 min):**

- Kruskal's MST + DSU: understand, implement and compare with Prim's

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 36

**A — Project (90 min):** Market watchlist — symbols, quotes and live price updates

**B — Java + JavaScript (30 min):** Java: producer-consumer | JS: WebSocket and event-driven design

**C — System design (45 min):** Real-time stock market data platform

**D — DSA (75 min):**

- DSU: path compression, union by size/rank; Number of Provinces or Redundant Connection walkthrough

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 37

**A — Project (90 min):** Order book simulator — bids, asks and price-time priority

**B — Java + JavaScript (30 min):** Java: PriorityQueue and heaps | JS: heap implementation

**C — System design (45 min):** Stock exchange order book

**D — DSA (75 min):**

- SCC: Kosaraju intuition and implementation; one directed-graph walkthrough

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 38

**A — Project (90 min):** Trade execution simulator — order matching and trade records

**B — Java + JavaScript (30 min):** Java: concurrency control | JS: event loop under load

**C — System design (45 min):** Order matching engine

**D — DSA (75 min):**

- Bridges/articulation points: low-link intuition and implementation; one small graph walkthrough

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 39

**A — Project (90 min):** Fraud rules — configurable thresholds and rule evaluation

**B — Java + JavaScript (30 min):** Java: Strategy and Chain of Responsibility | JS: rule engine patterns

**C — System design (45 min):** Fraud detection system

**D — DSA (75 min):**

- Graph consolidation: BFS/DFS, cycle detection, bipartite, topo sort; explain when each applies

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 40

**A — Project (90 min):** Fraud review queue — risk score, manual review and case history

**B — Java + JavaScript (30 min):** Java: PriorityQueue and comparators | JS: queue processing

**C — System design (45 min):** Fraud review pipeline

**D — DSA (75 min):**

- Graph consolidation: Dijkstra, Bellman-Ford, Floyd-Warshall, modified Dijkstra; compare use cases

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 41

**A — Project (90 min):** Payment webhook processor — signature validation and event deduplication

**B — Java + JavaScript (30 min):** Java: exception strategy and retries | JS: exponential backoff

**C — System design (45 min):** Reliable provider webhooks

**D — DSA (75 min):**

- Graph consolidation: DSU, Prim, Kruskal, SCC, Bridges; implementation recall without new problem grinding

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 42

**A — Project (90 min):** Notification service — announcements and message notifications with preferences

**B — Java + JavaScript (30 min):** Java: ExecutorService review | JS: Socket.IO rooms and acknowledgements

**C — System design (45 min):** Notification platform

**D — DSA (75 min):**

- Dynamic programming: Climbing Stairs; House Robber; House Robber II

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 43

**A — Project (90 min):** Observability — structured logs, metrics, traces and correlation IDs

**B — Java + JavaScript (30 min):** Java: logging and profiling | JS: Node diagnostics

**C — System design (45 min):** Observability for distributed systems

**D — DSA (75 min):**

- Decode Ways; Coin Change; Longest Increasing Subsequence

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 44

**A — Project (90 min):** Security hardening — rate limits, validation, secure headers and secrets

**B — Java + JavaScript (30 min):** Java: secure coding and object validation | JS: XSS, CSRF and CORS

**C — System design (45 min):** Secure fintech APIs

**D — DSA (75 min):**

- Unique Paths; Minimum Path Sum; Word Break

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 45

**A — Project (90 min):** Deployment pipeline — Dockerize services and configure CI checks

**B — Java + JavaScript (30 min):** Java: build lifecycle and classpath | JS: npm scripts and environment config

**C — System design (45 min):** Deployment and rollback

**D — DSA (75 min):**

- Longest Common Subsequence; Edit Distance; Partition Equal Subset Sum

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 46

**A — Project (90 min):** Ticket booking app — seat inventory, booking holds and expiry

**B — Java + JavaScript (30 min):** Java: JDBC and connection pools | JS: browser storage and tab coordination

**C — System design (45 min):** BookMyShow/ticket booking

**D — DSA (75 min):**

- Target Sum; Coin Change II; Combination Sum IV

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 47

**A — Project (90 min):** URL analytics dashboard — click events, aggregation and charts

**B — Java + JavaScript (30 min):** Java: Spring Boot and dependency injection | JS: HTTP, CORS and security

**C — System design (45 min):** URL analytics

**D — DSA (75 min):**

- Best Time to Buy and Sell Stock; Stock II; Stock with Cooldown

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 48

**A — Project (90 min):** Webhook delivery service — outbound events, retries and delivery attempts

**B — Java + JavaScript (30 min):** Java: REST controllers and idempotency | JS: HTTP semantics and retry policy

**C — System design (45 min):** Webhook delivery system

**D — DSA (75 min):**

- Stock III; Stock IV; Jump Game

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 49

**A — Project (90 min):** Mini Jira — tickets, sprints, workflow transitions and activity history

**B — Java + JavaScript (30 min):** Java: JPA vs JDBC | JS: React reconciliation

**C — System design (45 min):** Jira/issue tracking

**D — DSA (75 min):**

- Jump Game II; Gas Station; Candy

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 50

**A — Project (90 min):** Mini Slack — channels, DMs, threads, reactions and read cursors

**B — Java + JavaScript (30 min):** Java: concurrency and thread safety | JS: React hooks and stale closures

**C — System design (45 min):** Slack

**D — DSA (75 min):**

- Merge k Sorted Lists; Task Scheduler; Reorganize String

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 51

**A — Project (90 min):** Announcement management — audience targeting, scheduling and read status

**B — Java + JavaScript (30 min):** Java: JVM and garbage collection | JS: React performance

**C — System design (45 min):** Enterprise announcements

**D — DSA (75 min):**

- Kth Closest Points to Origin; Top K Frequent Words; Find K Pairs with Smallest Sums

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 52

**A — Project (90 min):** Distributed notification simulator — queue, workers, retries and DLQ

**B — Java + JavaScript (30 min):** Java: CompletableFuture | JS: Node clustering

**C — System design (45 min):** Distributed notifications

**D — DSA (75 min):**

- Subsets; Permutations; Combination Sum

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 53

**A — Project (90 min):** Fraud rule engine v2 — rule priority, explainability and versioned rules

**B — Java + JavaScript (30 min):** Java: Streams and functional programming | JS: Promise internals

**C — System design (45 min):** Fraud rule engine

**D — DSA (75 min):**

- Word Search; Palindrome Partitioning; Generate Parentheses

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 54

**A — Project (90 min):** Multi-tenant project management — isolation, quotas and tenant-aware caching

**B — Java + JavaScript (30 min):** Java: SOLID/design patterns review | JS: closures/prototypes review

**C — System design (45 min):** Multi-tenant isolation

**D — DSA (75 min):**

- DP interval/advanced recognition: Burst Balloons; Minimum Cost to Cut a Stick; Maximal Square

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 55

**A — Project (90 min):** Payment retry orchestration — retry schedule, provider failover and reconciliation

**B — Java + JavaScript (30 min):** Java: thread pools and deadlocks | JS: streams and backpressure

**C — System design (45 min):** Payment failure recovery

**D — DSA (75 min):**

- Heap revision: Find Median from Data Stream; Sliding Window Maximum; IPO

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 56

**A — Project (90 min):** Distributed rate limiter v2 — per-user, per-tenant and global limits

**B — Java + JavaScript (30 min):** Java: collections/concurrency review | JS: async/runtime review

**C — System design (45 min):** Global distributed rate limiter

**D — DSA (75 min):**

- Mixed graph recognition: Network Delay Time; Cheapest Flights; Swim in Rising Water (review, not grind)

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 57

**A — Project (90 min):** Real-time order monitoring — live order state, alerts and operator dashboard

**B — Java + JavaScript (30 min):** Java: mock interview — collections/concurrency/JVM | JS: async and React mock

**C — System design (45 min):** Real-time order monitoring

**D — DSA (75 min):**

- Timed set: one BFS/DFS or topo problem; one Dijkstra problem; review mistakes

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 58

**A — Project (90 min):** Fintech dashboard — balances, transactions, market data and responsive UI

**B — Java + JavaScript (30 min):** Java: coding-round revision | JS: coding-round revision

**C — System design (45 min):** Digital banking dashboard

**D — DSA (75 min):**

- Timed mixed set: one array/hash map; one tree; one DP; one heap; one graph

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 59

**A — Project (90 min):** Refactor/performance — profiling, indexes, caching and test coverage

**B — Java + JavaScript (30 min):** Java: weakest core topics | JS: weakest core topics

**C — System design (45 min):** Stock trading platform

**D — DSA (75 min):**

- Re-solve three failed/slow problems from error log; explain patterns aloud

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Day 60

**A — Project (90 min):** Capstone — end-to-end trading platform with ledger, orders, live updates and audit trail

**B — Java + JavaScript (30 min):** Java: full mock interview | JS: full mock interview

**C — System design (45 min):** End-to-end fintech trading platform

**D — DSA (75 min):**

- Timed mixed mock: arrays/hash map, tree, graph, DP, heap/design; review every mistake

**Daily deliverable:** commit the project milestone, add Java/JS notes, save the system-design write-up, and update the DSA error log.

## Weekly review checkpoints

- **Day 7:** Arrays, hashing, two pointers, sliding window, JavaScript runtime basics, SQL CRUD/index basics.
- **Day 14:** Binary search, linked lists, stacks/queues, trees, SQL joins, transactions, API design.
- **Day 21:** Tree patterns, tries, grids, async processing, queues, chat architecture.
- **Day 28:** BFS/DFS, cycle detection, bipartite graphs, topological sort, multi-tenancy, caching, authorization.
- **Day 35:** Dijkstra and shortest-path variants; money representation, ledger correctness, idempotency, concurrency.
- **Day 42:** Bellman-Ford, Floyd-Warshall, DSU/MST, SCC/Bridges overview; market data, fraud, notifications, retries.
- **Day 49:** DP foundations, deployment, reliability, ticket booking, advanced graph recognition.
- **Day 56:** Run a timed mock; revisit the highest-frequency mistakes and graph algorithms from memory.
- **Day 60:** Complete a full mock interview and present the capstone architecture end to end.

## System-design answer template

For every design question, write your answer in this order:

1. Functional requirements and out-of-scope requirements.
2. Non-functional requirements: scale, latency, availability, consistency, durability, security.
3. Back-of-the-envelope estimates.
4. API design and important request/response examples.
5. Data model, indexes, and partitioning strategy.
6. High-level components and request/data flow.
7. Bottlenecks and scaling strategy.
8. Failure scenarios, retries, idempotency, and recovery.
9. Monitoring, alerting, and operational concerns.
10. Trade-offs and what you would change at 10x scale.

## DSA revision system

Maintain `dsa/error-log.md` with columns such as:

| Problem | First attempt | Result      | Mistake                  | Revisit dates       |
| ------- | ------------- | ----------- | ------------------------ | ------------------- |
| Example | Day 1         | Needed hint | Missed complement lookup | Day 2, 4, 8, 15, 31 |

Revisit failed, hinted, or slow problems after **1, 3, 7, 14, and 30 days**. Do not blindly repeat every solved problem.

For every problem, classify the result:

- **Independent:** solved with the right approach and reasonable time.
- **Hinted:** needed a pattern/implementation hint.
- **Could not solve:** did not reach the approach.
- **Slow:** knew the approach but implementation or debugging took too long.

## Important engineering expectations

- Use PostgreSQL for relational business entities and transactions.
- Use MongoDB when the document model genuinely fits, such as chat message payloads; do not choose it merely to use another database.
- Treat money as decimal/fixed-precision values, never JavaScript floating-point arithmetic.
- Enforce authorization and tenant scope on the server, not only in the UI.
- Use idempotency for payment/order operations that may be retried.
- Make state transitions explicit and validate them.
- Add indexes based on query patterns and verify them with query plans.
- For real-time features, account for reconnects, duplicate delivery, ordering, unread cursors, and backpressure.
- Explain trade-offs clearly; an SDE-2 answer should cover failure modes, not just the happy path.
