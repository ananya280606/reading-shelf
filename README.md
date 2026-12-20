# 📚 Reading Shelf

Reading Shelf is a simple and interactive web application that helps users discover books, manage their personal reading collection, and track their reading progress.

The project is built using **HTML, CSS, JavaScript and Vite** as part of the Codeways Technologies internship.

## ✨ Features

- **Quote of the Day:** Displays a random inspirational quote for readers.
- **Book Search:** Search for books by title or author using the Open Library API.
- **Debounced Search:** Reduces unnecessary API requests while typing.
- **My Reading Shelf:** Add books to your personal shelf and prevent duplicate entries.
- **Reading Status:** Mark books as Read or Unread.
- **Remove Books:** Remove books from your personal shelf.
- **Filter and Sort:** Filter books by reading status and sort them by title or publication year.
- **Reading Statistics:** Displays total books, read books, unread books, and decade-wise publication statistics.
- **Explore Collections:** Displays starter collections for JavaScript, History and Cooking.
- **Independent API Requests:** Each starter collection loads separately and provides a retry option if loading fails.
- **Reading Timer:** Start, pause, resume and reset a reading timer.
- **Back to Top:** Quickly scroll back to the top of the page.

## 🛠️ Technologies Used

- HTML5 – Structure of the application.
- CSS3 – Styling, layout and responsive design.
- JavaScript (ES6+) – Application logic and interactive functionality.
- Vite – Development server and build tool.
- Open Library API – Fetching book details and cover images.
- Git and GitHub – Version control and project hosting.

## 🌐 API Used

The project uses the free **Open Library API** to retrieve book information.

- Book Search API: `https://openlibrary.org/search.json`
- Subject API: `https://openlibrary.org/subjects/`
- Book Covers API: `https://covers.openlibrary.org/`

## 📁 Project Structure

```text
reading-shelf/
│
├── index.html
├── package.json
├── package-lock.json
├── public/
├── src/
│   ├── main.js
│   └── style.css
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/ananya280606/reading-shelf.git
```

**2. Navigate to the project directory**

```bash
cd reading-shelf
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 🎯 Learning Outcomes

Through this project, I practised:

- Working with DOM manipulation and event listeners.
- Using JavaScript arrays and objects to manage data.
- Fetching API data using asynchronous JavaScript and `async/await`.
- Handling API errors and loading states.
- Implementing debouncing for search functionality.
- Using array methods such as `map()`, `filter()`, `forEach()` and `sort()`.
- Managing timers using `setInterval()` and `clearInterval()`.
- Organising and managing a project using Git and GitHub.

## 👩‍💻 Developed By

**Ananya**

Codeways Technologies Internship Project

---

*Reading Shelf – Discover, Organise and Track Your Reading Journey.*