# CampusFind
# Software Requirements Specification (SRS)

**Project:** CampusFind – Campus Lost and Found Management System  
**Course:** Software Engineering  
**Course Code:** CSE-3102  
**Document Version:** 1.0  
**Document Status:** Draft  
**Development Methodology:** Waterfall Model  
**Reference Standard:** IEEE 830-1998

---

# 1. Introduction

## 1.1 Purpose

The purpose of this Software Requirements Specification (SRS) is to describe the functional and non-functional requirements of CampusFind.

This document defines the expected behavior, system interfaces, constraints, user roles, and quality requirements of the application.

It will serve as the primary reference for system design, implementation, and testing.

The intended readers are:

- Project development team.
- Course instructor.
- College administrators.
- Project evaluators.
- Future system maintainers.

## 1.2 Scope

CampusFind is a web-based lost-and-found management system intended for a college community.

The system will provide a centralized platform where verified students can report lost and found items, browse approved reports, and submit ownership claims for found items.

Authorized administrators will manage student verification, review reports, evaluate claims, and record item returns.

The system will protect private information, including ownership evidence, student contact information, and private item-identification details.

### 1.2.1 Product Objectives

The system aims to:

1. Centralize lost-and-found reporting.
2. Make approved item reports searchable.
3. Provide a controlled ownership-claim process.
4. Allow administrators to manage reports and claims.
5. Prevent unauthorized access to student and administrative functionality.
6. Protect private information.
7. Maintain records of important system activities.

### 1.2.2 Major Features

- Google authentication.
- Manual student verification.
- Student account suspension and reactivation.
- Lost and found item reporting.
- Item image uploads.
- Item search and category filtering.
- Ownership claim submission.
- Claim evidence management.
- Student dashboard.
- Administrator dashboard.
- In-app notifications.
- Item return management.
- Administrative activity records.

### 1.2.3 Out of Scope

The following features are not included:

- Online payments.
- Courier or delivery services.
- Email and SMS notifications.
- Automatic item expiration.
- Automatic ownership verification.
- Public access for unverified users.
- Direct student-to-student messaging.

## 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|---|---|
| CampusFind | The campus lost-and-found management system |
| SRS | Software Requirements Specification |
| UR | User Requirements |
| Student | A college student approved to use the system |
| Administrator | An authorized person responsible for managing the system |
| Lost Report | A report describing an item that a student has lost |
| Found Report | A report describing an item that a student has found |
| Claim | A request by a student to establish ownership of a found item |
| Claim Evidence | Information or photographs submitted to support ownership |
| RBAC | Role-Based Access Control |
| API | Application Programming Interface |
| UI | User Interface |
| DBMS | Database Management System |
| ERD | Entity Relationship Diagram |
| OAuth | Open Authorization protocol |
| CRUD | Create, Read, Update, Delete |

## 1.4 References

1. IEEE Std 830-1998 – IEEE Recommended Practice for Software Requirements Specifications.
2. CSE-3102 Software Engineering course syllabus.
3. CampusFind User Requirements Document, Version 1.0.
4. Supabase documentation – Authentication, PostgreSQL, and Storage.
5. Node.js and Express documentation.
6. HTML, CSS, and JavaScript documentation.

## 1.5 Overview

The remaining sections describe the overall product, system interfaces, functional requirements, non-functional requirements, and other system constraints.

---

# 2. Overall Description

## 2.1 Product Perspective

CampusFind is a new web-based application designed to support the college's lost-and-found process.

It will operate as a client-server application.

The frontend will provide the user interface. The backend will handle application logic and requests. The database will store user, report, claim, and notification information.

Google authentication will be used for sign-in, while manual verification will determine whether a user is eligible to use student functionality.

### 2.1.1 High-Level System Architecture

The proposed architecture consists of the following components:

**1. Presentation Layer**
- HTML.
- CSS.
- JavaScript.
- Student interface.
- Administrator interface.

**2. Application Layer**
- Node.js.
- Express.js.
- Authentication and authorization checks.
- Report management.
- Claim management.
- Notification management.
- Administrative operations.

**3. Data Layer**
- Supabase PostgreSQL.
- Supabase Storage.
- User information.
- Report information.
- Claim information.
- Verification information.
- Notification records.
- Administrative activity records.

**4. External Services**
- Google OAuth authentication through Supabase Auth.
- Hosting and deployment services.

The proposed architecture is shown below.

