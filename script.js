let isLoaded = false;

// ================= LOAD BOOKS =================
function loadXML() {
    if (isLoaded) {
        document.getElementById("status").innerHTML = "⚠ Books already loaded";
        return;
    }

    let xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            displayResult(this);
            document.getElementById("status").innerHTML = "✅ Books Loaded Successfully";
            isLoaded = true;
        }
    };

    xhttp.open("GET", "./books.xml", true);
    xhttp.send();
}

// ================= DISPLAY BOOKS =================
function displayResult(xml) {
    let xmlDoc = xml.responseXML;
    let books = xmlDoc.getElementsByTagName("book");

    let output = "";

    for (let i = 0; i < books.length; i++) {

        let title = books[i].getElementsByTagName("title")[0].childNodes[0].nodeValue;
        let author = books[i].getElementsByTagName("author")[0].childNodes[0].nodeValue;
        let price = books[i].getElementsByTagName("price")[0].childNodes[0].nodeValue;

        // ✅ IMAGE
        let image = books[i].getElementsByTagName("image")[0].childNodes[0].nodeValue;

        output += `
        <div class="book-card">
            <img src="${image}" alt="book">
            <h4>${title}</h4>
            <p class="author">${author}</p>
            <p><b>₹${price}</b></p>
            <button>Add to Cart</button>
        </div>
        `;
    }

    document.getElementById("output").innerHTML = output;
}

// ================= UNLOAD BOOKS =================
function unloadBooks() {
    if (!isLoaded) {
        document.getElementById("status").innerHTML = "⚠ No books to unload";
        return;
    }

    document.getElementById("output").innerHTML = "";
    document.getElementById("status").innerHTML = "❌ Books Unloaded";
    document.getElementById("search").value = "";

    isLoaded = false;
}

// ================= SEARCH (AUTO LOAD + FIXED) =================
function searchBook() {
    let input = document.getElementById("search").value.toLowerCase();

    // ✅ Auto-load if not loaded
    if (!isLoaded) {
        loadXML();
        setTimeout(searchBook, 300);
        return;
    }

    let books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        let title = book.querySelector("h4").innerText.toLowerCase();
        let author = book.querySelector(".author").innerText.toLowerCase();

        if (title.includes(input) || author.includes(input)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
}