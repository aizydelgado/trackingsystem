let selected = "";

function borrowItem(item) {
    selected = item;
    document.getElementById("borrowSection").classList.remove("hidden");
    document.getElementById("selectedItem").innerText = "Borrowing: " + item;
}

function confirmBorrow() {
    let qty = document.getElementById("quantity").value;
    alert("Borrowed " + qty + " " + selected + "(s)!");
    window.location.href = "index.html";
}

function returnItem(item) {
    alert(item + " Returned!");
    window.location.href = "index.html";
}

function registerUser() {
    document.getElementById("registerMessage").innerText = "Registered!";
}
