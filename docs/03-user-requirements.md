# CampusFind
## User Requirements (UR) Document

**Project:** CampusFind – Campus Lost and Found Management System  
**Course:** Software Engineering  
**Course Code:** CSE-3102 (as stated in the provided syllabus)  
**Document Version:** 1.0 – Draft  
**Prepared by:** CampusFind Project Team  
**Development Methodology:** Waterfall Model

---

## 1. Introduction

### 1.1 Purpose

This document describes the user requirements for CampusFind, a web-based lost-and-found management system designed for a college community.

It defines the system's expected features, users, permissions, business rules, and quality expectations. It will serve as the foundation for the Software Requirements Specification (SRS), system design, implementation, and testing.

### 1.2 Project Overview

CampusFind will allow college students to report lost and found belongings, browse approved reports, submit claims for found items, and track their reports and claims.

Authorized administrators will manage student verification, review reports and claims, and coordinate the return of found items.

The system aims to replace an informal or manual lost-and-found process with a centralized and organized platform.

### 1.3 Project Objectives

1. Provide a centralized platform for reporting lost and found items.
2. Help students locate potentially lost belongings.
3. Provide a controlled process for claiming found items.
4. Prevent unauthorized people from accessing the system.
5. Protect private item-identification information.
6. Allow administrators to manage reports, claims, and item returns.
7. Maintain a history of important system activities.

### 1.4 Scope

**Included in the project:**

- Google sign-in.
- Manual student eligibility verification.
- Student account suspension and reactivation.
- Lost and found item reporting.
- Optional item photographs.
- Public browsing of approved reports.
- Item-name search and category filtering.
- Claim submission with written proof.
- Optional claim evidence photographs.
- Student dashboards and notifications.
- Administrator dashboard.
- Report and claim review.
- Item return management.
- Administrative activity records.

**Excluded from the project:**

- Online payments.
- Delivery or courier services.
- Automatic item-return scheduling.
- Email and SMS notifications.
- Automatic report expiration.
- Public registration without student verification.
- Automatic ownership verification using artificial intelligence.
- Direct student-to-student contact functionality.

---

## 2. Stakeholders and User Classes

### 2.1 Primary Stakeholders

| Stakeholder | Responsibility |
|---|---|
| College students | Report items, browse listings, submit claims |
| Authorized administrators | Verify students and manage reports and claims |
| College authority | Select and authorize administrators |
| Project development team | Analyze, design, develop, and test the system |
| Course instructor | Evaluate the project against course requirements |

### 2.2 User Classes

**A. Student**

A student is a member of the college who has completed the required verification process.

Students can:
- View approved lost and found reports.
- Submit lost and found reports.
- Edit their eligible reports.
- Submit claims for found items.
- Withdraw pending claims.
- View their own reports and claims.
- Receive and view in-app notifications.

**B. Administrator**

An administrator is a person authorized by the college authority to manage the system.

Administrators can:
- Verify student accounts.
- Suspend and reactivate student accounts.
- Review, approve, or reject reports.
- Review, approve, or reject claims.
- Mark found items as returned.
- View restricted information required for administrative duties.
- Delete reports.
- Review administrative activity records.

---

## 3. User Requirements

### 3.1 Authentication and Student Verification

**UR-01: Google Sign-In**

The system shall allow users to sign in using their Google accounts.

**UR-02: Student Eligibility**

Only college students whose eligibility has been approved and authorized administrators may use protected system functionality.

**UR-03: Initial Account State**

A newly signed-in student shall have an unverified account and shall not be able to use protected student functionality.

**UR-04: Verification Request**

An unverified student shall be able to submit a student verification request.

**UR-05: Verification Information**

The verification form shall collect:

- Full name (required).
- College student ID (required).
- Department (required).
- Academic year or semester (required).
- Google email address (automatically obtained).
- Profile photograph (optional).

**UR-06: Verification Review**

An administrator shall review submitted verification information against college records.

**UR-07: Verification Approval**

An administrator shall be able to approve a verification request. An approved student shall receive access to student functionality.

**UR-08: Verification Rejection**

An administrator shall be able to reject a verification request.

**UR-09: Rejected Verification Resubmission**

A student whose verification request has been rejected shall be able to correct the information and submit another request.

**UR-10: Verification Status**

Students shall be able to view their verification status.

**UR-11: Administrator Authorization**