```mermaid
flowchart TD
    U[Student / Administrator] --> UI[Web Frontend]
    UI --> API[Node.js / Express Backend]
    API --> AUTH[Supabase Authentication]
    API --> DB[(Supabase PostgreSQL)]
    API --> STORAGE[Supabase Storage]
    AUTH --> GOOGLE[Google OAuth]
```

The final deployment architecture will depend on verification of hosting compatibility and free-tier limitations.

## 2.2 Product Functions

The major functions of CampusFind are described below.

| Function | Description |
|---|---|
| Authentication | Allows users to sign in using Google |
| Student Verification | Allows administrators to verify student eligibility |
| Account Management | Allows administrators to suspend and reactivate students |
| Report Management | Allows students to submit lost and found reports |
| Report Review | Allows administrators to approve or reject reports |
| Item Browsing | Allows students to browse approved reports |
| Search and Filtering | Allows searching by item name and filtering by category and type |
| Claim Management | Allows students to submit ownership claims |
| Claim Review | Allows administrators to review and decide claims |
| Return Management | Allows administrators to record physical item returns |
| Notifications | Provides in-app status notifications |
| Student Dashboard | Displays a student's reports, claims, and notifications |
| Administrator Dashboard | Displays system statistics and management functions |
| Activity Records | Records important administrative operations |

## 2.3 User Classes and Characteristics

### 2.3.1 Student

Students are the primary users of CampusFind.

They are expected to have basic computer or smartphone skills and access to an internet connection.

Students must complete verification before using protected student functionality.

Their permissions include:

- Browse approved reports.
- Submit lost and found reports.
- Edit eligible personal reports.
- Submit claims.
- Withdraw pending claims.
- View personal reports and claims.
- View notifications.

### 2.3.2 Administrator

Administrators are authorized by the college authority.

They are responsible for managing the system and reviewing student activities.

Their permissions include:

- Review student verification requests.
- Approve or reject verification.
- Suspend and reactivate student accounts.
- Review reports.
- Approve or reject reports.
- Review and decide claims.
- Mark items as returned.
- Delete reports.
- Access restricted information when necessary.
- View administrative activity records.

### 2.3.3 Unverified Student

An unverified student is a user who has signed in using Google but has not yet received verification approval.

The user can:

- Submit a verification request.
- View verification status.
- Correct and resubmit rejected verification information.

The user cannot access protected student functionality.

## 2.4 Operating Environment

The system is intended to operate in the following environment:

| Component | Environment |
|---|---|
| Client device | Desktop, laptop, tablet, or smartphone |
| Operating system | Windows, Linux, macOS, Android, or iOS |
| Web browser | Modern versions of Chrome, Firefox, Edge, or Safari |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js with Express.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth with Google |
| File Storage | Supabase Storage |
| Version Control | Git and GitHub |
| Deployment | Vercel, subject to hosting compatibility verification |

## 2.5 Design and Implementation Constraints

The following constraints apply to development:

1. The project must follow the Waterfall development model.
2. The development team consists of three students.
3. The project must be completed within the available academic deadline.
4. Development tools and hosting services must have usable free tiers.
5. No payment method or paid subscription should be required.
6. The frontend will use HTML, CSS, and JavaScript.
7. The backend will use Node.js and Express.js.
8. Supabase PostgreSQL will be used as the primary database.
9. GitHub will be used for version control.
10. Sensitive credentials must not be exposed in frontend source code.
11. Administrator privileges must not be granted automatically to the first registered user.
12. Private ownership evidence must be protected from ordinary students.

## 2.6 User Documentation

The project will provide:

- Student user manual.
- Administrator user manual or administrator instructions.
- Installation and deployment instructions.
- Project README.
- Final project report.

## 2.7 Assumptions and Dependencies

The system is based on the following assumptions:

1. Students have access to Google accounts.
2. Students have internet access.
3. College authorities can provide information required for student verification.
4. The college authority will authorize administrators.
5. Users will provide accurate report and claim information.
6. Google authentication and Supabase services will be available.
7. Free hosting and database plans will support the required MVP functionality.
8. The college will provide a process for confirming physical item handovers.

---

# 3. Specific Requirements

This section describes the detailed functional and non-functional requirements of CampusFind.

Each functional requirement has a unique identifier to support testing and traceability.

## 3.1 Functional Requirements

### 3.1.1 Authentication and Authorization

**FR-01: Google Sign-In**

The system shall allow users to authenticate using their Google accounts.

**FR-02: Initial User Registration**

When a new user signs in successfully, the system shall create an account with the initial status `UNVERIFIED`, unless the account has already been provisioned as an authorized administrator.

**FR-03: Role Assignment**

The system shall support two primary roles:

- STUDENT
- ADMIN

