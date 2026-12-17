---
artifact: database-erd
status: approved
version: 2
updated_at: '2026-12-16T10:51:04Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
---

# Database Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CONTACT_MESSAGES {
        uuid id PK "gen_random_uuid()"
        text name "NOT NULL, 1..120 chars"
        text email "NOT NULL, 3..254 chars"
        text message "NOT NULL, 1..5000 chars"
        text status "NOT NULL, default 'new' ('new'|'read'|'archived')"
        timestamptz created_at "NOT NULL, default now()"
    }
```
