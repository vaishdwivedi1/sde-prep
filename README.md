# 60-Day SDE-2 Interview Preparation

A structured, hands-on preparation repository for **SDE-2 roles at product-based and fintech companies**.

The plan combines full-stack engineering, Java and JavaScript fundamentals, system design, and daily DSA practice. The goal is not just to finish topics; it is to build, explain, debug, and defend engineering decisions at an SDE-2 level.

## At a glance

- **Duration:** 60 days
- **Daily commitment:** 4 hours
- **Project stack:** React, Node.js/Express, PostgreSQL, MongoDB where document storage fits, and Cloudinary for media
- **Core languages:** Java and JavaScript
- **Daily practice:** one project milestone, Java + JavaScript concepts, one system-design problem, and five DSA problems

## Daily time split

| Track | Time | What to do |
|---|---:|---|
| A — Full-stack project | 90 min | Implement the day's feature; test it and commit working code |
| B — Java + JavaScript | 30 min | Study both concepts, write small examples, and explain trade-offs |
| C — System design | 45 min | Clarify requirements, estimate scale, design APIs/data, and discuss bottlenecks |
| D — DSA | 75 min | Solve five assigned problems; record approach, complexity, and mistakes |

## Repository structure

```text
sde2-60-day-preparation/
├── README.md                 # This overview and progress tracker
├── 60-DAY-PLAN.md            # Complete day-wise assignments
├── projects/
│   ├── day-01/
│   ├── day-02/
│   └── ...
├── java-javascript/
│   ├── java/
│   └── javascript/
├── system-design/
│   ├── day-01.md
│   ├── day-02.md
│   └── ...
└── dsa/
    ├── day-01.md
    ├── day-02.md
    └── ...
```

You can keep one evolving application in `projects/` or create a separate folder for each day's mini-project. Prefer small, independently demonstrable deliverables over unfinished large applications.

## Progress tracker

Mark a day complete only after you have:
1. committed the project milestone,
2. written short notes for Java and JavaScript,
3. written a system-design answer,
4. attempted all five DSA problems and recorded any unsolved ones.

| Day | Project | Java + JS | System design | 5 DSA | Commit / notes |
|---:|:---:|:---:|:---:|:---:|---|
| 01 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 02 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 03 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 04 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 05 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 06 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 07 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 08 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 09 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 10 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 11 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 12 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 13 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 14 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 15 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 16 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 17 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 18 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 19 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 20 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 21 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 22 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 23 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 24 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 25 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 26 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 27 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 28 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 29 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 30 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 31 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 32 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 33 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 34 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 35 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 36 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 37 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 38 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 39 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 40 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 41 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 42 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 43 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 44 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 45 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 46 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 47 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 48 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 49 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 50 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 51 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 52 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 53 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 54 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 55 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 56 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 57 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 58 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 59 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 60 | [ ] | [ ] | [ ] | [ ] | [ ] |

## How to work each day

### Project
- Start with a small requirement and acceptance criteria.
- Implement the smallest end-to-end slice.
- Add validation, error handling, and tests where appropriate.
- Write down one trade-off and one improvement you would make before production.

### Java + JavaScript
Do not just read. Write a runnable example for each concept. Be ready to explain how it works, when it is useful, and what can go wrong.

### System design
Use this sequence:
1. Clarify functional and non-functional requirements.
2. Estimate traffic, storage, and throughput.
3. Define APIs and data models.
4. Draw the high-level components and request flow.
5. Discuss scaling, consistency, failure handling, security, and observability.
6. Identify trade-offs and likely bottlenecks.

### DSA
For every problem, record:
- brute-force idea,
- optimized intuition,
- time and space complexity,
- edge cases,
- what caused a bug or delay,
- whether you solved it independently.

Revisit failed or hinted problems after 1, 3, 7, 14, and 30 days. Do not spend the entire revision block rereading solutions.

## Completion standard

By Day 60, aim to have:
- 60 visible project milestones or mini-projects,
- concise Java and JavaScript revision notes,
- 60 system-design write-ups,
- 300 DSA attempts with complexity analysis,
- several timed mock interviews,
- one polished fintech-oriented capstone that demonstrates transactions, idempotency, concurrency, auditability, and real-time updates.

See **[60-DAY-PLAN.md](./60-DAY-PLAN.md)** for the complete day-by-day schedule.
