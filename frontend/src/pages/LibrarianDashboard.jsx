function LibrarianDashboard(){

const requests =
JSON.parse(localStorage.getItem("requests")) || [];

const stockRequests =
JSON.parse(localStorage.getItem("stockRequests")) || [];

const deleteRequests =
JSON.parse(localStorage.getItem("deleteRequests")) || [];

const pending =
requests.filter(r=>r.status==="pending");

const logout = () => {
localStorage.removeItem("currentUser");
window.location.href = "/";
};

const updateStatus = (id,status) => {

const updated =
requests.map(r=>{

if(r.id === id){
r.status = status;
}

return r;
});

localStorage.setItem(
"requests",
JSON.stringify(updated)
);

window.location.reload();
};

const approveStock = (reqId,bookId,amount) => {

requests.forEach(book=>{

if(book.id === bookId){

book.quantity =
Number(book.quantity) + Number(amount);

}

});

localStorage.setItem(
"requests",
JSON.stringify(requests)
);

const updated =
stockRequests.filter(r=>r.id !== reqId);

localStorage.setItem(
"stockRequests",
JSON.stringify(updated)
);

window.location.reload();
};


const approveDeleteRequest = (reqId, bookId) => {

const updatedBooks =
requests.filter(book => book.id !== bookId);

localStorage.setItem(
"requests",
JSON.stringify(updatedBooks)
);

const updatedDeleteRequests =
deleteRequests.filter(r => r.id !== reqId);

localStorage.setItem(
"deleteRequests",
JSON.stringify(updatedDeleteRequests)
);

alert("Book deleted successfully");

window.location.reload();
};


return(
<div style={{padding:"30px",background:"#f1f5f9",minHeight:"100vh"}}>

<div style={{
background:"white",
padding:"20px 30px",
borderRadius:"20px",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
boxShadow:"0 4px 15px rgba(0,0,0,0.08)"
}}>

<h1 style={{margin:0}}>📚 Librarian Dashboard</h1>

<div style={{
display:"flex",
alignItems:"center",
gap:"15px"
}}>

<div style={{
background:"#eff6ff",
padding:"10px 16px",
borderRadius:"12px",
fontWeight:"bold"
}}>
👤 Librarian Profile
</div>

<button
onClick={logout}
style={{
background:"#dc2626",
color:"white",
padding:"10px 15px",
border:"none",
borderRadius:"10px"
}}
>
Logout
</button>

</div>

</div>

<h2 style={{marginTop:"30px"}}>
📥 Add Book Requests
</h2>

{
pending.map(book=>(
<div
key={book.id}
style={{
background:"white",
padding:"25px",
borderRadius:"20px",
marginTop:"20px",
boxShadow:"0 4px 15px rgba(0,0,0,0.08)"
}}
>

<h2>{book.title}</h2>

<p><b>Author:</b> {book.author}</p>

<p><b>Price:</b> {book.price}$</p>

<p><b>Quantity:</b> {book.quantity}</p>

<hr />

<h3>🤖 AI Analysis</h3>

<p>Grammar Score: {book.analysis.grammarScore}%</p>

<p>Toxicity Score: {book.analysis.toxicityScore}%</p>

<p>Spam Score: {book.analysis.spamScore}%</p>

<p>Readability Score: {book.analysis.readabilityScore}%</p>

<p>Plagiarism Risk: {book.analysis.plagiarismRisk}%</p>

<h3 style={{marginTop:"20px"}}>
⚠️ AI Warnings
</h3>

{
book.analysis.warnings?.length > 0
? book.analysis.warnings.map((warning,index)=>(
<p key={index} style={{color:"#dc2626"}}>
• {warning}
</p>
))
:
<p style={{color:"#16a34a"}}>
No warnings detected.
</p>
}

<h3 style={{marginTop:"20px"}}>
🧠 AI Description
</h3>

{
book.analysis.aiDescription?.map((desc,index)=>(
<p
key={index}
style={{
background:"#eff6ff",
padding:"12px",
borderRadius:"10px"
}}
>
{desc}
</p>
))
}

<button
onClick={()=>updateStatus(book.id,"approved")}
style={{
background:"#16a34a",
color:"white",
padding:"12px 18px",
border:"none",
borderRadius:"10px",
marginTop:"20px"
}}
>
Approve
</button>

<button
onClick={()=>updateStatus(book.id,"rejected")}
style={{
background:"#dc2626",
color:"white",
padding:"12px 18px",
border:"none",
borderRadius:"10px",
marginLeft:"10px"
}}
>
Reject
</button>

</div>
))
}


<h2 style={{marginTop:"40px"}}>
🗑 Delete Requests
</h2>

{
deleteRequests.map(req=>(
<div
key={req.id}
style={{
background:"white",
padding:"20px",
borderRadius:"20px",
marginTop:"20px"
}}
>

<h3>{req.title}</h3>

<p>Author: {req.author}</p>

<button
onClick={()=>approveDeleteRequest(
req.id,
req.bookId
)}
style={{
background:"#dc2626",
color:"white",
padding:"10px 15px",
border:"none",
borderRadius:"10px"
}}
>
Approve Delete
</button>

</div>
))
}


<h2 style={{marginTop:"40px"}}>
📦 Stock Requests
</h2>

{
stockRequests.map(req=>(
<div
key={req.id}
style={{
background:"white",
padding:"20px",
borderRadius:"20px",
marginTop:"20px"
}}
>

<h3>{req.title}</h3>

<p>Author: {req.author}</p>

<p>Add Stock: {req.amount}</p>

<button
onClick={()=>approveStock(
req.id,
req.bookId,
req.amount
)}
>
Approve Stock
</button>

</div>
))
}

</div>
);
}

export default LibrarianDashboard;