Administrator privileges shall be assigned only through an authorized administrative process.

**FR-04: Access Control**

The system shall restrict protected functionality according to the user's role and account status.

**FR-05: Session Management**

The system shall allow authenticated users to maintain a valid session and sign out.

**FR-06: Unauthorized Access Prevention**

The system shall prevent unauthenticated or unauthorized users from accessing protected resources.

### 3.1.2 Student Verification

**FR-07: Verification Form**

The system shall provide a student verification form.

**FR-08: Verification Information**

The form shall collect:

- Full name.
- College student ID.
- Department.
- Academic year or semester.
- Google email address.
- Optional profile photograph.

The Google email address shall be obtained from the authenticated account.

**FR-09: Verification Submission**

The system shall allow unverified students to submit verification requests.

**FR-10: Verification Review**

The system shall allow administrators to view pending verification requests.

**FR-11: Verification Approval**

The system shall allow administrators to approve a verification request.

After approval, the student's account status shall become `VERIFIED`.

**FR-12: Verification Rejection**

The system shall allow administrators to reject a verification request.

**FR-13: Verification Resubmission**

The system shall allow students with rejected verification requests to correct their information and submit another request.

**FR-14: Verification Status Display**

The system shall display the current verification status to the student.

**FR-15: Verified Student Access**

The system shall allow students to access protected student functionality only when their account is verified and not suspended.

### 3.1.3 Account Management

**FR-16: Account Suspension**

The system shall allow administrators to suspend verified student accounts.

**FR-17: Account Reactivation**

The system shall allow administrators to reactivate suspended student accounts.

**FR-18: Suspension Restrictions**

The system shall prevent suspended students from accessing protected student functionality and submitting new reports or claims.

**FR-19: Record Preservation**

The system shall preserve the reports, claims, and activity history of suspended students.

**FR-20: Pending Record Preservation**

The system shall preserve existing pending reports and claims when a student account is suspended.

**FR-21: Administrative Account History**

The system shall record account suspension and reactivation actions, including the responsible administrator and timestamp.

### 3.1.4 Item Reporting

**FR-22: Lost Item Report Submission**

The system shall allow verified students to submit lost-item reports.

**FR-23: Found Item Report Submission**

The system shall allow verified students to submit found-item reports.

**FR-24: Report Information**

The system shall collect the following information for each report:

- Item name.
- Category.
- Public description.
- Lost or found location.
- Date lost or found.
- Optional photograph.
- Private identifying details.
- Reporter identity and contact information from the authenticated account.

**FR-25: Category Selection**

The system shall provide the following fixed categories:

1. Electronics.
2. Documents.
3. Bags.
4. Clothing.
5. Accessories.
6. Keys.
7. Other.

**FR-26: Report Submission Status**

After submission, a report shall be assigned the status `PENDING_REVIEW`.

**FR-27: Report Approval**

The system shall allow administrators to approve pending reports.

An approved report shall become available in student listings.

**FR-28: Report Rejection**

The system shall allow administrators to reject pending reports.

Rejected reports shall not appear in public listings.

**FR-29: Report Editing**

The system shall allow students to edit their own eligible reports.

**FR-30: Report Deletion**

The system shall allow only administrators to delete reports.

**FR-31: Report Closure**

The system shall allow administrators to manually close reports.

**FR-32: Returned Report Editing Restriction**

The system shall prevent students from editing reports that have been marked as returned.

**FR-33: Report Expiration**

The system shall not automatically expire reports.

### 3.1.5 Item Browsing and Searching

**FR-34: Approved Report Listing**

The system shall display approved and active lost and found reports to verified students.

**FR-35: Item Details**

The system shall allow students to view permitted public information about an item.

**FR-36: Partial Name Search**

The system shall allow students to search reports using partial item names.

**FR-37: Category Filtering**

The system shall allow students to filter reports by category.

**FR-38: Report Type Filtering**

The system shall allow students to filter reports by Lost or Found.

**FR-39: Combined Filtering**

The system shall allow search and filters to be used together.

**FR-40: Reporter Privacy**

The system shall prevent ordinary students from viewing reporter identity and contact information.

**FR-41: Private Detail Protection**

The system shall prevent ordinary students from accessing private identifying details of reported items.

### 3.1.6 Claim Management

**FR-42: Claim Submission**

The system shall allow verified students to submit claims for approved found-item reports.

**FR-43: Claim Proof**

The system shall require written ownership proof or identifying information when a claim is submitted.

**FR-44: Claim Photograph**

The system shall allow students to upload an optional supporting photograph.