Administrator accounts shall be authorized by the college authority. The first registered user shall not automatically become an administrator.

### 3.2 Account Management

**UR-12: Account Suspension**

An administrator shall be able to suspend a verified student's account.

**UR-13: Account Reactivation**

An administrator shall be able to reactivate a suspended student's account.

**UR-14: Suspension Restrictions**

A suspended student shall immediately lose access to protected student functionality and shall not be able to submit new reports or claims.

**UR-15: Record Preservation**

Suspension shall not delete or modify the student's existing reports, claims, or activity history.

**UR-16: Pending Records During Suspension**

Existing pending reports and claims shall remain unchanged until an administrator reviews them.

**UR-17: Administrative History**

Account suspension and reactivation actions shall be recorded.

### 3.3 Item Reporting

**UR-18: Lost Item Reporting**

Verified students shall be able to submit reports for items they have lost.

**UR-19: Found Item Reporting**

Verified students shall be able to submit reports for items they have found.

**UR-20: Report Information**

Each item report shall contain:

- Item name (required).
- Category (required).
- Public description (required).
- Lost or found location (required).
- Date lost or found (required).
- Photograph (optional).
- Private identifying details (required).
- Reporter contact information (automatically obtained and restricted).

**UR-21: Fixed Categories**

The system shall provide the following seven categories:

1. Electronics
2. Documents
3. Bags
4. Clothing
5. Accessories
6. Keys
7. Other

**UR-22: Report Review**

Every submitted report shall require administrator approval before appearing in public listings.

**UR-23: Report Rejection**

An administrator shall be able to reject a submitted report.

**UR-24: Report Editing**

Students shall be able to edit their own eligible reports.

**UR-25: Report Deletion**

Only administrators shall be allowed to delete reports.

**UR-26: Returned Report Restrictions**

Students shall not be allowed to edit reports that have been marked as returned.

**UR-27: Report Closure**

An administrator shall be able to manually close a report when it is no longer relevant or needs to be removed from active listings.

**UR-28: Report Expiration**

Reports shall not expire automatically. They shall remain until an administrator takes an appropriate action.

### 3.4 Browsing and Searching

**UR-29: Public Listings**

Verified students shall be able to browse approved lost and found reports.

**UR-30: Item Details**

Students shall be able to open a listing to view its permitted public details.

**UR-31: Search**

The system shall allow students to search for items using partial item names.

**UR-32: Category Filtering**

Students shall be able to filter reports by category.

**UR-33: Report Type Filtering**

Students shall be able to filter reports by Lost or Found.

**UR-34: Listing Visibility**

Only approved and active reports shall appear in public listings.

**UR-35: Reporter Privacy**

The identity and contact information of the person who submitted a report shall not be visible to ordinary students.

### 3.5 Claim Management

**UR-36: Claim Eligibility**

Students shall only be able to submit claims for found-item reports.

**UR-37: Claim Proof**

A claim shall require written ownership proof or identifying information.

**UR-38: Optional Evidence**

Students shall be able to attach an optional supporting photograph to a claim.

**UR-39: Claim Privacy**

Claim proof and supporting photographs shall only be accessible to authorized administrators.

**UR-40: Multiple Pending Claims**

The system shall allow multiple students to submit pending claims for the same found item.

**UR-41: Administrator Claim Review**

Only administrators shall approve or reject claims.

**UR-42: Claim Selection**

An administrator shall review competing claims and select the legitimate owner.

**UR-43: Single Approved Claim**

Only one claim shall be approved for a particular found item.

**UR-44: Other Pending Claims**

When a claim is approved, all other pending claims for that item shall be closed as unsuccessful.

**UR-45: Claim Withdrawal**

A student shall be able to withdraw their own pending claim.

**UR-46: Withdrawal Restrictions**

A student shall not be able to withdraw a claim after it has been approved or rejected.

**UR-47: Claim Status**

Students shall be able to view the status of their own claims.

### 3.6 Item Return Management

**UR-48: Return Authorization**

Only administrators shall be allowed to mark a found item as returned.

**UR-49: Physical Handover**

An item shall be marked as returned after the administrator confirms the physical handover to the approved claimant.

**UR-50: Return Information**

The system shall record the return date and the administrator responsible for marking the item as returned.

**UR-51: Return Notification**

The relevant student or students shall receive an in-app notification when an item is marked as returned.

### 3.7 Notifications

**UR-52: Notification Method**

