package com.interviewpilot.api;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class PreparationController {
    @GetMapping("/roadmap")
    public Map<String, Object> roadmap() {
        return Map.of(
            "title", "Java Backend Developer - Starter Roadmap",
            "durationDays", 60,
            "tasks", List.of(
                task(1, "Core Java and OOP", "Java", "Review collections, OOP, strings and exceptions.", 7),
                task(2, "Java 8 and Concurrency", "Java", "Streams, lambdas, executors and synchronization.", 7),
                task(3, "Spring Boot and REST APIs", "Spring", "Dependency injection, MVC, validation and REST.", 7),
                task(4, "Microservices and Security", "Backend", "JWT, OAuth2, resilience and service communication.", 7),
                task(5, "SQL and Computer Networks", "Fundamentals", "Joins, indexes, transactions, HTTP and TCP.", 7),
                task(6, "DSA Practice", "DSA", "Arrays, strings, hashing, trees, graphs and DP.", 8),
                task(7, "Low-Level and High-Level Design", "System Design", "SOLID, design patterns, scalability and caching.", 6),
                task(8, "Projects and Company Preparation", "Interview", "Resume deep dive, mock interviews and HR.", 11)
            )
        );
    }

    @GetMapping("/topics")
    public List<Map<String, Object>> topics() {
        return List.of(
            topic("DSA", "Data Structures and Algorithms", "Arrays, strings, hashing, trees, graphs, dynamic programming", "HIGH"),
            topic("JAVA", "Core Java", "OOP, collections, JVM, streams, concurrency", "HIGH"),
            topic("SPRING", "Spring Boot", "IoC, DI, REST, JPA, security, microservices", "HIGH"),
            topic("DATABASE", "SQL and Databases", "Joins, indexes, transactions, normalization, NoSQL", "HIGH"),
            topic("NETWORKS", "Computer Networks", "OSI, TCP/IP, DNS, HTTP, TLS, load balancing", "MEDIUM"),
            topic("OS", "Operating Systems", "Processes, threads, memory, scheduling, deadlocks", "MEDIUM"),
            topic("LLD", "Low-Level Design", "SOLID, OOP design, patterns, class diagrams", "HIGH"),
            topic("HLD", "High-Level System Design", "Scalability, caching, queues, sharding, availability", "HIGH"),
            topic("DEVOPS", "Cloud and DevOps", "AWS, Docker, Kubernetes, CI/CD, Linux", "MEDIUM"),
            topic("HR", "HR and Behavioural", "Career goals, conflict, ownership, achievements", "HIGH")
        );
    }

    @GetMapping("/questions")
    public List<Map<String, Object>> questions() {
        return List.of(
            question("JAVA-001", "How does HashMap work internally in Java?", "Java", "MEDIUM"),
            question("JAVA-002", "What is the difference between HashMap and ConcurrentHashMap?", "Java", "MEDIUM"),
            question("SPR-001", "Explain dependency injection and the Spring IoC container.", "Spring Boot", "MEDIUM"),
            question("DB-001", "What is the difference between clustered and non-clustered indexes?", "SQL", "MEDIUM"),
            question("NET-001", "Explain the TCP three-way handshake.", "Computer Networks", "EASY"),
            question("SD-001", "Design a URL shortener. Discuss APIs, storage and scaling.", "System Design", "HARD"),
            question("HR-001", "Describe a production issue you owned and how you resolved it.", "HR", "MEDIUM")
        );
    }

    private Map<String, Object> task(int order, String title, String category, String description, int days) {
        return Map.of("order", order, "title", title, "category", category, "description", description, "estimatedDays", days);
    }
    private Map<String, Object> topic(String id, String name, String description, String priority) {
        return Map.of("id", id, "name", name, "description", description, "priority", priority);
    }
    private Map<String, Object> question(String id, String text, String topic, String difficulty) {
        return Map.of("id", id, "question", text, "topic", topic, "difficulty", difficulty,
            "sourceType", "CURATED_STARTER", "verifiedRecent", false);
    }
}
