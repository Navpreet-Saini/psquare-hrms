import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AccountPage = () => {
  const userInfo = {
    name: "Alex Johnson",
    email: "john.doe@gmail.com",
    password: "***********",
    phone: "+1 000-000-0000",
    address: "St 32 main downtown, Los Angeles, California, USA",
    dob: "01-01-1992",
    avatar: "/images/profilelogo.png",
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 750, margin: "40px auto", background: "#fff", borderRadius: 16, boxShadow: "0 2px 14px rgba(120,130,200,0.08)", padding: "44px 48px 32px 48px" }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <img src={userInfo.avatar} alt="Profile" style={{ width: 110, height: 110, borderRadius: "50%", border: "4px solid #3f77fa" }} />
            <button style={{ position: "absolute", right: 0, bottom: 0, borderRadius: "50%", background: "#fd9793", border: 0, width: 34, height: 34, cursor: "pointer" }}>✎</button>
          </div>
          <div style={{ fontWeight: 700, fontSize: 21, marginTop: 11 }}>{userInfo.name}</div>
          <div style={{ color: "#767676" }}>{userInfo.email}</div>
        </div>

        <h2 style={{ fontWeight: 500, fontSize: 24, marginBottom: 20, marginTop: 34 }}>Account</h2>

        <div style={{ background: "#f9fbfe", borderRadius: 15, padding: "34px 32px", fontSize: 17, boxShadow: "0 1px 10px 0 rgba(125,125,133,0.03)" }}>
          <div style={{ marginBottom: 19 }}>
            <strong>Name</strong><br />
            <span>{userInfo.name}</span>
            <button style={{ float: "right", background: "#2b2b69ff", border: "1px solid #d8e6fd", padding: "6px 17px", borderRadius: 7, cursor: "pointer" }}>Change</button>
          </div>
          <div style={{ marginBottom: 19 }}>
            <strong>Email</strong><br />
            <span>{userInfo.email}</span>
            <button style={{ float: "right", background: "#2b2b69ff", border: "1px solid #d8e6fd", padding: "6px 17px", borderRadius: 7, cursor: "pointer" }}>Add another email</button>
          </div>
          <div style={{ marginBottom: 19 }}>
            <strong>Password</strong><br />
            <span>{userInfo.password}</span>
            <button style={{ float: "right", background: "#2b2b69ff", border: "1px solid #d8e6fd", padding: "6px 17px", borderRadius: 7, cursor: "pointer" }}>Change</button>
          </div>
          <div style={{ marginBottom: 19 }}>
            <strong>Phone number</strong><br />
            <span>{userInfo.phone}</span>
          </div>
          <div style={{ marginBottom: 19 }}>
            <strong>Address</strong><br />
            <span>{userInfo.address}</span>
            <button style={{ float: "right", background: "#2b2b69ff", border: "1px solid #d8e6fd", padding: "6px 17px", borderRadius: 7, cursor: "pointer" }}>Change</button>
          </div>
          <div>
            <strong>Date of birth</strong><br />
            <span>{userInfo.dob}</span>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AccountPage;
