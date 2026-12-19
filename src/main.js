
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

            if (book.cover_i) {
                const image = document.createElement("img");
                image.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
                image.alt = book.title || "Book cover";
                card.prepend(image);
            }

            searchResults.appendChild(card);
        });

    } catch (error) {
        searchMessage.textContent = "Unable to load books. Please try again.";
    }
}

// Listen for search input
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    if (query.length < 2) {
        searchResults.innerHTML = "";
        searchMessage.textContent = "Type at least 2 characters.";
        return;
    }

    searchBooks(query);
});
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