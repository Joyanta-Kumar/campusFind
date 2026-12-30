# CampusFind – System Design Document

**Project:** CampusFind – Campus Lost and Found Management System  
**Course:** Software Engineering  
**Course Code:** CSE-3102  
**Document Version:** 1.0  
**Document Status:** Draft  
**Reference Standard:** IEEE 1016 – Software Design Descriptions  
**Development Methodology:** Waterfall Model

---

# 1. Introduction

## 1.1 Purpose

This document describes the system design of CampusFind.

It translates the approved Software Requirements Specification (SRS) into a technical design that can guide implementation.

It describes:

- System architecture.
- Software modules.
- Database design.
- Data flow.
- UML diagrams.
- User interface design.
- API design.
- Security design.
- Deployment architecture.

## 1.2 Scope

CampusFind is a web-based lost-and-found management system for a college community.

The system allows verified students to report lost and found items, search approved reports, and submit ownership claims.

Authorized administrators manage student verification, reports, claims, account status, and item returns.

## 1.3 Design Goals

The main design goals are:

1. **Modularity:** Divide the application into independent and understandable modules.
2. **Security:** Protect student information and ownership evidence.
3. **Maintainability:** Keep the source code organized and readable.
4. **Data integrity:** Prevent invalid relationships and inconsistent claim decisions.
5. **Usability:** Provide a simple interface for students and administrators.
6. **Simplicity:** Use technologies and patterns suitable for a three-person student team.
7. **Testability:** Design modules so that their behavior can be tested independently.

## 1.4 Design Principles

The following software engineering principles will guide the design:

- Separation of concerns.
- Information hiding.
- High cohesion.
- Low coupling.
- Modularity.
- Functional independence.
- Input validation.
- Least-privilege access.
- Reuse of common functionality.

---

# 2. System Architecture Design

## 2.1 Selected Architecture

CampusFind will use a **three-tier client-server architecture**.

The three main tiers are:

1. Presentation Layer.
2. Application Layer.
3. Data Layer.

This architecture separates the user interface, business logic, and data storage.

## 2.2 Architecture Components

### 2.2.1 Presentation Layer

The presentation layer provides the interface used by students and administrators.

Technologies:

- HTML.
- CSS.
- JavaScript.

Responsibilities:

- Display pages and forms.
- Collect user input.
- Perform basic client-side validation.
- Send requests to the backend.
- Display API responses.
- Show reports, claims, and notifications.

The frontend must not contain database service-role credentials or privileged administrative logic.

### 2.2.2 Application Layer

The application layer handles the system's business logic.

Technologies:

- Node.js.
- Express.js.

Responsibilities:

- Validate requests.
- Verify authenticated users.
- Check account status and roles.
- Process reports.
- Process claims.
- Manage student verification.
- Generate notifications.
- Manage item returns.
- Record administrative actions.

All sensitive operations must be authorized by the backend.

### 2.2.3 Data Layer

The data layer stores persistent application information.

Technology:

- Supabase PostgreSQL.
- Supabase Storage.

Responsibilities:

- Store user profiles.
- Store verification requests.
- Store item reports.
- Store claims.
- Store notifications.
- Store administrative activity records.
- Store uploaded images and evidence.

## 2.3 High-Level Architecture Diagram

```mermaid
flowchart TD
    S[Student] --> FE[Frontend]
    A[Administrator] --> FE

    FE -->|HTTPS API Requests| BE[Node.js and Express]

    BE --> AUTH[Supabase Auth]
    BE --> DB[(Supabase PostgreSQL)]
    BE --> ST[Supabase Storage]

    AUTH --> GOOGLE[Google OAuth]

    DB --> DATA[Application Data]
    ST --> FILES[Item Photos and Claim Evidence]
```

## 2.4 Architecture Explanation

1. A student or administrator opens CampusFind through a web browser.
2. The frontend displays the appropriate interface.
3. The user signs in through Google authentication.
4. Supabase Auth handles authentication.
5. The frontend communicates with the Express backend.
6. The backend validates the user's identity, role, and account status.
7. The backend processes the requested operation.
8. The backend accesses PostgreSQL or Storage when necessary.
9. The backend returns the result to the frontend.
10. The frontend displays the result.

