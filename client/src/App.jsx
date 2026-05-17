import Home from "../pages/Home";
import Login from "../pages/Login";
import { Route, Routes } from "react-router-dom";
import Profile from "../pages/Profile";
import AddBook from "../pages/AddBook";
import Books from "../pages/Books";
import Notification from "../pages/Notification";
import ProtectedRoute from "../components/common/ProtectedRoute";
import AppLayout from "../layouts/AppLayout";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/account" element={<Profile />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/books" element={<Books />} />
          <Route path="/notification" element={<Notification />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
