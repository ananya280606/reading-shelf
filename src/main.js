
import './style.css';

// Quote of the day
const quotes = [
    {
        text: "A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
    },
    {
        text: "So many books, so little time.",
        author: "Frank Zappa"
    },
    {
        text: "Today a reader, tomorrow a leader.",
        author: "Margaret Fuller"
    }
];

const randomIndex = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").textContent = quotes[randomIndex].text;
document.getElementById("author").textContent = "~ " + quotes[randomIndex].author;


// Search books
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchMessage = document.getElementById("searchMessage");

let shelfBooks = [];

async function searchBooks(query) {
    searchMessage.textContent = "Loading...";
    searchResults.innerHTML = "";

    try {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=8&fields=key,title,author_name,first_publish_year,cover_i`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Something went wrong");
        }

        const data = await response.json();
        const books = data.docs;

        if (books.length === 0) {
            searchMessage.textContent = "No books found.";
            return;
        }

        searchMessage.textContent = "";

        books.forEach(book => {
            const card = document.createElement("div");
            card.className = "book-card";

            const title = document.createElement("h3");
            title.textContent = book.title || "Unknown title";

            const author = document.createElement("p");
            author.textContent = "Author: " + (book.author_name?.[0] || "Unknown");

            const year = document.createElement("p");
            year.textContent = "Year: " + (book.first_publish_year || "Unknown");

            card.append(title, author, year);

            // Display book cover
            if (book.cover_i) {
                const image = document.createElement("img");
                image.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
                image.alt = book.title || "Book cover";
                card.prepend(image);
            }

            // Add to Shelf button
            const addButton = document.createElement("button");
            addButton.textContent = "Add to Shelf";

            addButton.addEventListener("click", () => {
                addToShelf(book);
            });

            card.append(addButton);
            searchResults.appendChild(card);
        });

    } catch (error) {
        searchMessage.textContent = "Unable to load books. Please try again.";
    }
}


// Add book to shelf
function addToShelf(book) {
    const alreadyExists = shelfBooks.some(item => item.key === book.key);

    if (alreadyExists) {
        alert("This book is already in your shelf!");
        return;
    }

    shelfBooks.push({
        key: book.key,
        title: book.title || "Unknown title",
        author: book.author_name?.[0] || "Unknown",
        year: book.first_publish_year || "Unknown",
        cover: book.cover_i,
        read: false
    });

    renderShelf();
}


// Display books in My Shelf
function renderShelf() {
    const myShelf = document.getElementById("myShelf");

    const filterValue = document.getElementById("filterBooks").value;
    const sortValue = document.getElementById("sortBooks").value;

    // Filter books
    let filteredBooks = shelfBooks.filter(book => {
        if (filterValue === "read") {
            return book.read === true;
        }

        if (filterValue === "unread") {
            return book.read === false;
        }

        return true;
    });

    // Sort books
    if (sortValue === "title") {
        filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
    }
    else if (sortValue === "year") {
        filteredBooks.sort((a, b) => {
            return Number(a.year) - Number(b.year);
        });
    }

    // Display statistics
    document.getElementById("totalBooks").textContent = shelfBooks.length;

    document.getElementById("readBooks").textContent =
        shelfBooks.filter(book => book.read).length;

    document.getElementById("unreadBooks").textContent =
        shelfBooks.filter(book => !book.read).length;

    // Display books
    myShelf.innerHTML = "";

    if (filteredBooks.length === 0) {
        myShelf.textContent = "No books found.";
        return;
    }

    filteredBooks.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const year = document.createElement("p");
        year.textContent = "Year: " + book.year;

        const status = document.createElement("p");
        status.textContent = book.read ? "Status: Read" : "Status: Unread";

        const readButton = document.createElement("button");
        readButton.textContent = book.read ? "Mark as Unread" : "Mark as Read";

        readButton.addEventListener("click", () => {
            book.read = !book.read;
            renderShelf();
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            shelfBooks = shelfBooks.filter(item => item.key !== book.key);
            renderShelf();
        });

        card.append(title, author, year, status, readButton, removeButton);
        myShelf.appendChild(card);
    });
}


// Starter shelf function
async function loadStarterShelf(subject, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = "<p>Loading books...</p>";

    try {
        const response = await fetch(
            `https://openlibrary.org/subjects/${subject}.json?limit=3`
        );

        if (!response.ok) {
            throw new Error("Failed to load books");
        }

        const data = await response.json();

        container.innerHTML = "";

        // Display heading
        const heading = document.createElement("h3");
        heading.textContent = subject.charAt(0).toUpperCase() + subject.slice(1) + " Books";
        container.appendChild(heading);

        // Check if books are available
        if (data.works.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No books found.";
            container.appendChild(message);
            return;
        }

        data.works.forEach(book => {
            const card = document.createElement("div");
            card.className = "book-card";

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = "Author: " + (book.authors?.[0]?.name || "Unknown");

            card.append(title, author);

            if (book.cover_id) {
                const image = document.createElement("img");
                image.src = `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`;
                image.alt = book.title;
                card.prepend(image);
            }

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = subject.charAt(0).toUpperCase() + subject.slice(1) + " Books";
        container.appendChild(heading);

        const message = document.createElement("p");
        message.textContent = "Unable to load this collection.";
        container.appendChild(message);

        const retryButton = document.createElement("button");
        retryButton.textContent = "Retry";

        retryButton.addEventListener("click", () => {
            loadStarterShelf(subject, containerId);
        });

        container.appendChild(retryButton);
    }
}


// Debounced search
let timer;

searchInput.addEventListener("input", () => {
    clearTimeout(timer);

    const query = searchInput.value.trim();

    if (query.length < 2) {
        searchResults.innerHTML = "";
        searchMessage.textContent = "Type at least 2 characters.";
        return;
    }

    timer = setTimeout(() => {
        searchBooks(query);
    }, 500);
});


// Filter and sort books
document.getElementById("filterBooks").addEventListener("change", renderShelf);

document.getElementById("sortBooks").addEventListener("change", renderShelf);


// Load starter shelves simultaneously
loadStarterShelf("javascript", "javascriptBooks");
loadStarterShelf("history", "historyBooks");
loadStarterShelf("cooking", "cookingBooks");