The backend will be the primary enforcement point for application permissions.

Database-level policies must also protect restricted data.

## 2.5 Architectural Style Justification

The three-tier architecture is selected because:

- It separates interface code from business logic.
- It makes individual modules easier to maintain.
- It supports independent testing.
- It allows database changes without requiring major frontend changes.
- It is appropriate for a small web application.
- It matches the proposed technology stack.

A microservices architecture is unnecessary for this project because it would increase development and deployment complexity without providing meaningful benefits for the expected workload.

---

# 3. System Module Design

CampusFind will be divided into the following modules.

## 3.1 Authentication Module

**Purpose:** Manage user authentication and sessions.

Responsibilities:

- Google sign-in.
- Sign-out.
- Session validation.
- User identification.
- Authentication error handling.

Input:
- Google authentication request.
- Authentication session information.

Output:
- Authenticated user information.
- Authentication status.
- Error messages when authentication fails.

## 3.2 Student Verification Module

**Purpose:** Verify that a user is eligible to use CampusFind as a student.

Responsibilities:

- Display verification form.
- Submit verification information.
- Display verification status.
- Allow rejected students to resubmit.
- Allow administrators to approve or reject requests.

Input:
- Student name.
- Student ID.
- Department.
- Academic year or semester.
- Optional profile photograph.

Output:
- Verification request.
- Updated verification status.

## 3.3 Account Management Module

**Purpose:** Manage student account status.

Responsibilities:

- Suspend student accounts.
- Reactivate student accounts.
- Preserve existing records.
- Record administrative actions.

Only administrators may perform suspension and reactivation.

## 3.4 Report Management Module

**Purpose:** Manage lost and found item reports.

Responsibilities:

- Submit lost reports.
- Submit found reports.
- Upload optional item photographs.
- Store public and private information separately.
- Edit eligible reports.
- Display report status.
- Close reports.
- Allow administrators to approve or reject reports.

## 3.5 Search and Browsing Module

**Purpose:** Help students find relevant item reports.

Responsibilities:

- Display approved reports.
- Search by partial item name.
- Filter by category.
- Filter by Lost or Found.
- Display public item details.

Only approved and active reports should appear in ordinary listings.

## 3.6 Claim Management Module

**Purpose:** Manage ownership claims for found items.

Responsibilities:

- Submit claims.
- Store written ownership proof.
- Store optional supporting photographs.
- Display claim status.
- Allow withdrawal of pending claims.
- Allow administrators to review claims.
- Approve one legitimate claim.
- Close other pending claims as unsuccessful.

The system must enforce one approved claim per found item.

## 3.7 Item Return Module

**Purpose:** Record the physical return of found items.

Responsibilities:

- Display approved claims.
- Allow administrators to confirm physical handover.
- Record return date and responsible administrator.
- Change the found report status to returned.
- Trigger relevant notifications.

## 3.8 Notification Module

**Purpose:** Provide in-app notifications.

Responsibilities:

- Notify students about report decisions.
- Notify students about claim decisions.
- Notify relevant students about item returns.
- Store notification history.
- Display notifications to their intended recipients.

Notifications must not contain private evidence or identifying details.

## 3.9 Student Dashboard Module

**Purpose:** Provide students with a personal overview.

Responsibilities:

- Display personal lost reports.
- Display personal found reports.
- Display personal claims.
- Display report and claim statuses.
- Display notification history.

## 3.10 Administrator Dashboard Module

**Purpose:** Provide administrative management functionality.

Responsibilities:

- Display report statistics.
- Display pending reports.
- Display pending claims.
- Manage verification requests.
- Review reports.
- Review claims.
- Suspend and reactivate accounts.
- Manage item returns.
- View administrative activity records.

## 3.11 Module Dependency Diagram

