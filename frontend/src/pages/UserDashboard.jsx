import { useState } from "react";

function UserDashboard(){

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const [page,setPage] = useState("books");
const [refresh,setRefresh] = useState(false);

const requests = JSON.parse(localStorage.getItem("requests")) || [];
const books = requests.filter(r => r.status === "approved" && Number(r.quantity) > 0);

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const purchases = JSON.parse(localStorage.getItem("purchases")) || [];

const logout = () => {
localStorage.removeItem("currentUser");
window.location.href = "/";
};

const addToCart = (book,qty) => {

qty = Number(qty);

const existing = cart.find(i=>i.id === book.id);

if(existing){
existing.buyQuantity += qty;
}else{
cart.push({...book,buyQuantity:qty});
}

localStorage.setItem("cart",JSON.stringify(cart));
setRefresh(!refresh);
};

const checkout = () => {

cart.forEach(item=>{

const target = requests.find(r=>r.id === item.id);

if(target){
target.quantity =
Number(target.quantity) - Number(item.buyQuantity);
}
});

localStorage.setItem("requests",JSON.stringify(requests));

localStorage.setItem(
"purchases",
JSON.stringify([...purchases,...cart])
);

localStorage.setItem("cart",JSON.stringify([]));

alert("Purchase successful");

setRefresh(!refresh);
};

const total = cart.reduce(
(sum,item)=> sum + (Number(item.price) * Number(item.buyQuantity)),0
);

return(
<div style={{padding:"30px",background:"#f1f5f9",minHeight:"100vh"}}>

<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"white",
padding:"20px",
borderRadius:"20px"
}}>

<h1
onClick={()=>setPage("books")}
style={{
cursor:"pointer",
color:"#2563eb"
}}
>
📚 Book Store
</h1>

<div style={{display:"flex",gap:"10px"}}>

<button onClick={()=>setPage("cart")}>
🛒 Cart
</button>

<button onClick={()=>setPage("history")}>
👤 Profile
</button>

<button
onClick={logout}
style={{background:"#dc2626",color:"white"}}
>
Logout
</button>

</div>

</div>

{page === "books" && (
<div style={{marginTop:"30px"}}>

<h2>Available Books</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
gap:"20px"
}}>

{books.map(book=>(
<div
key={book.id}
style={{
background:"white",
padding:"20px",
borderRadius:"20px"
}}
>

<h2>{book.title}</h2>

<p>Author: {book.author}</p>
<p>Price: {book.price}$</p>
<p>Stock: {book.quantity}</p>

<select id={"qty-"+book.id}>
<option value="1">1</option>
<option value="2">2</option>
<option value="3">3</option>
</select>

<button
style={{marginTop:"10px"}}
onClick={()=>addToCart(
book,
document.getElementById("qty-"+book.id).value
)}
>
Add To Cart
</button>

</div>
))}

</div>

</div>
)}

{page === "cart" && (
<div style={{background:"white",padding:"20px",borderRadius:"20px",marginTop:"20px"}}>

<h2>🛒 Shopping Cart</h2>

{cart.map((item,index)=>(
<div key={index}>
<h3>{item.title}</h3>
<p>Qty: {item.buyQuantity}</p>
<p>Total: {item.buyQuantity * item.price}$</p>
</div>
))}

<h2>Total: {total}$</h2>

<button
onClick={checkout}
style={{background:"#16a34a",color:"white"}}
>
💳 Pay Now
</button>

</div>
)}

{page === "history" && (
<div style={{background:"white",padding:"20px",borderRadius:"20px",marginTop:"20px"}}>

<h2>📦 Purchase History</h2>

{purchases.map((book,index)=>(
<div key={index}>
<h3>{book.title}</h3>
<p>Qty: {book.buyQuantity}</p>
</div>
))}

</div>
)}

</div>
);
}

export default UserDashboard;
