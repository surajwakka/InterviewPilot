CREATE TABLE app_user (
    id UUID PRIMARY KEY,
    email VARCHAR(320) NOT NULL UNIQUE,
    display_name VARCHAR(160),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resume (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
    original_filename VARCHAR(255) NOT NULL,
    storage_key VARCHAR(500) NOT NULL,
    content_type VARCHAR(120),
    file_size BIGINT NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'UPLOADED',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE topic (
    id UUID PRIMARY KEY,
    slug VARCHAR(80) NOT NULL UNIQUE,
    name VARCHAR(180) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    priority VARCHAR(20) DEFAULT 'MEDIUM'
);

CREATE TABLE question (
    id UUID PRIMARY KEY,
    external_key VARCHAR(100) UNIQUE,
    question_text TEXT NOT NULL,
    topic_slug VARCHAR(80),
    difficulty VARCHAR(20),
    source_type VARCHAR(40) NOT NULL DEFAULT 'CURATED',
    source_url TEXT,
    reported_at DATE,
    verification_status VARCHAR(30) DEFAULT 'UNVERIFIED',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE roadmap (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES app_user(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    target_role VARCHAR(160),
    target_company VARCHAR(160),
    duration_days INTEGER NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE roadmap_task (
    id UUID PRIMARY KEY,
    roadmap_id UUID NOT NULL REFERENCES roadmap(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(80),
    day_start INTEGER,
    day_end INTEGER,
    status VARCHAR(30) NOT NULL DEFAULT 'TODO'
);

CREATE TABLE user_question_progress (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES question(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL DEFAULT 'NOT_STARTED',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, question_id)
);

INSERT INTO topic (id, slug, name, description, category, priority) VALUES
(gen_random_uuid(), 'dsa', 'Data Structures and Algorithms', 'Arrays, strings, hashing, trees, graphs and dynamic programming', 'CODING', 'HIGH'),
(gen_random_uuid(), 'java', 'Core Java', 'OOP, collections, JVM, streams and concurrency', 'BACKEND', 'HIGH'),
(gen_random_uuid(), 'spring', 'Spring Boot', 'IoC, dependency injection, REST, JPA and security', 'BACKEND', 'HIGH'),
(gen_random_uuid(), 'sql', 'SQL and Databases', 'Joins, indexes, transactions and normalization', 'DATABASE', 'HIGH'),
(gen_random_uuid(), 'networks', 'Computer Networks', 'OSI, TCP/IP, DNS, HTTP and TLS', 'FUNDAMENTALS', 'MEDIUM'),
(gen_random_uuid(), 'os', 'Operating Systems', 'Processes, threads, memory and deadlocks', 'FUNDAMENTALS', 'MEDIUM'),
(gen_random_uuid(), 'system-design', 'System Design', 'SOLID, design patterns, scalability and caching', 'DESIGN', 'HIGH'),
(gen_random_uuid(), 'hr', 'HR and Behavioural', 'Career goals, conflict, ownership and achievements', 'BEHAVIOURAL', 'HIGH');