```mermaid
flowchart TD
    AUTH[Authentication Module] --> VERIFY[Student Verification]
    AUTH --> ACCESS[Access Control]

    VERIFY --> ACCESS
    ACCESS --> REPORT[Report Management]
    ACCESS --> SEARCH[Search and Browsing]
    ACCESS --> CLAIM[Claim Management]
    ACCESS --> DASH[Student Dashboard]

    REPORT --> NOTIFY[Notification Module]
    CLAIM --> NOTIFY
    RETURN[Item Return Module] --> NOTIFY

    ADMIN[Administrator Dashboard] --> VERIFY
    ADMIN --> REPORT
    ADMIN --> CLAIM
    ADMIN --> RETURN
    ADMIN --> ACCOUNT[Account Management]
    ADMIN --> LOG[Activity Records]
```

---

# 4. Database Design

## 4.1 Database Selection

CampusFind will use PostgreSQL through Supabase.

PostgreSQL is selected because it provides:

- Relational data storage.
- Primary and foreign keys.
- Unique constraints.
- Check constraints.
- Transactions.
- Indexes.
- Row Level Security (RLS).

These features are useful for maintaining relationships and protecting sensitive records.

## 4.2 Database Entities

The proposed database will contain the following main tables:

1. `profiles`
2. `verification_requests`
3. `categories`
4. `item_reports`
5. `claims`
6. `notifications`
7. `activity_logs`

Uploaded files will be stored in Supabase Storage, with their references stored in database records where necessary.

## 4.3 Entity Descriptions

### 4.3.1 Profiles

Stores information about registered users.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key; references authenticated user |
| full_name | VARCHAR | User's name |
| email | VARCHAR | Google email |
| role | VARCHAR | STUDENT or ADMIN |
| account_status | VARCHAR | Current account status |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |

The role field must not be modifiable by ordinary students.

### 4.3.2 Verification Requests

Stores student eligibility information.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Student who submitted the request |
| student_id | VARCHAR | College student ID |
| department | VARCHAR | Student department |
| academic_year | VARCHAR | Academic year or semester |
| profile_photo_path | TEXT | Optional photo storage path |
| status | VARCHAR | Verification status |
| reviewed_by | UUID | Administrator who reviewed it |
| reviewed_at | TIMESTAMP | Review date |
| rejection_reason | TEXT | Optional rejection reason |
| created_at | TIMESTAMP | Submission date |

Verification history should be retained when a student resubmits a rejected request.

### 4.3.3 Categories

Stores the available item categories.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| code | VARCHAR | Category code |
| name | VARCHAR | Category name |

Initial categories:

- Electronics
- Documents
- Bags
- Clothing
- Accessories
- Keys
- Other

### 4.3.4 Item Reports

Stores lost and found reports.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| reporter_id | UUID | User who submitted the report |
| report_type | VARCHAR | LOST or FOUND |
| item_name | VARCHAR | Item name |
| category_id | UUID | Category reference |
| public_description | TEXT | Public item description |
| private_details | TEXT | Restricted identifying details |
| location | TEXT | Lost or found location |
| incident_date | DATE | Date lost or found |
| image_path | TEXT | Optional item photograph |
| status | VARCHAR | Report status |
| reviewed_by | UUID | Reviewing administrator |
| reviewed_at | TIMESTAMP | Review date |
| created_at | TIMESTAMP | Report creation time |
| updated_at | TIMESTAMP | Last update time |
| closed_at | TIMESTAMP | Optional closure date |

The `private_details` field must not be included in public report queries.

### 4.3.5 Claims

Stores ownership claims.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| report_id | UUID | Found-item report reference |
| claimant_id | UUID | Student submitting the claim |
| written_proof | TEXT | Ownership proof |
| evidence_path | TEXT | Optional supporting photograph |
| status | VARCHAR | Claim status |
| reviewed_by | UUID | Reviewing administrator |
| reviewed_at | TIMESTAMP | Review date |
| created_at | TIMESTAMP | Submission date |
| updated_at | TIMESTAMP | Last update time |

The database must enforce at most one approved claim for each report.

### 4.3.6 Notifications

Stores in-app notifications.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Notification recipient |
| title | VARCHAR | Notification title |
| message | TEXT | Notification message |
| notification_type | VARCHAR | Notification category |
| is_read | BOOLEAN | Read status |
| created_at | TIMESTAMP | Notification creation time |