**FR-45: Claim Status**

A newly submitted claim shall be assigned the status `PENDING`.

**FR-46: Multiple Pending Claims**

The system shall allow multiple pending claims for the same found item.

**FR-47: Claim Review**

The system shall allow administrators to view and review pending claims.

**FR-48: Claim Approval**

The system shall allow administrators to approve a legitimate claim.

**FR-49: Claim Rejection**

The system shall allow administrators to reject a claim.

**FR-50: Single Approved Claim**

The system shall enforce a maximum of one approved claim per found item.

**FR-51: Other Claim Closure**

When a claim is approved, the system shall change all other pending claims for that item to `UNSUCCESSFUL`.

**FR-52: Claim Withdrawal**

The system shall allow students to withdraw their own pending claims.

**FR-53: Withdrawal Restriction**

The system shall prevent students from withdrawing claims that have already been approved or rejected.

**FR-54: Claim Privacy**

The system shall restrict access to claim proof and supporting photographs to authorized administrators.

**FR-55: Claim Status Viewing**

The system shall allow students to view the status of their own claims.

### 3.1.7 Item Return Management

**FR-56: Return Authorization**

The system shall allow only administrators to mark found items as returned.

**FR-57: Physical Handover Confirmation**

The system shall require an administrator to confirm that physical handover has occurred before marking an item as returned.

**FR-58: Return Date**

The system shall record the date and time when an item is marked as returned.

**FR-59: Responsible Administrator**

The system shall record the administrator who marked the item as returned.

**FR-60: Return Status**

After successful return, the found-item report shall receive the status `RETURNED`.

### 3.1.8 Notifications

**FR-61: In-App Notifications**

The system shall provide notifications within the application.

**FR-62: Report Decision Notification**

The system shall notify the reporting student when their report is approved or rejected.

**FR-63: Claim Decision Notification**

The system shall notify the claimant when their claim is approved or rejected.

**FR-64: Return Notification**

The system shall notify relevant students when an item is marked as returned.

**FR-65: Notification History**

The system shall allow students to view their notification history.

**FR-66: Notification Privacy**

The system shall not include private identifying details or claim evidence in notifications.

### 3.1.9 Student Dashboard

**FR-67: Student Dashboard**

The system shall provide a dashboard for verified students.

**FR-68: My Lost Reports**

The dashboard shall display the student's own lost-item reports.

**FR-69: My Found Reports**

The dashboard shall display the student's own found-item reports.

**FR-70: My Claims**

The dashboard shall display the student's submitted claims and their statuses.

**FR-71: Report Status Display**

The dashboard shall display the current status of each personal report.

**FR-72: Notification Access**

The dashboard shall provide access to the student's notifications.

### 3.1.10 Administrator Dashboard

**FR-73: Administrator Dashboard**

The system shall provide a dedicated administrator dashboard.

**FR-74: Report Statistics**

The dashboard shall display:

- Total reports.
- Pending reports.
- Active reports.
- Returned items.
- Rejected reports.

**FR-75: Claim Statistics**

The dashboard shall display the number of pending claims.

**FR-76: Report Review**

The system shall allow administrators to view, approve, and reject reports.

**FR-77: Claim Review**

The system shall allow administrators to view, approve, and reject claims.

**FR-78: Student Verification Management**

The system shall allow administrators to view and manage student verification requests.

**FR-79: Account Management**

The system shall allow administrators to suspend and reactivate student accounts.

**FR-80: Return Management**

The system shall allow administrators to mark found items as returned.

**FR-81: Administrative Activity Records**

The system shall maintain records of important administrative actions, including:

- Report deletion.
- Verification decisions.
- Account suspension.
- Account reactivation.
- Report approval and rejection.
- Claim approval and rejection.
- Item return operations.

---

## 3.2 External Interface Requirements

### 3.2.1 User Interface Requirements

The system shall provide a simple and consistent graphical user interface.

The interface shall contain:

**Student Interface**
- Sign-in page.
- Verification form.
- Home page.
- Lost and found listings.
- Item details page.
- Report submission form.
- Claim submission form.
- Student dashboard.
- Notifications page.

**Administrator Interface**
- Administrator dashboard.
- Student verification management.
- Report review page.
- Claim review page.
- Item return management.
- Administrative activity records.

Additional interface requirements:

1. Required form fields shall be clearly indicated.
2. Validation errors shall be displayed in understandable language.
3. The system shall display confirmation messages after successful operations.
4. Navigation shall be consistent.
5. The interface shall support mobile and desktop screen sizes.
6. Private information shall not be displayed in ordinary student interfaces.

