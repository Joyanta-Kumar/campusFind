# CampusFind – Project Management Plan

## 1. Introduction

This document describes how the CampusFind project will be organized, scheduled, monitored, and managed.

The project is being developed by a team of three students as part of the Software Engineering course.

The project will follow the Waterfall development model and will be completed within the available academic project period.

## 2. Project Organization

### 2.1 Team Structure

| Role | Assigned Member | Responsibilities |
|---|---|---|
| Project Coordinator and Frontend Developer | [Student 1 name] | Coordinate tasks, maintain documentation, develop frontend |
| Backend Developer | [Student 2 name] | Develop backend APIs, authentication, and business logic |
| Database and Testing Lead | [Student 3 name] | Design database, prepare tests, support deployment |

All members are responsible for reviewing requirements, participating in design, integrating their work, and preparing the final presentation.

### 2.2 Communication

The team will use:

- GitHub for source-code management and collaboration.
- Shared project documents for requirements and design.
- Regular team discussions to review progress and problems.
- GitHub commits to track code changes.

Each member should communicate blockers as soon as they occur.

## 3. Development Methodology

The project will follow the Waterfall Model.

The phases are:

1. Requirements analysis.
2. SRS preparation.
3. System design.
4. Implementation.
5. Testing.
6. Deployment.
7. Maintenance and final documentation.

The team will complete and review each phase before proceeding to the next phase.

Changes to approved requirements must be documented before implementation.

## 4. Work Breakdown Structure

| WBS ID | Activity | Expected Output |
|---|---|---|
| 1.0 | Project initiation | Project proposal |
| 1.1 | Identify project problem and objectives | Problem statement and objectives |
| 1.2 | Identify stakeholders | Stakeholder list |
| 2.0 | Requirements analysis | User Requirements document |
| 2.1 | Gather user requirements | Requirement list |
| 2.2 | Analyze business rules | Business rules |
| 2.3 | Prepare SRS | IEEE 830-style SRS |
| 3.0 | System design | Design document |
| 3.1 | Architecture design | Architecture diagram |
| 3.2 | Database design | ER diagram and schema |
| 3.3 | Interface design | UI wireframes |
| 3.4 | Process design | UML and data-flow diagrams |
| 4.0 | Implementation | Working application |
| 4.1 | Frontend development | Student and admin interfaces |
| 4.2 | Backend development | API and business logic |
| 4.3 | Database implementation | Database tables and policies |
| 4.4 | Integration | Integrated application |
| 5.0 | Testing | Test documents and results |
| 5.1 | Unit testing | Unit test results |
| 5.2 | Integration testing | Integration test results |
| 5.3 | System testing | System test results |
| 5.4 | User acceptance testing | Acceptance test results |
| 6.0 | Deployment | Deployed application |
| 7.0 | Final documentation | Final report and user manual |
| 8.0 | Presentation | Final presentation |

## 5. Project Schedule

The following is a proposed 14-day schedule. The team should adjust it if the actual submission deadline differs.

| Day | Activity | Deliverable |
|---|---|---|
| 1 | Project proposal and stakeholder identification | Proposal |
| 2 | Requirements gathering and analysis | UR document |
| 3 | SRS preparation and review | SRS |
| 4 | Architecture and process design | Architecture and process diagrams |
| 5 | Database and interface design | ERD, schema, wireframes |
| 6 | Project setup and database implementation | Initial database |
| 7 | Authentication and verification | Working authentication |
| 8 | Reporting and browsing features | Reporting module |
| 9 | Claims and administrator features | Claim-management module |
| 10 | Notifications and integration | Integrated MVP |
| 11 | Unit and integration testing | Test results |
| 12 | System testing and corrections | Test report |
| 13 | Deployment and documentation | Deployed application and manual |
| 14 | Final report and presentation preparation | Final submission materials |

**Schedule note:** This schedule is an initial plan, not a guarantee. The team should prioritize a working minimum viable product before adding optional improvements.

## 6. Effort Estimation

The project will use a simple person-day estimation method.

One person-day represents approximately one working day of effort by one team member.

| Phase | Estimated Team Effort |
|---|---:|
| Requirements and documentation | 5 person-days |
| System design | 4 person-days |
| Database and project setup | 3 person-days |
| Implementation | 10 person-days |
| Testing and corrections | 5 person-days |
| Deployment and final documentation | 3 person-days |
| **Total** | **30 person-days** |

These values are preliminary estimates and should be updated as the team gains experience with the technologies.

## 7. Risk Management

### 7.1 Risk Identification and Mitigation

| Risk ID | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Limited programming experience | High | High | Use simple technologies and divide tasks clearly |
| R-02 | Project deadline is too short | High | High | Prioritize essential features and avoid unnecessary additions |
| R-03 | Authentication integration problems | Medium | High | Test Google authentication early |
| R-04 | Database design errors | Medium | High | Review ERD and constraints before implementation |
| R-05 | Private information exposure | Medium | High | Apply database-level access controls and test permissions |
| R-06 | Multiple claims cause inconsistent item status | Medium | High | Enforce one approved claim per found item |
| R-07 | Deployment platform limitations | Medium | Medium | Verify free-tier and hosting compatibility early |
| R-08 | Team integration conflicts | Medium | Medium | Use Git branches and regular integration |
| R-09 | Unexpected bugs | High | Medium | Test each module before integration |
| R-10 | Loss of source code or documentation | Low | High | Push changes to GitHub regularly |

### 7.2 Risk Monitoring

The team will review risks during regular progress discussions.

If a risk occurs, the team will:

1. Identify the affected work.
2. Estimate its impact on the schedule and project.
3. Select a mitigation action.
4. Assign responsibility.
5. Record the outcome.

## 8. Quality Management

The team will maintain quality through:

- Reviewing requirements before implementation.
- Reviewing database design before creating tables.
- Writing understandable and maintainable code.
- Testing individual modules.
- Testing integration between modules.
- Checking access permissions for students and administrators.
- Testing private-data protection.
- Recording defects and corrections.
- Performing user acceptance testing.

## 9. Project Monitoring and Control

Project progress will be monitored using:

- Completion of scheduled activities.
- GitHub commit history.
- Review of project documents.
- Test results.
- Identified and unresolved defects.

If an activity falls behind schedule, the team will prioritize essential functionality and revise lower-priority work.

## 10. Change Management

After requirements are approved, any requested change must be recorded.

The team will evaluate:

1. What requirement is changing?
2. Why is the change necessary?
3. Which design components are affected?
4. How much additional effort is required?
5. Does the change affect the deadline?

Only necessary changes should be accepted during the short development period.

## 11. Project Completion Criteria

The project will be considered complete when:

- Required documentation has been prepared.
- The main student and administrator workflows function.
- Authentication and student verification work.
- Reports can be submitted and reviewed.
- Claims can be submitted and reviewed.
- Item returns can be recorded.
- Access controls protect private information.
- Main test cases have been executed.
- Deployment has been completed or documented with any limitations.
- The final report and presentation are ready.

## 12. Conclusion

This project management plan establishes the team's responsibilities, work breakdown, schedule, effort estimates, risk-management approach, and quality-management activities.

It will guide the team throughout the development of CampusFind.