Notifications must belong to a specific user.

### 4.3.7 Activity Logs

Stores important administrative actions.

| Field | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| admin_id | UUID | Administrator performing the action |
| action_type | VARCHAR | Type of action |
| target_type | VARCHAR | Type of affected record |
| target_id | UUID | Identifier of affected record |
| description | TEXT | Action description |
| created_at | TIMESTAMP | Action timestamp |

Activity logs should not be editable or deletable by ordinary students.

## 4.4 Entity Relationship Diagram

The following diagram represents the proposed database relationships.

```mermaid
erDiagram
    PROFILES ||--o{ VERIFICATION_REQUESTS : submits
    PROFILES ||--o{ ITEM_REPORTS : creates
    PROFILES ||--o{ CLAIMS : submits
    PROFILES ||--o{ NOTIFICATIONS : receives
    PROFILES ||--o{ ACTIVITY_LOGS : performs

    CATEGORIES ||--o{ ITEM_REPORTS : classifies
    ITEM_REPORTS ||--o{ CLAIMS : receives

    PROFILES {
        uuid id PK
        varchar full_name
        varchar email
        varchar role
        varchar account_status
    }

    VERIFICATION_REQUESTS {
        uuid id PK
        uuid user_id FK
        varchar student_id
        varchar department
        varchar academic_year
        varchar status
    }

    CATEGORIES {
        uuid id PK
        varchar code
        varchar name
    }

    ITEM_REPORTS {
        uuid id PK
        uuid reporter_id FK
        uuid category_id FK
        varchar report_type
        varchar item_name
        text public_description
        text private_details
        varchar status
    }

    CLAIMS {
        uuid id PK
        uuid report_id FK
        uuid claimant_id FK
        text written_proof
        varchar status
    }

    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        varchar title
        text message
        boolean is_read
    }

    ACTIVITY_LOGS {
        uuid id PK
        uuid admin_id FK
        varchar action_type
        varchar target_type
        uuid target_id
    }
```

## 4.5 Database Integrity Rules

The database shall enforce the following rules:

1. Each user shall have a unique identifier.
2. Each report shall have a unique identifier.
3. Each claim shall have a unique identifier.
4. Every report shall reference an existing reporter.
5. Every report shall reference a valid category.
6. Every claim shall reference an existing found report.
7. Every claim shall reference an existing claimant.
8. A report shall not be deleted by an ordinary student.
9. A found report shall not have more than one approved claim.
10. Each notification shall reference its intended recipient.
11. Administrative activity records shall reference the responsible administrator.
12. Report and claim statuses shall use permitted values.

The one-approved-claim rule must be enforced in the database, not only in frontend code.

## 4.6 Indexing Strategy

Indexes will be considered for frequently queried fields:

- `item_reports.report_type`
- `item_reports.category_id`
- `item_reports.status`
- `item_reports.item_name`
- `item_reports.created_at`
- `claims.report_id`
- `claims.claimant_id`
- `claims.status`
- `notifications.user_id`

An appropriate unique partial index should enforce one approved claim per report.

Example PostgreSQL constraint:

```sql
CREATE UNIQUE INDEX one_approved_claim_per_report
ON claims (report_id)
WHERE status = 'APPROVED';
```

This is a database-level safeguard against multiple approved claims.

---

# 5. Data Flow Design

## 5.1 Context-Level Data Flow Diagram

The context diagram represents CampusFind as one system and shows its interactions with external entities.

```mermaid
flowchart TD
    STUDENT[Student]
    ADMIN[Administrator]
    GOOGLE[Google Authentication]

    SYSTEM((CampusFind System))

    STUDENT -->|Sign-in, reports, claims, searches| SYSTEM
    SYSTEM -->|Listings, statuses, notifications| STUDENT

    ADMIN -->|Verification decisions, report and claim decisions| SYSTEM
    SYSTEM -->|Pending requests, reports, claims, statistics| ADMIN

    SYSTEM <-->|Authentication requests and results| GOOGLE
```

