alert("double click the button to open recipes")
async function  recipe(){
let box1 = document.getElementById("box1")
    let get  = await fetch("https://dummyjson.com/recipes")
let data =await get.json()
box1.style.display="block"
for (let i = 0; i < data.recipes.length; i++) {
    box1.innerHTML +=` 
<h3>Cuisine:  ${data.recipes[i].cuisine}</h3>
<h5>Name:  ${data.recipes[i].name}</h5>
<p>Recipe: <br> ${data.recipes[i].ingredients}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;</p>
<img src="${data.recipes[i].image}" alt=""  style="width: 50%;">
<br><br><br><br><br>
<hr>
`
}

}
