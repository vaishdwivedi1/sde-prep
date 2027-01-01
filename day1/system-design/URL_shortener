
# **C — System Design (45 min): Design a URL Shortener**

For this section, don't start by drawing boxes and arrows.

First learn how to communicate your design like an SDE-2 engineer in an interview.

Your interviewer wants to understand:

- How you break down a problem.
- How you identify requirements.
- How you estimate scale.
- How you choose databases and technologies.
- How you handle failures.
- Why you choose one solution over another.

## **1. How your system-design answer should look**

Use this structure for every system-design problem.

## **SDE-2 System Design Answer Template**

1. **Problem understanding**

   Explain what you're building and what problem it solves.
2. **Functional requirements**

   What should users be able to do?
3. **Non-functional requirements**

   Scalability, availability, latency, consistency, reliability and security.
4. **Capacity estimation**

   Estimate users, requests per second, storage and traffic.
5. **API design**

   Define endpoints, request bodies and responses.
6. **Database design**

   Tables, columns, indexes and relationships.
7. **High-level architecture**

   Explain how frontend, backend, database, cache and other services communicate.
8. **Detailed component design**

   Explain the most important flows in depth.
9. **Scaling and bottlenecks**

   Identify what breaks when traffic increases and how to fix it.
10. **Trade-offs and failure handling**

    Explain why you selected your approach and what happens when components fail.

# **2. Sample SDE-2 answer: Design a URL Shortener**

Below is an example of how I expect your written answer and interview explanation to look.

You can use this as a reference for your Day 01 system-design notes.

## **1. Problem understanding**

We need to design a URL-shortening service similar to Bitly.

The service accepts a long URL and generates a unique, shorter URL.

For example:

ORIGINAL URL

