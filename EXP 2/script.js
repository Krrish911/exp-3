// 1. Character Counter
const text = document.getElementById("text");
const count = document.getElementById("count");

text.addEventListener("input", () => {
count.innerText = text.value.length;
});

// 2. Product Filter
const filter = document.getElementById("filter");
const products = document.getElementById("products");

filter.addEventListener("change", () => {
let items = Array.from(products.children);

```
if (filter.value === "low") {
    items.sort((a, b) => a.dataset.price - b.dataset.price);
} else if (filter.value === "high") {
    items.sort((a, b) => b.dataset.price - a.dataset.price);
}

products.innerHTML = "";
items.forEach(item => products.appendChild(item));
```

});

// 3. SVG Drawing Tool
const canvas = document.getElementById("canvas");

canvas.addEventListener("click", (e) => {
const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");

```
circle.setAttribute("cx", e.offsetX);
circle.setAttribute("cy", e.offsetY);
circle.setAttribute("r", 5);
circle.setAttribute("fill", "blue");

canvas.appendChild(circle);
```

});
