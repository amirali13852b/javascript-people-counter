let counterppl = document.getElementById("pplcounter");
let saveEl = document.getElementById("save-el");
let entriesList = document.getElementById("entries-list");
let count = 0;
let savedEntries = [];

function increment() {
    count += 1;
    counterppl.textContent = count;
    
    counterppl.style.transform = "scale(1.2)";
    setTimeout(() => {
        counterppl.style.transform = "scale(1)";
    }, 150);
}

function save() {
    if (count === 0) {
        alert("📢 No people to save! Add some first.");
        return;
    }
    savedEntries.push(count)
    entriesList.textContent = savedEntries.join(" ➔ ")
    count = 0
    counterppl.textContent = 0
    

    saveEl.style.background = "rgba(46, 204, 113, 0.3)";
    setTimeout(() => {
        saveEl.style.background = "rgba(0, 0, 0, 0.3)";
    }, 500);
}

function reset() {
    if (savedEntries.length === 0 && count === 0) {
        alert("📭 Already empty!");
        return;
    }
    
    if (confirm("⚠️ Are you sure you want to reset everything?")) {
        savedEntries = [];
        entriesList.textContent = "None";
        count = 0;
        counterppl.textContent = count;


        saveEl.style.background = "rgba(231, 76, 60, 0.3)";
        setTimeout(() => {
            saveEl.style.background = "rgba(0, 0, 0, 0.3)";
        }, 500);
    }
}
