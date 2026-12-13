import { Route, Router, Routes } from "react-router-dom";
import "./App.css";
import PrivateRoute from "./Components/PrivateRoute";
import RegisterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";
import NotAuthorizedPage from "./Components/NotAuthorizedPage";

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
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </Router>
    );
}

export default App;
