// Book class represents a library book
class Book {

    // Constructor initializes book properties
    constructor(bookId, title, author, isbn) {
        this.bookId = bookId;     // Unique book identifier
        this.title = title;       // Book title
        this.author = author;     // Book author
        this.isbn = isbn;         // ISBN number
        this.status = "Available"; // Current book status
    }

    // Method used when a member borrows a book
    borrow() {

        // Check if the book is available
        if (this.status === "Available") {

            // Change status to Issued
            this.status = "Issued";

            console.log(`${this.title} borrowed`);
        }
        else {
            console.log("Book unavailable");
        }
    }

    // Method used when a member returns a book
    returnBook() {

        // Make the book available again
        this.status = "Available";

        console.log(`${this.title} returned`);
    }
}

// Export class so it can be used in other files
module.exports = Book;