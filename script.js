let balance = 0;

document.getElementById("userForm").addEventListener("submit", function(e) { 
    e.preventDefault();
    
    const name = document.getElementById("name").value; 
    const age = document.getElementById("age").value;
    const salary = parseInt(document.getElementById("salary").value);

    if (!name || !salary) {
        updateSpeech("Please enter valid details 🤔");
        return;
    }

    balance = salary;
    document.getElementById("balance").innerText = balance; 
    document.getElementById("userGreeting").innerText = `Hello, ${name} ❤️`;
    document.getElementById("funQuote").innerText = "Spend wisely, my friend 😉"; 

    // Switch page 
    document.getElementById("userPage").classList.remove("active");
    document.getElementById("trackerPage").classList.add("active");

    updateSpeech("Woohoo! Salary credited 🎉"); 
});

function addExpense() { 
    const name = document.getElementById("expenseName").value;
    const amount = parseInt(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (!name || !amount) { 
        updateSpeech("Please enter valid details 🤔");
        return;
    }

    balance -= amount;
    document.getElementById("balance").innerText = balance;

    let li = document.createElement("li"); 
    li.textContent = `${name} - ₹${amount} (${category})`; 
    document.getElementById("expenses").appendChild(li);

    // Funny responses 
    if (balance > 5000) {
        updateSpeech("Still rich! 🤑");
    } else if (balance > 1000) { 
        updateSpeech("Careful... Money is going fast! ⚡");
    } else if (balance > 0) {
        updateSpeech("Oh no... Getting broke 😬"); 
    } else {
        updateSpeech("I’m broke too now 😭"); 
    } 

    // Clear input fields
    document.getElementById("expenseName").value = ""; 
    document.getElementById("expenseAmount").value = ""; 
    document.getElementById("expenseCategory").value = "";
}

function updateSpeech(message) {
    const bubble = document.getElementById("speechBubble"); 
    bubble.innerText = message;
}
