/*
We will create a library that stores book objects. 

Book Creation / Deletion 
    Create a book object with parameters and a unique ID using uuid.
    Create a function for adding new books, and also deleting or removing the books from the library (could use the book ID to delete the book.)

Display
    We need to write a function that loops through the array and displays each book on the page. 
    Create a reusable card component that accepts the books as a parameter and displays it on the page using the card.
        1. We can use a grid to display the book cards. We can have 4 rows, 1fr 3fr, (1st row will be the Library title, as well as the new book button. The remaining will be the book grid.)
            a. How can we use a for loop to add book cards?
            b. How can we get the book info onto the cards?
            c. How can we show book removal. (We can add an alert that says book has been deleted.)

    
    We will need a "New Book" button that will show a form/modal to allow the user to input book data. 
    We will also need to add a remove book button to the book cards.
    And a button that changes the read state of the object from true to false.

        1. We will create a modal. On button click the modal will pop up. 
        2. The form will remain simple: Book title (string), Author name (string), Num of pages (number), isRead(boolean)
            a.input[text] * 2, input[number], input[checkbox]

   
*/

const myLibrary = [];
const cardContainer = document.querySelector(".card-container");

function Book(title, author, pageCount, wasRead) {
  if (!new.target) {
    throw Error("Need the new constructor when creating Book objects.");
  }
  this.uuid = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pageCount = pageCount;
  this.wasRead = wasRead || false;
}

Book.prototype.toggleRead = function () {
  this.wasRead = !this.wasRead;
};


function addBook(title, author, pageCount, wasRead) {
  const newBook = new Book(title, author, pageCount, wasRead);

  myLibrary.push(newBook);
  createBookCard(newBook);
}

function removeBook(book) {
  const id = book.uuid;

  const indextoDelete = myLibrary.findIndex((book) => book.uuid === id);

  if (indextoDelete !== -1) {
    myLibrary.splice(indextoDelete, 1);
  }

  alert(`Deleted the book, ${book.title}, from the library`);
}

addBook("It", "Stephen", 12, false);
addBook("There", "Top", 121, true);



function createBookCard(book){
  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = `Author: ${book.author} `;

  const pages = document.createElement("p");
  pages.textContent = `Pages: ${book.pageCount}`;

  const readStatus = document.createElement("p");

  const information = document.createElement("div");
  information.classList.add("card-info");

  const buttonContainer = document.createElement("div");

  const readButton = document.createElement("button");
  readButton.textContent = "Completed";
  readStatus.textContent = book.wasRead ? "Completed" : "Incomplete";

  readButton.addEventListener("click", () => {
    book.toggleRead();
    readStatus.textContent = book.wasRead ? "Completed" : "Incomplete";
  });
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-btn");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    removeBook(book);
    card.remove();
  });

  buttonContainer.classList.add("btn-container");

  // const readToggle = document.createElement("input")
  // readToggle.type = "checkbox";

  information.append(author);
  information.append(pages);
  information.append(readStatus);

  buttonContainer.append(readButton);
  buttonContainer.append(deleteButton);

  card.appendChild(title);
  card.append(information);

  card.append(buttonContainer);

  cardContainer.append(card);    
}
  


/* Form Logic */
const openFormBtn = document.querySelector(".open-form");
const closeFormBtn = document.querySelector(".close-form");
const formPopup = document.querySelector(".popup-form");
const submitBtn = document.querySelector(".submit-btn");
const form = document.querySelector("form");

function processFormData() {
  const bookTitle = document.getElementById("title").value;
  const authorName = document.getElementById("author").value;
  const pageNum = document.getElementById("numOfPages").value;
  const userRead = document.getElementById("isRead").checked;

  addBook(bookTitle, authorName, pageNum, userRead);
  console.log(myLibrary);
}

function openForm() {
  formPopup.style.display = "flex";
}

function closeForm() {
  formPopup.style.display = "none";
}
openFormBtn.addEventListener("click", () => {
  openForm();
});

closeFormBtn.addEventListener("click", () => {
  closeForm();
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload
  processFormData();
  form.reset(); 
  closeForm(); 
});