## 5.2 Level-1 Data Flow Diagram

The main system processes are:

1. Authentication and Verification.
2. Report Management.
3. Claim Management.
4. Notification Management.
5. Administrative Management.

```mermaid
flowchart TD
    S[Student]
    A[Administrator]

    P1((1. Authentication and Verification))
    P2((2. Report Management))
    P3((3. Claim Management))
    P4((4. Notification Management))
    P5((5. Administrative Management))

    D1[(User Data)]
    D2[(Report Data)]
    D3[(Claim Data)]
    D4[(Notification Data)]
    D5[(Activity Logs)]

    S --> P1
    P1 <--> D1

    S --> P2
    P2 <--> D2

    S --> P3
    P3 <--> D3
    P3 --> D2

    A --> P5
    P5 <--> D1
    P5 <--> D2
    P5 <--> D3
    P5 --> D5

    P2 --> P4
    P3 --> P4
    P5 --> P4

    P4 --> D4
    D4 --> S
```

## 5.3 Report Submission Data Flow

1. Student enters report information.
2. Frontend validates required fields.
3. Frontend sends the report to the backend.
4. Backend checks authentication and student status.
5. Backend validates the report data.
6. Backend stores the report.
7. Report status is set to `PENDING_REVIEW`.
8. Administrator reviews the report.
9. System records the approval or rejection.
10. System creates a notification.

## 5.4 Claim Submission Data Flow

1. Student selects an approved found-item report.
2. Student enters written ownership proof.
3. Student optionally uploads supporting evidence.
4. Backend verifies student eligibility.
5. Backend checks that the report is claimable.
6. Backend stores the claim.
7. Claim status becomes `PENDING`.
8. Administrator reviews the claim.
9. Administrator approves or rejects the claim.
10. When one claim is approved, other pending claims become `UNSUCCESSFUL`.
11. Relevant notifications are created.

---

# 6. UML Design

## 6.1 Use Case Diagram

The following diagram shows the main interactions between system actors and CampusFind.

```mermaid
flowchart TD
    STUDENT[Student]
    ADMIN[Administrator]

    subgraph CAMPUSFIND[CampusFind]
        UC1([Sign in])
        UC2([Submit verification])
        UC3([Resubmit verification])
        UC4([Browse reports])
        UC5([Search and filter])
        UC6([Submit lost report])
        UC7([Submit found report])
        UC8([Edit own report])
        UC9([Submit claim])
        UC10([Withdraw pending claim])
        UC11([View dashboard])
        UC12([View notifications])

        UC13([Review verification])
        UC14([Suspend or reactivate account])
        UC15([Approve or reject report])
        UC16([Review claims])
        UC17([Approve or reject claim])
        UC18([Mark item returned])
        UC19([Delete report])
        UC20([View activity records])
    end

    STUDENT --> UC1
    STUDENT --> UC2
    STUDENT --> UC3
    STUDENT --> UC4
    STUDENT --> UC5
    STUDENT --> UC6
    STUDENT --> UC7
    STUDENT --> UC8
    STUDENT --> UC9
    STUDENT --> UC10
    STUDENT --> UC11
    STUDENT --> UC12

    ADMIN --> UC1
    ADMIN --> UC13
    ADMIN --> UC14
    ADMIN --> UC15
    ADMIN --> UC16
    ADMIN --> UC17
    ADMIN --> UC18
    ADMIN --> UC19
    ADMIN --> UC20
```

## 6.2 Sequence Diagram: Student Report Submission

```mermaid
sequenceDiagram
    actor Student
    participant Frontend
    participant Backend
    participant Database

    Student->>Frontend: Open report form
    Student->>Frontend: Enter report details
    Frontend->>Backend: Submit report
    Backend->>Backend: Validate session and role
    Backend->>Backend: Validate report fields
    Backend->>Database: Insert report
    Database-->>Backend: Report created
    Backend-->>Frontend: Submission successful
    Frontend-->>Student: Show pending review status
```

## 6.3 Sequence Diagram: Claim Approval