[https://example.com/products/electronics/mobile/iphone-17-pro](https://example.com/products/electronics/mobile/iphone-17-pro?utm_source=chatgpt.com)

SHORT URL

# **short.ly/aB91x**

When someone opens the short URL, the service finds the original URL and redirects the user.

The main challenge is generating unique short codes, handling millions of redirects efficiently and maintaining high availability.

## **2. Functional requirements**

What should the system do?

1. Users can submit a long URL.
2. The system generates a unique short URL.
3. Users can access the original URL through the short URL.
4. Users can optionally provide a custom alias.
5. Users can set an expiration date.
6. Users can view basic click analytics.

For the first version, we will focus on URL creation and redirection.

## **3. Non-functional requirements**

1. **High availability:** Redirects should work even with high traffic.
2. **Low latency:** Redirect requests should be very fast.
3. **Scalability:** The system should support millions of URLs.
4. **Uniqueness:** Two URLs should not accidentally receive the same active short code.
5. **Durability:** Created URL mappings should not be lost.
6. **Security:** Prevent malicious URLs, abuse and redirecting users to dangerous destinations.

Redirect performance is more important than URL creation because redirects will generally happen much more frequently.

## **4. Capacity estimation**

Let's assume:

- 10 million new URLs per month.
- 100 million redirects per month.
- Each mapping requires approximately 500 bytes of storage, including metadata.

**Write requests per second:**

\\[ \frac{10,000,000}{30 \times 24 \times 3600} \approx 3.86 \\]

Approximately 4 URL creations per second on average.

**Read requests per second:**

\\[ \frac{100,000,000}{30 \times 24 \times 3600} \approx 38.6 \\]

Approximately 39 redirects per second on average.

**Storage per month:**

\\[ 10M \times 500B = 5GB \\]

Approximately 5 GB per month before indexes, replication and storage overhead.

This is an illustrative estimate. Real production traffic may have significant peaks.

## **5. API design**

We need two primary APIs.

**API 1: Create a short URL**

`POST /api/urls`

Request:

```json
{
  "longUrl": "https://example.com/products/iphone",
  "customAlias": "iphone",
  "expiresAt": "2027-12-31T00:00:00Z"
}
```

Response:

```json
{
  "shortUrl": "https://short.ly/iphone",
  "shortCode": "iphone"
}
```

**API 2: Redirect to original URL**

`GET /:shortCode`

Example:

`GET /aB91x`

Response:

```http
HTTP/1.1 302 Found
Location: https://example.com/products/iphone
```

We can use 302 redirects initially because they allow the service to retain more control over redirection and analytics.

## **6. Database design**

For the first version, PostgreSQL is sufficient.

Create a table called `urls`.

| Column       | Type        | Purpose           |
| ------------ | ----------- | ----------------- |
| id           | BIGSERIAL   | Primary key       |
| short_code   | VARCHAR(10) | Unique identifier |
| original_url | TEXT        | Original URL      |
| user_id      | BIGINT      | Owner             |
| created_at   | TIMESTAMP   | Creation time     |
| expires_at   | TIMESTAMP   | Expiration        |
| click_count  | BIGINT      | Basic analytics   |

Important database constraints:

- `short_code` should have a UNIQUE constraint.
- `id` should be the primary key.
- Index `short_code` for efficient lookup.
- Validate expiration before redirecting.

The unique constraint is important because two simultaneous requests should not create the same short code.

## **7. Short code generation**

There are different ways to generate a short code.

My preferred initial approach is generating a unique numeric ID and encoding it using Base62.

Base62 contains:

- 0–9
- a–z
- A–Z

Total characters = 62.

For example:

```plaintext
Database ID: 125
Base62: b1
```

The actual encoding depends on the chosen character mapping.

**Why Base62?**

Because it allows us to represent large numbers using fewer characters.

A Base62 code with seven characters can represent:

\\[ 62^7 \approx 3.5 \text{ trillion} \\]

possible combinations.

The generation flow:

1. Generate a unique database ID.
2. Convert the ID into Base62.
3. Store the short code with the original URL.
4. Return the short URL.

For custom aliases, check uniqueness and rely on the database constraint to prevent race conditions.

## **8. High-level architecture**

[SD #000 - Designing a URL Shortener - DEV Community](https://images.openai.com/static-rsc-4/TFW5SS095hH2vDrsfltTXlurHLt3jmPM5TpmAIY-fkJLFFQcLV9gOIUbd_BSKKz7fZZVAhuioORfqEGvigKlVhN3c0i9DsJxtfi6SJbOMJ5owXQcLZT22yAh4UJ-5h6h3xfO6ZnPJpFCatURvRa7d1nYSVkquuZm1gybuEZQ8qY?purpose=inline)

[dev.to](https://dev.to/sreya-satheesh/designing-a-url-shortener-34gf?utm_source=chatgpt.com)

The architecture contains:

1. Client: Sends URL creation and redirect requests.
2. Load balancer: Distributes requests across backend instances.
3. Application servers: Generate short codes and handle redirects.
4. Redis: Caches frequently accessed URL mappings.
5. PostgreSQL: Stores permanent URL mappings.
6. Analytics worker: Processes click events asynchronously.

### **URL creation flow**

1. Client sends the original URL.
2. Load balancer forwards the request to an application server.
3. Application validates the URL.
4. Application generates a unique short code.
5. Mapping is stored in PostgreSQL.
6. Application returns the short URL.

### **Redirect flow**

1. User opens the short URL.
2. Request reaches the application server.
3. Application checks Redis for the short code.
4. If found, it retrieves the original URL.
5. If not found, it queries PostgreSQL and populates Redis.
6. Application checks expiration and redirects the user.
7. Click analytics are processed asynchronously.

## **9. Scaling the system**

Now imagine traffic increases significantly.

**Problem 1: Database reads become expensive.**

Solution: Introduce Redis caching.

Frequently accessed short codes will be available in memory, reducing database reads.

**Problem 2: Application servers become overloaded.**

Solution:

- Add more application instances.
- Use load balancing.
- Keep application servers stateless.

**Problem 3: Analytics affects redirect latency.**

Solution:

Do not synchronously update heavy analytics records during redirection.

Publish click events to a queue and process them asynchronously.

**Problem 4: Database grows significantly.**

Solution:

- Add read replicas where appropriate.
- Partition or shard data when justified by scale.
- Archive expired or old records according to retention requirements.

## **10. Failure scenarios**

An SDE-2 engineer should think about failures too.

| Failure                     | Possible solution                                      |
| --------------------------- | ------------------------------------------------------ |
| Redis unavailable           | Fall back to PostgreSQL                                |
| Database unavailable        | Return controlled error; cached redirects may continue |
| Duplicate short code        | Database unique constraint and retry                   |
| Expired URL                 | Return 404 or 410                                      |
| Analytics queue unavailable | Retry or use a durable event mechanism                 |
| Application server crashes  | Load balancer routes to healthy instances              |

## **11. Trade-offs**

**Why PostgreSQL instead of MongoDB?**

The initial data model is structured and requires uniqueness guarantees and transactional operations. PostgreSQL is a good fit.

**Why Redis?**

Redirects are read-heavy, and caching reduces repeated database lookups.

**Why asynchronous analytics?**

Redirect latency should not depend on analytics processing.

**Why Base62 instead of random strings?**

Base62 encoding of unique IDs provides deterministic code generation without random collision handling. However, sequential IDs can be guessable, so a production system may use obfuscation or a different ID-generation strategy.

## **12. Future improvements**

1. Custom branded domains.
2. Rate limiting.
3. QR code generation.
4. Advanced click analytics.
5. Geographic analytics.
6. Bot detection.
7. Abuse and phishing detection.

**Final conclusion:**

I would initially build the service using Node.js, PostgreSQL and Redis, with stateless application servers behind a load balancer. I would prioritize fast redirects, unique short-code generation and reliable storage. As traffic increases, I would introduce asynchronous analytics processing and scale the database and cache independently.

# **3. Questions your interviewer can ask after your design**

Do not stop after writing the architecture. These follow-up questions test whether you actually understand your decisions.

## **Basic follow-ups**

1. Why do we need a URL shortener?
2. Why is redirect traffic generally higher than write traffic?
3. Why did you choose PostgreSQL?
4. Why do you need Redis?
5. What happens when a short URL doesn't exist?
6. What happens when a URL expires?
7. Why did you choose a 302 redirect?
8. What is Base62?
9. How do you guarantee uniqueness?
10. Why do we need an index on `short_code`?

## **Intermediate follow-ups**

11. What happens if two users generate the same custom alias simultaneously?
12. What happens if Redis contains an outdated URL mapping?
13. How do you invalidate Redis when a URL is deleted?
14. What if Redis goes down?
15. How do you prevent users from generating malicious URLs?
16. How would you implement rate limiting?
17. How would you handle millions of redirects per second?
18. What if one URL suddenly becomes viral?
19. How would you handle analytics without slowing down redirects?
20. What is the difference between horizontal and vertical scaling?

## **Advanced SDE-2 follow-ups**

21. How would you generate IDs across multiple application servers?
22. What is Snowflake ID generation?
23. How would you avoid predictable short codes?
24. What if a database write succeeds but the response to the client is lost?
25. How would you make URL creation idempotent?
26. How would you design database sharding?
27. How would you decide the Redis TTL?
28. What happens if a cache stampede occurs?
29. How would you handle hot keys?
30. How would you maintain availability during database failover?
31. Would you use 301 or 302 for permanent redirects?
32. How would you handle analytics event duplication?
33. How would you prevent a malicious user from exhausting the short-code namespace?
34. How would you migrate from PostgreSQL to a distributed storage system?
35. How would you design this system for multi-region deployment?