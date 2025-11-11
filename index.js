const defaultItems = [
  "Bed sheets (2–3 sets)",
  "Pillow(s) + pillowcases",
  "Blanket / Comforter",
  "Mattress protector",
  "Mosquito net (if needed)",
  "Laundry basket / bag",
  "Towels (bath + hand towels)",
  "Toothbrush & toothpaste",
  "Soap / Body wash",
  "Shampoo & conditioner",
  "Deodorant",
  "Hairbrush / comb",
  "Toilet paper",
  "Slippers / flip-flops",
  "Nail clippers / small grooming kit",
  "Casual wear (T-shirts, jeans, shorts)",
  "Formal wear (if needed for presentations or events)",
  "Undergarments & socks",
  "Sleepwear / pajamas",
  "Jacket / sweater",
  "Shoes",
  "Laundry detergent / soap",
  "Notebooks / Exercise books",
  "Pens, pencils, markers",
  "Calculator",
  "Folders / files for organizing notes",
  "Laptop / charger",
  "USB drive / external storage",
  "Rice / pasta / noodles",
  "Canned foods / beans",
  "Snacks (biscuits, chocolates, chips)",
  "Tea / coffee / beverages",
  "Cooking oil / spices",
  "Bread / cereals / milk",
  "Phone + charger",
  "Power bank",
  "Earphones / headphones",
  "Extension cord / power strip",
  "Flashlight",
  "Backpack / bag",
  "Notebook or planner for schedule",
  "Small lock / padlock",
  "Umbrella / raincoat",
];

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("list");
const pre = document.getElementById("pre");

let save = JSON.parse(localStorage.getItem("check")) || defaultItems;
let completed = JSON.parse(localStorage.getItem("completed")) || save.map(() => false);

function render() {
    list.innerHTML = "";

    for (let i = 0; i < save.length; i++) {
        let li = document.createElement("li");
        let but = document.createElement("button");
        but.textContent = 'Clear';

        if (completed[i]) {
            li.style.textDecoration = "line-through";
            but.disabled = true;
            li.style.color = "grey";
            but.style.backgroundColor = "#ff998e"
        }

        li.addEventListener('click', function() {
            completed[i] = !completed[i]; // toggle
            localStorage.setItem("completed", JSON.stringify(completed));
            render();
        });

        but.addEventListener('click', function() {
            save.splice(i, 1);
            completed.splice(i, 1);
            localStorage.setItem("check", JSON.stringify(save));
            localStorage.setItem("completed", JSON.stringify(completed));
            render();
        });

        li.textContent = save[i];
        li.appendChild(but);
        list.appendChild(li);
    }
}

render();

btn.addEventListener('click', () => {
    let val = input.value.trim();
    if (val) {
        save.push(val);
        completed.push(false); // new items are not completed
        localStorage.setItem("check", JSON.stringify(save));
        localStorage.setItem("completed", JSON.stringify(completed));
        render();
        input.value = "";
    }
});

pre.addEventListener('click', () => {
    // Ask user for confirmation
    const confirmed = confirm("Are you sure you want to reset all items to default?");
    if (confirmed) {
        save = [...defaultItems]; // reset items
        completed = save.map(() => false); // reset all completed states
        localStorage.setItem("check", JSON.stringify(save));
        localStorage.setItem("completed", JSON.stringify(completed));
        render(); // refresh the list
    }
});