```mermaid
sequenceDiagram
    actor Admin
    participant Frontend
    participant Backend
    participant Database
    participant Notification

    Admin->>Frontend: Open pending claims
    Frontend->>Backend: Request claims
    Backend->>Database: Retrieve claims
    Database-->>Backend: Claim records
    Backend-->>Frontend: Display claims

    Admin->>Frontend: Approve selected claim
    Frontend->>Backend: Submit approval
    Backend->>Backend: Verify administrator
    Backend->>Database: Begin transaction
    Backend->>Database: Approve selected claim
    Backend->>Database: Mark other pending claims unsuccessful
    Backend->>Database: Commit transaction
    Backend->>Notification: Create notifications
    Backend-->>Frontend: Approval successful
    Frontend-->>Admin: Display updated status
```

The claim approval operation must be performed atomically. If the database operation fails, the transaction must be rolled back.

---

# 7. User Interface Design

## 7.1 UI Design Goals

The interface should be:

- Simple.
- Consistent.
- Responsive.
- Easy to navigate.
- Understandable to non-technical users.
- Clear about report and claim statuses.

The system will use a consistent layout and visual language across student and administrator pages.

## 7.2 Student Interface Design

### 7.2.1 Sign-In Page

Elements:

- CampusFind logo or title.
- Short application description.
- Google sign-in button.
- Authentication error message area.

### 7.2.2 Student Verification Page

Elements:

- Full name field.
- College student ID field.
- Department field.
- Academic year or semester field.
- Optional profile photograph upload.
- Submit button.
- Verification status.

### 7.2.3 Student Home Page

Elements:

- Navigation bar.
- Search field.
- Category filter.
- Lost/Found filter.
- Approved item listings.
- Report submission link.
- Student dashboard link.
- Notification link.

### 7.2.4 Item Details Page

Elements:

- Item photograph, if available.
- Item name.
- Category.
- Public description.
- Location.
- Date lost or found.
- Claim button for eligible found items.

Private identifying information and reporter contact information must not be displayed.

### 7.2.5 Report Submission Page

Elements:

- Report type selection.
- Item name.
- Category.
- Public description.
- Location.
- Date.
- Optional photograph.
- Private identifying details.
- Submit button.

The public description and private identifying details must be separate fields.

### 7.2.6 Claim Submission Page

Elements:

- Found-item summary.
- Written ownership proof field.
- Optional supporting photograph.
- Submit button.
- Claim submission confirmation.

### 7.2.7 Student Dashboard

Elements:

- My lost reports.
- My found reports.
- My claims.
- Report statuses.
- Claim statuses.
- Notification history.

## 7.3 Administrator Interface Design

### 7.3.1 Administrator Dashboard

Elements:

- Total reports.
- Pending reports.
- Active reports.
- Pending claims.
- Returned items.
- Rejected reports.
- Navigation to management sections.

### 7.3.2 Verification Management Page

Elements:

- Pending verification requests.
- Student information.
- Approval button.
- Rejection button.
- Rejection reason field.

### 7.3.3 Report Review Page

Elements:

- Pending report list.
- Report details.
- Private identifying information.
- Approve button.
- Reject button.

### 7.3.4 Claim Review Page

Elements:

- Found-item information.
- Pending claim list.
- Claimant information.
- Written proof.
- Optional evidence photograph.
- Approve button.
- Reject button.

### 7.3.5 Item Return Page

Elements:

- Approved claim information.
- Physical handover confirmation.
- Mark as returned action.

### 7.3.6 Account Management Page

Elements:

- Student account list.
- Account status.
- Suspend action.
- Reactivate action.

## 7.4 Navigation Structure