### 3.2.2 Hardware Interface Requirements

The system does not require specialized hardware.

Users may access the application using:

- Desktop computers.
- Laptops.
- Smartphones.
- Tablets.

A camera may be used to capture item photographs, but it is not required.

### 3.2.3 Software Interface Requirements

The system will interact with:

| Software | Purpose |
|---|---|
| Google OAuth | User authentication |
| Supabase Auth | Authentication and session management |
| Supabase PostgreSQL | Persistent data storage |
| Supabase Storage | Item and evidence image storage |
| Node.js | Backend runtime |
| Express.js | Backend API framework |
| Web Browser | Frontend execution |
| GitHub | Version control and collaboration |

### 3.2.4 Communication Interface Requirements

The system shall communicate through HTTPS when deployed.

Frontend requests to the backend shall use HTTP-based API communication.

Authentication credentials and session information shall be handled securely.

The system shall not transmit passwords or sensitive information through unencrypted connections.

---

## 3.3 Non-Functional Requirements

### 3.3.1 Security Requirements

**NFR-01: Authentication**

The system shall require authentication before allowing access to protected functionality.

**NFR-02: Role-Based Authorization**

The system shall enforce permissions based on the user's assigned role.

**NFR-03: Student Data Isolation**

Students shall only be able to access their own restricted records.

**NFR-04: Private Information Protection**

Private item-identification details, reporter contact information, and claim evidence shall not be accessible to ordinary students.

**NFR-05: Administrator Protection**

Administrator privileges shall only be assigned through a trusted authorization process.

**NFR-06: Secret Management**

Sensitive credentials, including service-role keys, shall not be stored in frontend code or exposed to users.

**NFR-07: Database-Level Security**

Access to restricted data shall be enforced at the backend and database access-control levels, not only through frontend visibility.

**NFR-08: File Access Control**

Private claim evidence and restricted photographs shall not be publicly accessible.

**NFR-09: Input Validation**

The system shall validate user input to reduce invalid data and common security vulnerabilities.

**NFR-10: Administrative Activity Tracking**

Important administrative actions shall be recorded.

### 3.3.2 Usability Requirements

**NFR-11: Ease of Use**

The system shall provide an understandable interface for users with basic computer skills.

**NFR-12: Consistent Interface**

The system shall maintain consistent navigation, form design, and visual presentation.

**NFR-13: Error Messages**

The system shall display understandable error messages when operations fail.

**NFR-14: Form Validation**

The system shall identify missing or invalid required information before accepting form submissions.

### 3.3.3 Performance Requirements

**NFR-15: Page Loading**

Under normal operating conditions, common pages should load within a reasonable time.

**NFR-16: Search Performance**

Search and filtering operations should return results without unnecessary delay.

**NFR-17: Image Handling**

The system should process and display uploaded images efficiently.

Specific numerical performance targets will be established after the development environment and hosting limits are tested.

### 3.3.4 Reliability Requirements

**NFR-18: Data Preservation**

The system shall preserve successfully submitted reports, claims, and verification information.

**NFR-19: Consistent Status**

The system shall maintain consistent report, claim, and account statuses.

**NFR-20: Claim Integrity**

The system shall prevent more than one approved claim for the same found item, including when multiple administrators attempt approval concurrently.

### 3.3.5 Maintainability Requirements

**NFR-21: Modular Structure**

The application shall be organized into separate modules for authentication, reports, claims, notifications, and administration.

**NFR-22: Readable Code**

The source code shall use clear naming and consistent formatting.

**NFR-23: Version Control**

The project source code shall be maintained using Git and GitHub.

**NFR-24: Documentation**

Important modules, setup instructions, and database structures shall be documented.

### 3.3.6 Portability and Compatibility

**NFR-25: Browser Compatibility**

The system shall support modern versions of commonly used web browsers.

**NFR-26: Responsive Design**

The interface shall adapt to desktop, tablet, and mobile screen sizes.

**NFR-27: Platform Independence**

The application shall be accessible from supported devices without requiring users to install a dedicated application.

---

# 4. System Business Rules and Data Requirements

## 4.1 Business Rules

