# Library Management System (LMS)

## Overview

The Library Management System (LMS) is a simplified Object-Oriented Analysis (OOA) and Design project developed using JavaScript. The project demonstrates the complete software engineering process, including requirement analysis, architectural design, UML modeling, object-oriented analysis, and basic implementation.

The system is designed to manage library operations such as maintaining books, registering members, issuing books, returning books, and tracking transactions. The primary goal of this project is to transform business requirements into a well-structured software model before implementation.

---

# Project Objectives

The main objectives of this project are:

* Apply Object-Oriented Analysis (OOA) principles.
* Design a maintainable and scalable software architecture.
* Model real-world entities using classes and relationships.
* Create UML diagrams to visualize system structure and behavior.
* Implement core functionalities using JavaScript.
* Demonstrate the transition from analysis and design to implementation.

---

# Features

### Book Management

* Add new books
* Search books
* Update book information
* Remove books
* Track book availability

### Member Management

* Register new members
* Manage member information
* View borrowed books

### Borrowing Management

* Issue books
* Return books
* Validate availability
* Update book status

### Transaction Management

* Record borrowing transactions
* Record returning transactions
* Track transaction history

---

# System Actors

## Librarian

The librarian is responsible for administrative operations:

* Add Book
* Update Book
* Delete Book
* Register Member
* Issue Book
* Return Book
* View Transactions

## Member

The member is responsible for:

* Search Book
* Borrow Book
* Return Book
* View Borrowed Books

---

# Project Structure

```text
LibraryManagementSystem/
│
├── Book.js
├── Member.js
├── Library.js
├── app.js
│
├── diagrams/
│   ├── ClassDiagram.png
│   ├── UseCaseDiagram.png
│   ├── SequenceBorrow.png
│   ├── SequenceReturn.png
│   └── StateDiagram.png
│
├── docs/
│   └── Final_Report.pdf
│
├── README.md
│
└── package.json
```

---

# Object-Oriented Analysis (OOA)

## Main Classes

### Book

Represents a library book.

Attributes:

* bookId
* title
* author
* isbn
* status

Methods:

* borrow()
* returnBook()

### Member

Represents a library member.

Attributes:

* memberId
* name
* borrowedBooks

Methods:

* borrowBook()
* returnBook()

### Librarian

Represents a librarian.

Attributes:

* librarianId
* name

Methods:

* addBook()
* removeBook()
* registerMember()

### Transaction

Represents borrowing and returning operations.

Attributes:

* transactionId
* borrowDate
* returnDate
* status

Methods:

* createTransaction()
* closeTransaction()

### Library

Central system manager.

Attributes:

* books
* members
* transactions

Methods:

* addBook()
* registerMember()
* searchBook()
* issueBook()
* returnBook()

---

# System Architecture

The project follows a layered architecture:

```text
+----------------------+
| Presentation Layer   |
+----------+-----------+
           |
           v
+----------------------+
| Business Logic Layer |
+----------+-----------+
           |
           v
+----------------------+
| Data Access Layer    |
+----------+-----------+
           |
           v
+----------------------+
| Database Layer       |
+----------------------+
```

### Benefits

* Separation of Concerns
* Easy Maintenance
* Scalability
* Improved Testability

---

# UML Diagrams

The project includes:

1. Use Case Diagram
2. Class Diagram
3. Sequence Diagram (Borrow Book)
4. Sequence Diagram (Return Book)
5. State Diagram (Book Lifecycle)
6. Entity Relationship Diagram (ERD)

These diagrams should be created using:

* Draw.io
* Lucidchart
* StarUML
* Visual Paradigm

---

# Installation

## Prerequisites

* Node.js
* Visual Studio Code

Verify installation:

```bash
node -v
npm -v
```

---

## Clone the Repository

```bash
git clone https://github.com/your-username/library-management-system.git
```

Move to project directory:

```bash
cd library-management-system
```

---

## Initialize Project

```bash
npm init -y
```

---

# Running the Application

Execute:

```bash
node app.js
```

Expected Output:

```text
===== BORROW BOOK =====
Clean Code borrowed
Current Status: Issued

===== RETURN BOOK =====
Clean Code returned
Current Status: Available
```

---

# Example Code

```javascript
const library = new Library();

const book = new Book(
    1,
    "Clean Code",
    "Robert Martin",
    "123456"
);

const member = new Member(
    101,
    "Yassine"
);

library.addBook(book);
library.registerMember(member);

member.borrowBook(book);
member.returnBook(book);
```

---

# Future Enhancements

Potential improvements include:

* Database integration (MongoDB, MySQL)
* Authentication and authorization
* Fine management system
* Reservation system
* REST API development
* Web-based user interface
* Docker deployment
* Cloud deployment (AWS, Azure)

---

# Technologies Used

* JavaScript (ES6)
* Node.js
* Object-Oriented Programming (OOP)
* UML Modeling
* Software Engineering Principles

---

# Learning Outcomes

Through this project, students will learn:

* Requirement Analysis
* Software Architecture Design
* Object-Oriented Analysis (OOA)
* UML Modeling
* JavaScript Class Design
* Layered Application Architecture
* System Behavioral Modeling

---

# Author

Student: Yassine Kalthoum

Course: Software Engineering / Object-Oriented Analysis

Project: Library Management System (LMS)

Academic Year: 2025 - 2026

---

# License

This project is developed for educational and academic purposes only.
