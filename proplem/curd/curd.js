
const input = require("readline-sync");

let phoneshop = [];


function addPhone() {
    const phone = {
        name: input.question("Enter phone name: "),
        storage: input.question("Enter phone storage: "),
        price: input.question("Enter phone price: ")
    };
    phoneshop.push(phone);
    console.log(" Phone added successfully!");
}

function viewPhone() {
    const name = input.question("Enter phone name to view: ");
    const phone = phoneshop.find(p => p.name === name);
    console.log(phone || " Phone not found");
}


function updatePhone() {
    const name = input.question("Enter phone name to update: ");
    const phone = phoneshop.find(p => p.name === name);
    if (phone) {
        phone.name = input.question("Enter new name: ");
        phone.storage = input.question("Enter new storage: ");
        phone.price = input.question("Enter new price: ");
        console.log(" Phone updated:", phone);
    } else {
        console.log(" Phone not found");
    }
}

function removePhone() {
    const name = input.question("Enter phone name to remove: ");
    const index = phoneshop.findIndex(p => p.name === name);
    if (index !== -1) {
        console.log(" Removed phone:", phoneshop.splice(index, 1)[0]);
    } else {
        console.log("Phone not found");
    }
}
function viewAll() {
    if (phoneshop.length === 0) {
        console.log("No phones in shop.");
    } else {
        console.log("📱 All phones:", phoneshop);
    }
}

function mainMenu() {
    while (true) {
        console.log("\n=== PHONE SHOP MENU ===");
        console.log("1 → Add Phone");
        console.log("2 → View Phone");
        console.log("3 → Update Phone");
        console.log("4 → Remove Phone");
        console.log("5 → View All");
        console.log("6 → Exit");

        const choice = input.questionInt("Enter your choice: ");

        if (choice === 1) addPhone();
        else if (choice === 2) viewPhone();
        else if (choice === 3) updatePhone();
        else if (choice === 4) removePhone();
        else if (choice === 5) viewAll();
        else if (choice === 6) {
            console.log(" Exiting program. Goodbye!");
            break;
        } else {
            console.log(" Invalid choice! Try again.");
        }
    }
}

mainMenu();