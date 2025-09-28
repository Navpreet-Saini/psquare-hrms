import React from "react";
import Navbar from "../components/Navbar"; // adjust path
import Footer from "../components/Footer"; // adjust path

const Profile = () => {
  // Dummy data as per screenshot
  

  const upcoming = [
    {
      id: "DFSDS544",
      route: "Edmenton • Los Angeles",
      date: "2024-11-15",
      time: "08:30 AM - 01:30 PM",
      seats: "Q1",
    },
    {
      id: "EWSD5453",
      route: "California • San Francisco",
      date: "2024-11-21",
      time: "01:30 PM - 5 PM",
      seats: "Q9",
    }
  ];

  const past = [
    {
      id: "JHF3434",
      route: "California. • Philadelphia",
      date: "2025-12-21",
      time: "06:00 AM - 12:30 PM",
      seats: "H8",
    },
    {
      id: "JIOD788",
      route: "Chicago • Delhi",
      date: "2025-10-02",
      time: "01:00 PM - 5:00 PM",
      seats: "A6",
    },
    {
      id: "SLK10987",
      route: "Miami • Orlando",
      date: "2024-09-18",
      time: "09:00 AM - 12:00 PM",
      seats: "F1",
    }
  ];

  return (
    <>
      <Navbar />
      <div style={{ background: "#fbfcff", minHeight: "92vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 0" }}>

        {/* Upcoming Bookings */}
        <div style={{ fontWeight: 700, fontSize: 18, margin: "0 0 12px 0" }}>Upcoming Bookings</div>
        <div style={{ display: "flex", gap: 22, marginBottom: 32 }}>
        {upcoming.map((b) => (
          <div key={b.id} style={{ flex: 1, minWidth: 330, background: "#fff", borderRadius: 12, boxShadow: "0 1px 6px 0 rgba(90,110,150,0.07)", padding: "25px 22px", position: "relative" }}>
            <div style={{ position: "absolute", top: 22, right: 22, color: "#7c8be2" }}>✈︎</div>
            <div style={{ fontWeight: 600, color: "#7e8dbe", marginBottom: 2, fontSize: 13 }}>Booking ID: {b.id}</div>
            <span style={{
              background: "#e5ebff", color: "#476ffc", borderRadius: 8, fontWeight: 600,
              fontSize: 13, padding: "3px 11px", marginBottom: 5, display: "inline-block"
            }}>Upcoming</span>
            <div style={{ fontWeight: 700, fontSize: 16, margin: "7px 0 1px" }}>✈︎ {b.route}</div>
            <div style={{ color: "#757a9a", fontSize: 14 }}>{b.date}</div>
            <div style={{ color: "#8388a0", fontSize: 14, marginBottom: 4 }}>🕗 {b.time}</div>
            <div style={{ color: "#2e8b74", fontWeight: 500, fontSize: 14 }}>Seats:{b.seats}</div>
            <div style={{
              background: "linear-gradient(90deg, #deeaff, #cfe2fa)", borderRadius: 9, marginTop: 18, padding: "10px 0", textAlign: "center"
            }}>✈︎</div>
          </div>
        ))}
        </div>

        {/* Past Bookings */}
        <div style={{ fontWeight: 700, fontSize: 18, margin: "0 0 12px 0" }}>Past Bookings</div>
        <div style={{ display: "flex", gap: 22 }}>
        {past.map((b) => (
          <div key={b.id} style={{ flex: 1, minWidth: 330, background: "#fff", borderRadius: 12, boxShadow: "0 1px 6px 0 rgba(90,110,150,0.07)", padding: "25px 22px", position: "relative" }}>
            <div style={{ position: "absolute", top: 22, right: 22, color: "#40d987" }}>✈︎</div>
            <div style={{ fontWeight: 600, color: "#7e8dbe", marginBottom: 2, fontSize: 13 }}>Booking ID: {b.id}</div>
            <span style={{
              background: "#d8f8df", color: "#22a769", borderRadius: 8, fontWeight: 600,
              fontSize: 13, padding: "3px 11px", marginBottom: 5, display: "inline-block"
            }}>Completed</span>
            <div style={{ fontWeight: 700, fontSize: 16, margin: "7px 0 1px" }}>✈︎ {b.route}</div>
            <div style={{ color: "#757a9a", fontSize: 14 }}>{b.date}</div>
            <div style={{ color: "#8388a0", fontSize: 14, marginBottom: 4 }}>🕗 {b.time}</div>
            <div style={{ color: "#2e8b74", fontWeight: 500, fontSize: 14 }}>Seats:{b.seats}</div>
            <div style={{
              background: "linear-gradient(90deg, #d8f8df, #c1f1d2)", borderRadius: 9, marginTop: 18, padding: "10px 0", textAlign: "center"
            }}>✈︎</div>
          </div>
        ))}
        </div>
      </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
