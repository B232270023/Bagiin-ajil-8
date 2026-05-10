import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthorDashboard from "./pages/AuthorDashboard";
import LibrarianDashboard from "./pages/LibrarianDashboard";
import UserDashboard from "./pages/UserDashboard";

function App(){

return(
<Routes>
<Route path="/" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/author" element={<AuthorDashboard />} />
<Route path="/librarian" element={<LibrarianDashboard />} />
<Route path="/user" element={<UserDashboard />} />
</Routes>
);
}

export default App;