| Rule ID | Description |
|---|---|
| BR-01 | Only verified students and authorized administrators can access protected functionality. |
| BR-02 | The first registered user shall not automatically become an administrator. |
| BR-03 | All submitted reports require administrator approval. |
| BR-04 | Only found-item reports can receive claims. |
| BR-05 | Every claim must include written ownership proof. |
| BR-06 | Claim photographs are optional. |
| BR-07 | Only administrators can approve or reject claims. |
| BR-08 | Multiple pending claims can exist for one found item. |
| BR-09 | Only one claim can be approved for a found item. |
| BR-10 | Other pending claims become unsuccessful after one claim is approved. |
| BR-11 | Only administrators can mark found items as returned. |
| BR-12 | Private information must not be accessible to ordinary students. |
| BR-13 | Students can edit only their own eligible reports. |
| BR-14 | Only administrators can delete reports. |
| BR-15 | Reports do not expire automatically. |
| BR-16 | Students can withdraw their own pending claims. |
| BR-17 | Suspended students cannot submit new reports or claims. |
| BR-18 | Suspension preserves existing records. |
| BR-19 | Notifications are provided inside the application only. |
| BR-20 | Lost reports cannot use the found-item return process. |

## 4.2 Report Categories

The system shall use seven fixed item categories.

| Category ID | Category Name |
|---|---|
| CAT-01 | Electronics |
| CAT-02 | Documents |
| CAT-03 | Bags |
| CAT-04 | Clothing |
| CAT-05 | Accessories |
| CAT-06 | Keys |
| CAT-07 | Other |

## 4.3 Proposed Status Values

The system shall maintain separate statuses for reports, claims, and student accounts.

### 4.3.1 Report Status

| Status | Description |
|---|---|
| PENDING_REVIEW | Report submitted and waiting for administrator review |
| ACTIVE | Report approved and available in listings |
| CLAIM_PENDING | Found report has at least one pending claim |
| RETURNED | Found item physically returned |
| REJECTED | Report rejected by an administrator |
| CLOSED | Report manually closed by an administrator |

### 4.3.2 Claim Status

| Status | Description |
|---|---|
| PENDING | Claim waiting for review |
| APPROVED | Claim approved by an administrator |
| REJECTED | Claim rejected by an administrator |
| WITHDRAWN | Claim withdrawn by its student owner |
| UNSUCCESSFUL | Claim closed after another claim was approved |

### 4.3.3 Student Account Status

| Status | Description |
|---|---|
| UNVERIFIED | Student has not completed verification |
| PENDING | Verification request is waiting for review |
| VERIFIED | Student verification approved |
| REJECTED | Verification request rejected |
| SUSPENDED | Previously verified student account suspended |

### 4.3.4 Status Consistency

The report status `CLAIM_PENDING` shall be used only when a found report has at least one pending claim.

When all pending claims are withdrawn or rejected and no claim is approved, the report shall return to an active claimable state.

When one claim is approved, the remaining pending claims shall become unsuccessful.

The exact implementation of report status transitions will be defined in the design document.

---

# 5. Data Requirements

## 5.1 Main Data Entities

The system is expected to store information about the following entities:

| Entity | Description |
|---|---|
| User | Stores user identity, role, and account status |
| Verification Request | Stores student verification information |
| Item Report | Stores lost and found item information |
| Item Category | Stores available item categories |
| Claim | Stores ownership claim information |
| Claim Evidence | Stores private supporting evidence |
| Notification | Stores user notifications |
| Activity Log | Stores important administrative actions |

## 5.2 Data Privacy Classification

| Data | Classification | Access |
|---|---|---|
| Item name | Public within approved listings | Verified students |
| Category | Public within approved listings | Verified students |
| Public description | Public within approved listings | Verified students |
| Lost/found location | Public within approved listings | Verified students |
| Lost/found date | Public within approved listings | Verified students |
| Item photograph | Public within approved listings | Verified students |
| Private identifying details | Restricted | Authorized administrators |
| Reporter contact information | Restricted | Authorized administrators |
| Claim proof | Restricted | Authorized administrators |
| Claim evidence photographs | Restricted | Authorized administrators |
| Student ID | Restricted | Authorized administrators |
| Administrative activity records | Restricted | Authorized administrators |

## 5.3 Data Integrity Requirements

1. Each report shall have a unique identifier.
2. Each claim shall have a unique identifier.
3. Each user shall have a unique authenticated identity.
4. A claim must reference an existing found-item report.
5. A report must reference its submitting user.
6. A claim must reference its submitting user.
7. A found item shall not have more than one approved claim.
8. A returned report must have return information recorded.
9. Private information must be protected by access-control policies.
10. Important administrative actions must have timestamps and responsible administrator identifiers.

---

# 6. Use Case Descriptions

## 6.1 Use Case UC-01: Student Sign-In

**Primary Actor:** Student

**Precondition:** The student has a Google account.

**Main Flow:**

