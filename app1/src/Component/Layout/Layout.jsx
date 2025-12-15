import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
export default function Layout() {
  return (
    <>
      <Navbar />

      <div
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
        className="justify-content-center align-items-center"
      >
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
