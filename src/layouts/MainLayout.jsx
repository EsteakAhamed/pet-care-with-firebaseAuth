import { Outlet, useNavigationType } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ToastContainer } from "react-toastify";
import React, { useState, useEffect } from "react";
import Loading from "../components/Loading";

const MainLayout = () => {
  const [loading, setLoading] = useState(false);
  const navigationType = useNavigationType(); // detects navigation

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000); // show loading for at least 1s
    return () => clearTimeout(timer);
  }, [navigationType]); // whenever route changes

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      {/* Header */}
      <Header />

      {/* Main content */}
      {loading ? (
        <Loading />
      ) : (
        <div className="flex-grow">
          <Outlet />
        </div>
      )}

      {/* Footer */}
      <Footer />

      {/* Toast notifications */}
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default MainLayout;
