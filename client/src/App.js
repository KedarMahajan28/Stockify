import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Current from "./pages/Current";
import Interested from "./pages/Interested";
import NoMatch from "./pages/NoMatch";
import Nav from "./components/Nav";
import Loading from "./components/Loading";
import ProtectedRoute from "./auth/protected-route";
import Footer from "./components/Footer";
import AiAdvisor from "./pages/AiAdvisor";
import './App.css';

function App() {
    const { isLoading } = useAuth0();

    if (isLoading) {
        return <Loading />;
    }

    return (
        <>
            <Nav />
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<ProtectedRoute component={Dashboard} />} />
                <Route path="/current" element={<ProtectedRoute component={Current} />} />
                <Route path="/interested" element={<ProtectedRoute component={Interested} />} />
                <Route path="/advisor" element={<ProtectedRoute component={AiAdvisor} />} />
                <Route path="*" element={<NoMatch />} />
            </Routes>
            <footer>
                <Footer />
            </footer>
        </>
    );
}

export default App;
