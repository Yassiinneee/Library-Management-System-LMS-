// Import required classes
const Book = require("./Book");
const Member = require("./Member");
const Library = require("./Library");

// Create library object
const library = new Library();

// Create a book object
const book1 = new Book(
    1,
    "Clean Code",
    "Robert Martin",
    "123456"
);

// Create a member object
const member1 = new Member(
    101,
    "Yassine"
);

// Add book to library
library.addBook(book1);

// Register member in library
library.registerMember(member1);

// Borrow book demonstration
console.log("===== BORROW BOOK =====");

// Member borrows the book
member1.borrowBook(book1);

// Display current status
console.log("Current Status:", book1.status);

// Return book demonstration
console.log("===== RETURN BOOK =====");

// Member returns the book
member1.returnBook(book1);

// Display updated status
console.log("Current Status:", book1.status);