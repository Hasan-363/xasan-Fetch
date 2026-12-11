const main = document.querySelector(".main");
const inputValue = document.querySelector(".inputValue");
const btn = document.querySelector('.btn');

let allData = [];
let  newArr = [];


async function getData() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        allData = data
        renderData(data.products)

    } catch (error) {
        const err = new Error("Toxta serverda muammo bor keyinroq urunib koring")
        console.log(err);

    }
}


function renderData(item) {
    const newArr = item;
    console.log(newArr);
    
    const fragment = new DocumentFragment();



    newArr.map((pro) => {
        console.log(pro);

        const box = document.createElement('div')
        box.classList.add("box")

        const id = document.createElement("h2")
        id.textContent = pro.id;

        const img = document.createElement("img")
        img.src = pro.images[0];
        img.alt = pro.title;

        const brend = document.createElement("h2")
        brend.textContent = pro.brand;

        const title = document.createElement("p")
        title.textContent = pro.title;

        const price = document.createElement("p")
        price.textContent = pro.price

        fragment.append(img, id, brend, title, price)
        box.appendChild(fragment)
        main.appendChild(box)


    })


}
getData()

inputValue.addEventListener('input', (e) => {
const result = e.target.value
const filter = allData.filter((item) => 
item.title.includes(result));

renderData(filter)

})


btn.addEventListener("click", () => {
  sort = newArr.sort((a, b) => b.id - a.id);
  renderData(sort);
});