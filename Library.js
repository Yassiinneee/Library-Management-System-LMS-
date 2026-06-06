// Library class manages books and members
class Library {

    // Constructor initializes collections
    constructor() {

        // Array containing all books
        this.books = [];

        // Array containing all members
        this.members = [];
    }

    // Add a new book to the library
    addBook(book) {
        this.books.push(book);
    }

    // Register a new member
    registerMember(member) {
        this.members.push(member);
    }

    // Search for a book by title
    searchBook(title) {

        return this.books.find(
            book => book.title === title
        );
    }
}

// Export class
module.exports = Library;