import React from "react";
import Header from "./components/Header/Header";
import UserList from "./components/UserList/UserList";
import Cards from "./components/Cards/Cards";
import logo4 from "../src/assets/images/Frame 727.svg"
import logo5 from "../src/assets/images/Frame 731.svg"
import logo6 from "../src/assets/images/Frame 600.svg"
import UserList1 from "./components/UserList/UserList1";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
    <Header/>
    <img className="p-15" src={logo4} alt="" />
    <UserList />
    <Cards/>
    <img className="p-15" src={logo5} alt="" />
    <UserList />
    <img className="p-24" src={logo6} alt="" />
    <UserList1/>
    <Footer/>
    </>
  );
}