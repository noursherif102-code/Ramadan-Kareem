function generateGreeting() {
    const name = document.getElementById("userName").value;
    const resultBox = document.getElementById("greetingResult");
    const nameDisplay = document.getElementById("displayName");

    if (name.trim() !== "") {
        nameDisplay.innerText = "Ramadan Kareem " + name + " 🌙✨";
        
        // Use 'd-block' (Bootstrap class) to show the element
        resultBox.classList.remove("d-none");
        resultBox.classList.add("d-block");
    } else {
        alert("Please type a name!");
    }
}