```mermaid
flowchart TD
    LOGIN[Sign In] --> CHECK{Account Status}

    CHECK -->|Unverified or Pending| VERIFY[Verification Page]
    CHECK -->|Rejected| RESUBMIT[Resubmission Page]
    CHECK -->|Verified| HOME[Student Home]
    CHECK -->|Suspended| BLOCKED[Access Restricted]

    VERIFY --> WAIT[Awaiting Review]
    RESUBMIT --> WAIT

    HOME --> LIST[Lost and Found Listings]
    HOME --> REPORT[Submit Report]
    HOME --> DASH[Student Dashboard]
    HOME --> NOTIFY[Notifications]

    LIST --> DETAILS[Item Details]
    DETAILS --> CLAIM[Submit Claim]

    DASH --> MYREPORTS[My Reports]
    DASH --> MYCLAIMS[My Claims]

    ADMINLOGIN[Administrator Sign In] --> ADMINDASH[Administrator Dashboard]
    ADMINDASH --> VER[Verification Management]
    ADMINDASH --> REV[Report Review]
    ADMINDASH --> CLAIMREV[Claim Review]
    ADMINDASH --> RETURN[Item Return Management]
    ADMINDASH --> ACCOUNT[Account Management]
```

## 7.5 Wireframe Requirements

The following wireframes should be prepared before frontend implementation:

1. Sign-in page.
2. Student verification page.
3. Student home page.
4. Lost and found listings page.
5. Item details page.
6. Report submission page.
7. Claim submission page.
8. Student dashboard.
9. Administrator dashboard.
10. Report and claim review pages.

Wireframes will be stored in the project's `diagrams/` directory.

---

# 8. API Design

## 8.1 API Overview

The frontend will communicate with the backend using REST-style HTTP endpoints.

The backend will validate each request and enforce authentication and authorization.

The proposed API prefix is:

`/api`

## 8.2 Authentication and Verification Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/auth/me` | Retrieve current user information |
| POST | `/api/verification` | Submit verification request |
| GET | `/api/verification/me` | View own verification status |
| GET | `/api/admin/verifications` | View pending verification requests |
| PATCH | `/api/admin/verifications/:id` | Approve or reject verification |

## 8.3 Account Management Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/admin/users` | List student accounts |
| PATCH | `/api/admin/users/:id/suspend` | Suspend account |
| PATCH | `/api/admin/users/:id/reactivate` | Reactivate account |

## 8.4 Report Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/reports` | Submit report |
| GET | `/api/reports` | Browse approved reports |
| GET | `/api/reports/:id` | Retrieve permitted report details |
| PATCH | `/api/reports/:id` | Edit eligible own report |
| GET | `/api/my/reports` | View own reports |
| GET | `/api/admin/reports` | View reports for administration |
| PATCH | `/api/admin/reports/:id/review` | Approve or reject report |
| PATCH | `/api/admin/reports/:id/close` | Close report |
| DELETE | `/api/admin/reports/:id` | Delete report |

## 8.5 Claim Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/reports/:id/claims` | Submit claim |
| GET | `/api/my/claims` | View own claims |
| PATCH | `/api/claims/:id/withdraw` | Withdraw pending claim |
| GET | `/api/admin/claims` | View claims for review |
| PATCH | `/api/admin/claims/:id/review` | Approve or reject claim |

## 8.6 Return and Notification Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/admin/reports/:id/return` | Mark found item as returned |
| GET | `/api/notifications` | View own notifications |
| PATCH | `/api/notifications/:id/read` | Mark notification as read |

These are proposed routes. Their exact request and response formats will be finalized during implementation.

---

# 9. Security Design

## 9.1 Authentication Security

- Google sign-in will be used for user authentication.
- Authentication sessions must be validated.
- Protected API requests must require valid authentication.
- Users must not be able to impersonate other accounts.

## 9.2 Authorization Security

The system will use Role-Based Access Control.

| Operation | Student | Administrator |
|---|---|---|
| Browse approved reports | Yes | Yes |
| Submit reports | Yes, if verified | Not required for admin operations |
| Edit own eligible reports | Yes | Yes, according to admin permissions |
| Delete reports | No | Yes |
| Submit claims | Yes, if verified | No ordinary student claim workflow |
| Review claims | No | Yes |
| Approve reports | No | Yes |
| Review student verification | No | Yes |
| Suspend students | No | Yes |
| Mark items returned | No | Yes |
| View private claim evidence | No | Yes |
| View administrative activity records | No | Yes |

All authorization checks must be enforced by the backend.

## 9.3 Private Data Protection

The system will separate:

