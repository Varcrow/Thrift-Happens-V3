import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./App.css";
import PrivateRoute from "./Components/PrivateRoute";
import RegisterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";
import NotAuthorizedPage from "./Components/NotAuthorizedPage";
import BrowsePage from "./Components/BrowsePage";
import CustomerPage from "./Components/CustomerPage";
import AdminPage from "./Components/AdminPage";
import HomePage from "./Components/HomePage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/browse" element={<BrowsePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route element={<PrivateRoute requiredRole="customer" />}>
                    <Route path="/shop" element={<CustomerPage />} />
                </Route>
                <Route element={<PrivateRoute requiredRole="admin" />}>
                    <Route path="/admin" element={<AdminPage />} />
                </Route>
                <Route path="/not-authorized" element={<NotAuthorizedPage />} />
            </Routes>
        </Router>
    );
}

export default App;
//<Route path="*" element={<PageNotFound />} />
