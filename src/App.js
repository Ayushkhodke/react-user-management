import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./Layout/Navbar";

import Home from "./pages/Home";

import AddUser from "./pages/Adduser";
import EditUser from "./pages/Edituser";
import ViewUser from "./pages/ViewUser";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />

        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/adduser" element={<AddUser />} />
          <Route exact path="/edituser/:id" element={<EditUser />} />
          <Route exact path="/viewuser/:id" element={<ViewUser />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;