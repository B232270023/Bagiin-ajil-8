import { useState } from "react";
import axios from "axios";

function AuthorDashboard(){

const currentUser =
JSON.parse(localStorage.getItem("currentUser"));

const [page,setPage] = useState("dashboard");

const [title,setTitle] = useState("");
const [price,setPrice] = useState("");
const [quantity,setQuantity] = useState("");
const [file,setFile] = useState(null);

const requests =
JSON.parse(localStorage.getItem("requests")) || [];

const myBooks =
requests.filter(r=>r.author === currentUser.name);

const approved =
myBooks.filter(r=>r.status==="approved");

const rejected =
myBooks.filter(r=>r.status==="rejected");

const pending =
myBooks.filter(r=>r.status==="pending");

const logout = () => {
localStorage.removeItem("currentUser");
window.location.href = "/";
};

const sendRequest = async () => {

try{

if(!title || !price || !quantity || !file){

alert("Please fill all fields");

return;
}

const formData = new FormData();

formData.append("title",title);
formData.append("bookFile",file);

const response = await axios.post(
"http://localhost:5000/api/books/upload",
formData,
{
headers:{
"Content-Type":"multipart/form-data"
}
}
);

const updatedRequests =
JSON.parse(localStorage.getItem("requests")) || [];

updatedRequests.push({
id:Date.now(),
title,
price,
quantity,
author:currentUser.name,
status:"pending",
analysis:response.data
});

localStorage.setItem(
"requests",
JSON.stringify(updatedRequests)
);

alert("Request sent successfully");

setTitle("");
setPrice("");
setQuantity("");
setFile(null);

window.location.reload();

}catch(error){

console.log(error);

alert("Send Request failed");
}
};

const sendStockRequest = (book) => {

const amount =
prompt("How many books to add?");

if(!amount) return;

const stockRequests =
JSON.parse(localStorage.getItem("stockRequests")) || [];

stockRequests.push({
id:Date.now(),
bookId:book.id,
title:book.title,
amount,
author:currentUser.name
});

localStorage.setItem(
"stockRequests",
JSON.stringify(stockRequests)
);

alert("Stock request sent");
};


const sendDeleteRequest = (book) => {

const deleteRequests =
JSON.parse(localStorage.getItem("deleteRequests")) || [];

deleteRequests.push({
id: Date.now(),
bookId: book.id,
title: book.title,
author: currentUser.name,
status: "pending"
});

localStorage.setItem(
"deleteRequests",
JSON.stringify(deleteRequests)
);

alert("Delete request sent to librarian");
};


return(
<div style={{padding:"30px"}}>



<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}>

<h1>✍️ Author Dashboard</h1>

<div>

<button
onClick={()=>setPage("profile")}
style={{
marginRight:"10px",
background:"#2563eb",
color:"white"
}}
>
👤 Profile
</button>

<button
onClick={()=>setPage("dashboard")}
style={{
marginRight:"10px",
background:"#16a34a",
color:"white"
}}
>
➕ Add Book
</button>

<button
onClick={logout}
style={{background:"#dc2626",color:"white"}}
>
Logout
</button>

</div>

</div>

{page === "dashboard" && (
<div style={{
background:"white",
padding:"20px",
borderRadius:"20px",
marginTop:"20px"
}}>

<h2>Add Book</h2>

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Price"
value={price}
onChange={(e)=>setPrice(e.target.value)}
/>

<input
placeholder="Quantity"
value={quantity}
onChange={(e)=>setQuantity(e.target.value)}
/>

<input
type="file"
accept=".pdf,.docx,.txt"
onChange={(e)=>setFile(e.target.files[0])}
/>

<button
onClick={sendRequest}
style={{background:"#16a34a",color:"white"}}
>
Send Request
</button>

<h2 style={{marginTop:"30px"}}>🟠 Pending Books</h2>

{pending.map(book=>(
<div key={book.id}>
<h3>{book.title}</h3>
</div>
))}

</div>
)}

{page === "profile" && (
<div style={{marginTop:"20px"}}>

<h2>Approved Books</h2>

{approved.map(book=>(
<div
key={book.id}
style={{
background:"white",
padding:"20px",
borderRadius:"20px",
marginTop:"20px"
}}
>

<h3>{book.title}</h3>

<p>Stock Remaining: {book.quantity}</p>

<p>Price: {book.price}$</p>

<div style={{display:"flex",gap:"10px",marginTop:"10px"}}>

<button
onClick={()=>sendStockRequest(book)}
style={{background:"#2563eb",color:"white"}}
>
➕ Add Stock
</button>

<button
onClick={()=>sendDeleteRequest(book)}
style={{background:"#dc2626",color:"white"}}
>
🗑 Delete Request
</button>

</div>

</div>
))}

<h2>Rejected Books</h2>

{rejected.map(book=>(
<div
key={book.id}
style={{
background:"white",
padding:"20px",
borderRadius:"20px",
marginTop:"20px"
}}
>
<h3>{book.title}</h3>
</div>
))}

</div>
)}

</div>
);
}

export default AuthorDashboard;