1. Student opens CampusFind.
2. Student selects Google sign-in.
3. System redirects the student to Google authentication.
4. Student authenticates successfully.
5. System receives the authentication result.
6. System identifies or creates the user's account.
7. System checks the user's role and account status.
8. System displays the appropriate page.

**Alternative Flow:**

- If authentication fails, the system displays an error.
- If the student is unverified, the system displays the verification page or status.
- If the account is suspended, the system denies protected access.

**Postcondition:** The user is authenticated, or access is denied.

## 6.2 Use Case UC-02: Student Verification

**Primary Actor:** Student

**Secondary Actor:** Administrator

**Precondition:** The student has signed in but is not verified.

**Main Flow:**

1. Student opens the verification form.
2. Student enters the required information.
3. Student submits the request.
4. System records the verification request.
5. Administrator reviews the submitted information.
6. Administrator approves the request.
7. System changes the account status to `VERIFIED`.
8. Student can access protected student functionality.

**Alternative Flow:**

- Administrator rejects the request.
- Student views the rejection status.
- Student corrects the information and resubmits.

**Postcondition:** The verification request has been approved or rejected.

## 6.3 Use Case UC-03: Submit Lost or Found Report

**Primary Actor:** Verified Student

**Precondition:** Student is authenticated, verified, and not suspended.

**Main Flow:**

1. Student opens the report submission page.
2. Student selects Lost or Found.
3. Student enters item information.
4. Student selects a category.
5. Student enters public and private item details in their separate fields.
6. Student optionally uploads an item photograph.
7. Student submits the report.
8. System validates the information.
9. System stores the report with `PENDING_REVIEW` status.
10. Administrator can review the report.

**Alternative Flow:**

- If required information is missing, the system displays validation errors.
- If an image upload fails, the system informs the student.

**Postcondition:** A report is stored and awaits administrator review.

## 6.4 Use Case UC-04: Approve or Reject Report

**Primary Actor:** Administrator

**Precondition:** A report is pending review.

**Main Flow:**

1. Administrator opens the report review page.
2. System displays pending reports.
3. Administrator selects a report.
4. Administrator reviews its information.
5. Administrator approves or rejects it.
6. System updates the report status.
7. System notifies the reporting student.
8. System records the administrative action.

**Postcondition:** The report has an updated review status.

## 6.5 Use Case UC-05: Search and Browse Reports

**Primary Actor:** Verified Student

**Precondition:** Student is authenticated and verified.

**Main Flow:**

1. Student opens the listings page.
2. System displays approved active reports.
3. Student enters an item name or partial name.
4. Student selects optional category and report-type filters.
5. System processes the search and filters.
6. System displays matching reports.
7. Student opens a report to view its public details.

**Postcondition:** Matching approved reports are displayed.

## 6.6 Use Case UC-06: Submit Ownership Claim

**Primary Actor:** Verified Student

**Precondition:**

- Student is authenticated, verified, and not suspended.
- A claimable found-item report exists.
- No claim has already been approved for the item.

**Main Flow:**

1. Student opens a found-item report.
2. Student selects the claim option.
3. Student enters written ownership proof.
4. Student optionally uploads supporting evidence.
5. Student submits the claim.
6. System validates the claim.
7. System stores the claim with `PENDING` status.
8. System marks the report as having a pending claim when appropriate.
9. Administrator can review the claim.

**Alternative Flow:**

- If required proof is missing, the system rejects the submission and displays an error.
- If another claim has already been approved, the system prevents new claims.

**Postcondition:** A pending claim is stored.

## 6.7 Use Case UC-07: Review Claims

**Primary Actor:** Administrator

**Precondition:** One or more claims are pending for a found item.

**Main Flow:**

1. Administrator opens the claim review page.
2. System displays pending claims.
3. Administrator selects a found item.
4. Administrator reviews its claims and private evidence.
5. Administrator selects the legitimate claimant.
6. Administrator approves one claim.
7. System marks the selected claim as `APPROVED`.
8. System marks other pending claims for the same item as `UNSUCCESSFUL`.
9. System records the decision.
10. System notifies the relevant students.

**Alternative Flow:**

- Administrator rejects a claim.
- If no claims remain pending or approved, the found item becomes available for new claims again.

**Postcondition:** Claim statuses are updated consistently.

## 6.8 Use Case UC-08: Withdraw Pending Claim

**Primary Actor:** Verified Student

**Precondition:** The student owns a claim with `PENDING` status.

**Main Flow:**

1. Student opens the personal claims page.
2. Student selects a pending claim.
3. Student selects withdraw.
4. System confirms the operation.
5. Student confirms withdrawal.
6. System changes the claim status to `WITHDRAWN`.
7. System updates the associated report's claim state if necessary.

