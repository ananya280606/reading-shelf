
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

    myShelf.innerHTML = "";

    if (shelfBooks.length === 0) {
        myShelf.textContent = "Your shelf is empty. Start adding books!";
        return;
    }

    shelfBooks.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const year = document.createElement("p");
        year.textContent = "Year: " + book.year;

        // Read or unread status
        const status = document.createElement("p");
        status.textContent = book.read ? "Status: Read" : "Status: Unread";

        // Mark as read/unread button
        const readButton = document.createElement("button");
        readButton.textContent = book.read ? "Mark as Unread" : "Mark as Read";

        readButton.addEventListener("click", () => {
            book.read = !book.read;
            renderShelf();
        });

        // Remove button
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
