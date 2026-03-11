let accounts=JSON.parse(localStorage.getItem("accounts"))||[]
let cart=[]
let selected=null

function renderAccounts(){

let store=document.getElementById("store")
let search=document.getElementById("search").value.toLowerCase()
let filter=document.getElementById("filter").value

store.innerHTML=""

accounts.forEach((acc,i)=>{

if(!acc.name.toLowerCase().includes(search)) return
if(filter!="all" && acc.price>filter) return

store.innerHTML+=`

<div class="card">

<img src="${acc.image}">

<h2>${acc.name}</h2>

<p>Fruit : ${acc.fruit}</p>

<p class="price">Rp${acc.price}</p>

<button onclick="buy(${i})">Beli</button>

</div>

`

})

}

function buy(i){

selected=accounts[i]

document.getElementById("popup").style.display="flex"

document.getElementById("detail").innerHTML=
selected.name+"<br>Rp"+selected.price

}

function closePopup(){

document.getElementById("popup").style.display="none"

}

function addToCart(){

cart.push(selected)

renderCart()

closePopup()

}

function renderCart(){

let container=document.getElementById("cartItems")

container.innerHTML=""

cart.forEach(item=>{

container.innerHTML+=`
<p>${item.name} - Rp${item.price}</p>
`

})

}

function toggleCart(){

let cart=document.getElementById("cart")

cart.style.display=cart.style.display==="block"?"none":"block"

}

function checkoutCart(){

let message="Halo saya ingin membeli akun Blox Fruits:\n\n"

cart.forEach(item=>{
message+=item.name+" - Rp"+item.price+"\n"
})

let link="https://wa.me/6281240617628?text="+encodeURIComponent(message)

window.open(link)

}

function toggleAdmin(){

let panel=document.getElementById("adminPanel")

panel.style.display=panel.style.display==="block"?"none":"block"

}

function addAccount(){

let name=document.getElementById("name").value
let fruit=document.getElementById("fruit").value
let price=document.getElementById("price").value
let file=document.getElementById("image").files[0]

let reader=new FileReader()

reader.onload=function(){

accounts.push({
name,
fruit,
price,
image:reader.result
})

localStorage.setItem("accounts",JSON.stringify(accounts))

renderAccounts()

}

if(file) reader.readAsDataURL(file)

}

renderAccounts()