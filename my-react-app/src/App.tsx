import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Store from "./pages/Store";
import CreateAdmin from "./pages/CreateAdmin";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/Store" element={<Store />}></Route>
           
            <Route path="/admincreate" element={<ProtectedRoute>
              <CreateAdmin />
              </ProtectedRoute>}></Route>
           
          <Route path="/cart" element={<Cart />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