The system shall provide in-app notifications only. Email and SMS notifications are excluded.

**UR-53: Report Notifications**

Students shall receive notifications when their reports are approved or rejected.

**UR-54: Claim Notifications**

Students shall receive notifications when their claims are approved or rejected.

**UR-55: Return Notifications**

Relevant students shall receive notifications when an item is marked as returned.

**UR-56: Notification History**

Students shall be able to view their notification history.

**UR-57: Notification Privacy**

Notifications shall not expose private ownership evidence, identifying details, or restricted contact information.

### 3.8 Student Dashboard

**UR-58: Personal Dashboard**

Each verified student shall have a personal dashboard.

**UR-59: Report Overview**

The dashboard shall display the student's own lost and found reports.

**UR-60: Claim Overview**

The dashboard shall display the student's own submitted claims and their statuses.

**UR-61: Report Status**

Students shall be able to track the status of their reports.

**UR-62: Notification Access**

Students shall be able to access their in-app notifications from the dashboard.

### 3.9 Administrator Dashboard

**UR-63: Administrator Dashboard**

The system shall provide a dedicated administrator dashboard.

**UR-64: Dashboard Statistics**

The dashboard shall display:

- Total reports.
- Pending reports.
- Active reports.
- Pending claims.
- Returned items.
- Rejected reports.

**UR-65: Report Management**

Administrators shall be able to view submitted reports and approve or reject them.

**UR-66: Claim Management**

Administrators shall be able to view submitted claims and approve or reject them.

**UR-67: Student Verification Management**

Administrators shall be able to review, approve, and reject student verification requests.

**UR-68: Account Management**

Administrators shall be able to suspend and reactivate student accounts.

**UR-69: Return Management**

Administrators shall be able to mark found items as returned after physical handover.

**UR-70: Administrative Records**

Important administrative actions, including report deletion, account suspension, account reactivation, claim decisions, and item returns, shall be recorded.

---

## 4. Business Rules

The following rules define how CampusFind must operate.

| Rule ID | Business Rule |
|---|---|
| BR-01 | Only verified students and authorized administrators may access protected functionality. |
| BR-02 | Administrator privileges must be assigned through an authorized process. |
| BR-03 | All reports require administrator approval before public visibility. |
| BR-04 | Only found-item reports may receive claims. |
| BR-05 | A claim must contain written ownership proof. |
| BR-06 | Supporting claim photographs are optional. |
| BR-07 | Only administrators may approve or reject claims. |
| BR-08 | Multiple pending claims may exist for one found item. |
| BR-09 | Only one claim may be approved for a found item. |
| BR-10 | Other pending claims become unsuccessful after one claim is approved. |
| BR-11 | Only administrators may mark items as returned. |
| BR-12 | Private identifying information and claim evidence must not be visible to ordinary students. |
| BR-13 | Students may edit only their own eligible reports. |
| BR-14 | Only administrators may delete reports. |
| BR-15 | Reports do not expire automatically. |
| BR-16 | Students may withdraw their own pending claims. |
| BR-17 | Suspended students cannot submit new reports or claims. |
| BR-18 | Suspension does not delete existing student records. |
| BR-19 | All notifications are delivered inside the application. |
| BR-20 | A lost-item report cannot be marked as returned through the found-item return process. |

---

## 5. Information Privacy Requirements

CampusFind must distinguish between public information and restricted information.

### 5.1 Public Information

The following information may be visible to verified students when a report is approved:

- Item name.
- Category.
- Public description.
- Lost or found location.
- Lost or found date.
- Optional item photograph.

### 5.2 Restricted Information

The following information must not be visible to ordinary students:

- Private identifying details.
- Reporter identity.
- Reporter contact information.
- Claim ownership proof.
- Claim evidence photographs.
- Student verification documents and information.

Authorized administrators may access restricted information when required for their duties.

**Important:** Private information must be protected at the data-access level. Hiding a field from the webpage is not sufficient.

---

## 6. Proposed Status Definitions

The system should distinguish report statuses from claim statuses. They represent different processes and should not be mixed.

### 6.1 Report Statuses

| Status | Meaning |
|---|---|
| Pending Review | Submitted and awaiting administrator review |
| Active | Approved and available in listings |
| Claim Pending | A found item has at least one pending claim |
| Returned | Found item has been physically handed over |
| Rejected | Administrator rejected the report |
| Closed | Administrator manually closed the report |

