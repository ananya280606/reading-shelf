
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