**Alternative Flow:**

- If the claim is no longer pending, the system prevents withdrawal.

**Postcondition:** The claim is withdrawn.

## 6.9 Use Case UC-09: Mark Item as Returned

**Primary Actor:** Administrator

**Precondition:**

- The found item has an approved claim.
- Physical handover has occurred.

**Main Flow:**

1. Administrator opens the approved claim.
2. Administrator confirms physical handover.
3. Administrator selects the return operation.
4. System records the return date and administrator identity.
5. System changes the report status to `RETURNED`.
6. System notifies relevant students.
7. System records the administrative action.

**Postcondition:** The item is recorded as returned.

## 6.10 Use Case UC-10: Suspend Student Account

**Primary Actor:** Administrator

**Precondition:** Student account is verified and active.

**Main Flow:**

1. Administrator opens student account management.
2. Administrator selects a student.
3. Administrator selects suspend.
4. System confirms the operation.
5. System changes the account status to `SUSPENDED`.
6. System blocks protected student functionality.
7. System preserves existing reports and claims.
8. System records the administrative action.

**Postcondition:** The student's account is suspended.

## 6.11 Use Case UC-11: View Student Dashboard

**Primary Actor:** Verified Student

**Precondition:** Student is authenticated, verified, and not suspended.

**Main Flow:**

1. Student opens the dashboard.
2. System retrieves the student's own reports.
3. System retrieves the student's own claims.
4. System retrieves the student's notifications.
5. System displays the information.

**Postcondition:** The student can view personal records.

---

# 7. Requirements Traceability

The following table connects the major user requirements to their corresponding functional requirements.

| User Requirement | Related SRS Requirements |
|---|---|
| UR-01 to UR-02 | FR-01 to FR-06 |
| UR-03 to UR-11 | FR-02 to FR-15 |
| UR-12 to UR-17 | FR-16 to FR-21 |
| UR-18 to UR-28 | FR-22 to FR-33 |
| UR-29 to UR-35 | FR-34 to FR-41 |
| UR-36 to UR-47 | FR-42 to FR-55 |
| UR-48 to UR-51 | FR-56 to FR-60 |
| UR-52 to UR-57 | FR-61 to FR-66 |
| UR-58 to UR-62 | FR-67 to FR-72 |
| UR-63 to UR-70 | FR-73 to FR-81 |

The traceability table will be updated if requirements change.

---

# 8. Acceptance Criteria

The system shall be accepted when the following major conditions are satisfied:

1. Users can sign in using Google.
2. Unverified students cannot access protected student functionality.
3. Administrators can approve and reject student verification requests.
4. Rejected students can resubmit corrected verification information.
5. Administrators can suspend and reactivate student accounts.
6. Verified students can submit lost and found reports.
7. Submitted reports remain hidden until approved.
8. Students can browse, search, and filter approved reports.
9. Students can submit ownership claims for found items.
10. Administrators can review competing claims.
11. The system prevents more than one approved claim for a found item.
12. Students can withdraw their pending claims.
13. Administrators can record physical item returns.
14. Students can view their own reports, claims, and notifications.
15. Private item details and ownership evidence are protected.
16. Important administrative actions are recorded.

---

# 9. Requirements Prioritization

The following prioritization will guide implementation.

| Priority | Meaning |
|---|---|
| P1 – Critical | Required for the core application to function |
| P2 – Important | Important for complete system operation |
| P3 – Optional | Can be simplified or postponed if time is limited |

| Feature | Priority |
|---|---|
| Google sign-in | P1 |
| Student verification | P1 |
| Role-based access | P1 |
| Lost and found reporting | P1 |
| Report approval | P1 |
| Item browsing | P1 |
| Search and filtering | P1 |
| Claim submission | P1 |
| Claim review | P1 |
| Private evidence protection | P1 |
| Item return management | P1 |
| Student dashboard | P1 |
| Administrator dashboard | P1 |
| In-app notifications | P2 |
| Account suspension | P2 |
| Administrative activity history | P2 |
| Optional photographs | P2 |
| Advanced dashboard statistics | P3 |

The team should implement all critical requirements before optional improvements.

---

# 10. Conclusion

This Software Requirements Specification defines the functional and non-functional requirements of CampusFind.

It describes the overall system, users, operating environment, interfaces, business rules, data requirements, use cases, security expectations, and acceptance criteria.

The document will serve as the basis for the next Waterfall phase: system and database design.

**Document Status:** Draft – Awaiting review and approval.