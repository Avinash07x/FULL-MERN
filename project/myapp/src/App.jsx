import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CustomerForm from "./components/customer/CustomerForm";
import CustomerForm1 from "./components/customer/CustomerForm1";
import CustomerPriceList from "./components/customer/CustomerPriceList";
import CustomerList from "./components/customer/CustomerList";
import Login from "./components/customer/Login";
import Register from "./components/customer/Register";
import CustomerDetailView from "./components/customer/CustomerDetailView";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/customer-form" element={<CustomerForm />} />
        <Route path="/customer-form1" element={<CustomerForm1 />} />
        <Route path="/customer-price-list" element={<CustomerPriceList />} />
        <Route path="/customer-detail/:id" element={<CustomerDetailView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>  
    // <>
    // <Route  path="/register" element={Register} />
    //   <CustomerForm />

    //   <CustomerForm1 />

    //   <CustomerPriceList />

    //   <CustomerList />

    //   <CustomerDetailView />

    //   <Login />

    //   <Register />
    // </>


  );
}

export default App;