**Public report information**
- Item name.
- Category.
- Public description.
- Location.
- Date.
- Public item photograph.

**Restricted report information**
- Private identifying details.
- Reporter contact information.

**Restricted claim information**
- Written ownership proof.
- Claim evidence photographs.

The backend must never return restricted fields to ordinary student requests.

## 9.4 Storage Security

Supabase Storage will be used for uploaded photographs.

The proposed storage organization is:

- Public item photographs: public access only after report approval, if the college accepts this policy.
- Claim evidence: private storage.
- Student verification photographs: private storage.

Private files should be accessed through authorized backend operations or short-lived signed URLs after permission checks.

File uploads must be validated for file type and size.

## 9.5 Database Security

Row Level Security policies will be used to restrict database access.

Examples of required protections:

- Students can read their own restricted records.
- Students cannot read another student's claim evidence.
- Students cannot change their role.
- Students cannot approve their own reports.
- Students cannot approve claims.
- Only authorized administrators can perform administrative operations.
- Students cannot access private item details belonging to other reports.

The service-role key must remain on the trusted server and must never be exposed in frontend code.

## 9.6 Claim Approval Integrity

Claim approval must be performed using a database transaction or an equivalent atomic database operation.

The operation must:

1. Verify that the report is claimable.
2. Verify that the selected claim is pending.
3. Approve the selected claim.
4. Mark other pending claims unsuccessful.
5. Update the report state.
6. Record the administrative action.

The operation must prevent two administrators from approving different claims for the same item concurrently.

---

# 10. Design Decisions and Unresolved Details

The following design decisions are proposed for implementation. Items marked for confirmation must be settled before coding.

| ID | Design Decision | Status |
|---|---|---|
| DD-01 | Use three-tier architecture | Proposed |
| DD-02 | Use modular Express backend | Proposed |
| DD-03 | Use Supabase PostgreSQL | Selected |
| DD-04 | Separate public and private report fields | Required |
| DD-05 | Store claim evidence privately | Required |
| DD-06 | Enforce one approved claim per report using a database constraint | Required |
| DD-07 | Keep verification resubmission history | Proposed |
| DD-08 | Record administrator activity | Required |
| DD-09 | Use separate report and claim statuses | Required |
| DD-10 | Use a trusted process to provision initial administrators | Needs final implementation decision |
| DD-11 | Prevent report edits while claims are pending | Needs final policy decision |
| DD-12 | Define whether closed lost reports can be reopened | Needs final policy decision |
| DD-13 | Decide whether public item photographs are stored in a public bucket or served through an authorized endpoint | Needs final security decision |
| DD-14 | Verify Express deployment compatibility with the selected free hosting plan | Must be tested |

No implementation should begin until the unresolved decisions that affect database structure, access control, or core workflows have been settled.

---

# 11. Mapping to Software Engineering Design Concepts

This section connects CampusFind's design to the concepts in the CSE-3102 syllabus.

| Course Concept | Application in CampusFind |
|---|---|
| Architecture Design | Three-tier client-server architecture |
| Architecture Style | Layered architecture |
| System Design | Modular decomposition |
| Modularity | Separate authentication, report, claim, and notification modules |
| Separation of Concerns | Frontend, backend, and database responsibilities |
| Information Hiding | Private data access restricted to authorized modules and users |
| Functional Independence | Modules have focused responsibilities |
| Data Design | Relational database and ER diagram |
| Database Design | PostgreSQL tables, keys, constraints, and indexes |
| UI Design | Separate student and administrator interfaces |
| Data Flow Design | Context and Level-1 DFD |
| UML Design | Use case and sequence diagrams |
| Security Design | RBAC, database policies, and private storage |
| Design Refinement | Detailed API and database design before implementation |

---

# 12. Conclusion

This document defines the proposed system design of CampusFind.

It describes the architecture, modules, database structure, data flow, UML diagrams, interface design, API structure, and security approach.

The design is based on the approved User Requirements and Software Requirements Specification.

The next development phase will use this design as the technical foundation for database implementation, frontend development, backend development, integration, and testing.

**Document Status:** Draft – Awaiting design review and approval.