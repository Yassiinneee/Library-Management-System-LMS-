// Member class represents a library member
class Member {

    // Constructor initializes member information
    constructor(memberId, name) {
        this.memberId = memberId;       // Unique member ID
        this.name = name;               // Member name

        // Stores borrowed books
        this.borrowedBooks = [];
    }

    // Borrow a book
    borrowBook(book) {

        // Call book borrow method
        book.borrow();

        // Add book to member list
        this.borrowedBooks.push(book);
    }

    // Return a borrowed book
    returnBook(book) {

        // Call book return method
        book.returnBook();

        // Remove returned book from borrowedBooks array
        this.borrowedBooks =
            this.borrowedBooks.filter(
                b => b.bookId !== book.bookId
            );
    }
}

// Export class
module.exports = Member;