### 6.2 Claim Statuses

| Status | Meaning |
|---|---|
| Pending | Awaiting administrator review |
| Approved | Administrator selected this claimant |
| Rejected | Administrator rejected the claim |
| Withdrawn | Student withdrew the pending claim |
| Unsuccessful | Another claim for the same item was approved |

### 6.3 Verification Statuses

| Status | Meaning |
|---|---|
| Unverified | Student has not submitted a verification request |
| Pending | Verification request is awaiting review |
| Verified | Administrator approved the student |
| Rejected | Administrator rejected the request |
| Suspended | Previously verified account has been suspended |

These status definitions are proposed for the SRS and require consistency checks during system design.

---

## 7. Non-Functional User Expectations

The system should satisfy the following quality expectations.

### 7.1 Security

- Users must not access functionality beyond their assigned permissions.
- Students must only access their own private records.
- Claim evidence and private item details must be protected.
- Administrator privileges must not be available to ordinary students.
- Sensitive information must not be exposed through public listings or notifications.

### 7.2 Usability

- The interface should be simple and understandable for college students.
- Forms should clearly identify required fields.
- The system should display understandable success and error messages.
- Navigation should be consistent across the application.
- The administrator dashboard should make pending tasks easy to identify.

### 7.3 Reliability

- The system should preserve submitted reports and claims.
- Important actions should not silently fail.
- Report and claim statuses should remain consistent.
- The system should prevent more than one approved claim for the same found item.

### 7.4 Performance

- Common pages and listings should load within a reasonable time under normal college usage.
- Search and category filtering should provide results without unnecessary delay.
- Images should be handled efficiently.

### 7.5 Maintainability

- The system should be organized into understandable modules.
- Code should be readable and documented.
- Database structures should support future maintenance.
- The project should be maintained using version control.

### 7.6 Compatibility

- The application should work on modern desktop and mobile web browsers.
- The interface should adapt to different screen sizes.

---

## 8. Constraints

1. The project is being developed by a team of three students.
2. The development period is less than two weeks.
3. The project must follow the Waterfall software development model.
4. The project must use free tools and services.
5. No payment method or paid subscription should be required.
6. The implementation should align with the course syllabus.
7. The selected technology stack is:
   - Frontend: HTML, CSS, JavaScript.
   - Backend: Node.js and Express.
   - Database: Supabase PostgreSQL.
   - Authentication: Supabase Auth with Google sign-in.
   - File storage: Supabase Storage.
   - Version control: GitHub.
   - Deployment: Vercel, subject to free-tier and hosting compatibility verification.

---

## 9. Assumptions and Items Requiring Validation

The following details need confirmation during SRS preparation and system design.

1. The college will provide an authorized process for selecting initial administrators.
2. Administrators will have access to the college records required for student verification.
3. Google sign-in will not itself prove college enrollment; manual verification will determine eligibility.
4. Public descriptions and private identifying details will be stored separately.
5. Lost reports will use manual closure rather than the found-item return process.
6. A report with pending claims will have editing restrictions to prevent changes that could affect claim decisions.
7. Account suspension will block student functionality while preserving records.
8. Administrative actions will be recorded with the responsible administrator and relevant timestamps.
9. Free hosting and database service limits will be checked before deployment.

---

## 10. User Acceptance Expectations

The system will be considered to satisfy the major user requirements when the following scenarios work correctly:

1. A student can sign in using Google and submit a verification request.
2. An administrator can approve or reject the verification request.
3. A rejected student can correct and resubmit the request.
4. A verified student can submit lost and found reports.
5. Reports remain hidden from public listings until approved.
6. Verified students can browse, search, and filter approved reports.
7. Students can submit claims for found items with written proof.
8. Administrators can review multiple claims for one found item and approve only one.
9. Students can view their own reports, claims, and notifications.
10. Administrators can suspend and reactivate student accounts.
11. Suspended students cannot submit new reports or claims.
12. Administrators can mark found items as returned after physical handover.
13. Private information and claim evidence remain inaccessible to ordinary students.
14. Important administrative actions are recorded.

---

## 11. Conclusion

This document establishes the user-level requirements for CampusFind.

It defines the expected functionality, user permissions, business rules, privacy expectations, constraints, and acceptance expectations.

The document will be used as the basis for preparing the IEEE 830-style Software Requirements Specification and subsequent system design documentation.

**Document Status:** Draft – Awaiting team review and approval.