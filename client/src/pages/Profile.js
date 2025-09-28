import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {
  const navigate = useNavigate();

  const upcoming = [
    { id: "SLK79012", route: "New York • Los Angeles", date: "2024-11-15", time: "08:30 AM - 01:30 PM", seats: "A2" },
    { id: "SLK74578", route: "Los Angeles • San Francisco", date: "2024-11-21", time: "05:30 PM - 10:30 PM", seats: "C2" },
  ];

  const past = [
    { id: "SLK12345", route: "Washington D.C. • Philadelphia", date: "2024-10-12", time: "06:00 AM - 12:30 PM", seats: "B3" },
    { id: "SLK67654", route: "Chicago • St. Louis", date: "2024-10-02", time: "02:00 PM - 10:00 PM", seats: "A7, B8" },
    { id: "SLK10987", route: "Miami • Orlando", date: "2024-09-18", time: "09:00 AM - 12:00 PM", seats: "F1" },
  ];

  return (
    <>
      <Navbar />
      <div style={{ background: "#fbfcff", minHeight: "92vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 0" }}>
          {/* Profile Card */}
          <div
            style={{
              padding: "24px 28px 20px 28px",
              background: "#fff",
              borderRadius: 13,
              margin: "0 0 36px 0",
              boxShadow: "0 1px 7px 0 rgba(60,70,130,0.06)",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Your Profile</div>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <img
                src="/images/profilelogo.png"
                alt="Profile"
                style={{ width: 54, height: 54, borderRadius: "50%" }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: 17 }}>Test User</div>
                <div style={{ color: "#8b98a4", fontSize: 15 }}>testuser@example.com</div>
                <div
                  onClick={() => navigate("/profile/account")}
                  style={{ color: "#4880e7", fontSize: 14, marginTop: 4, cursor: "pointer" }}
                >
                  Manage Profile
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Bookings */}
          <div style={{ fontWeight: 700, fontSize: 18, margin: "0 0 12px 0" }}>
            Upcoming Bookings
          </div>
          <div style={{ display: "flex", gap: 22, marginBottom: 32 }}>
            {upcoming.map((b) => (
              <div
                key={b.id}
                style={{
                  flex: 1,
                  minWidth: 330,
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 1px 6px 0 rgba(90,110,150,0.07)",
                  padding: "25px 22px",
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", top: 22, right: 22, color: "#7c8be2" }}>✈︎</div>
                <div style={{ fontWeight: 600, color: "#7e8dbe", marginBottom: 2, fontSize: 13 }}>
                  Booking ID: {b.id}
                </div>
                <span
                  style={{
                    background: "#e5ebff",
                    color: "#476ffc",
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 13,
                    padding: "3px 11px",
                    marginBottom: 5,
                    display: "inline-block",
                  }}
                >
                  Upcoming
                </span>
                <div style={{ fontWeight: 700, fontSize: 16, margin: "7px 0 1px" }}>
                  ✈︎ {b.route}
                </div>
                <div style={{ color: "#757a9a", fontSize: 14 }}>{b.date}</div>
                <div style={{ color: "#8388a0", fontSize: 14, marginBottom: 4 }}>
                  🕗 {b.time}
                </div>
                <div style={{ color: "#2e8b74", fontWeight: 500, fontSize: 14 }}>Seats:{b.seats}</div>
                <div
                  style={{
                    background: "linear-gradient(90deg, #deeaff, #cfe2fa)",
                    borderRadius: 9,
                    marginTop: 18,
                    padding: "10px 0",
                    textAlign: "center",
                  }}
                >
                  ✈︎
                </div>
              </div>
            ))}
          </div>

          {/* Past Bookings */}
          <div style={{ fontWeight: 700, fontSize: 18, margin: "0 0 12px 0" }}>Past Bookings</div>
          <div style={{ display: "flex", gap: 22 }}>
            {past.map((b) => (
              <div
                key={b.id}
                style={{
                  flex: 1,
                  minWidth: 330,
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 1px 6px 0 rgba(90,110,150,0.07)",
                  padding: "25px 22px",
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", top: 22, right: 22, color: "#40d987" }}>✈︎</div>
                <div style={{ fontWeight: 600, color: "#7e8dbe", marginBottom: 2, fontSize: 13 }}>
                  Booking ID: {b.id}
                </div>
                <span
                  style={{
                    background: "#d8f8df",
                    color: "#22a769",
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 13,
                    padding: "3px 11px",
                    marginBottom: 5,
                    display: "inline-block",
                  }}
                >
                  Completed
                </span>
                <div style={{ fontWeight: 700, fontSize: 16, margin: "7px 0 1px" }}>✈︎ {b.route}</div>
                <div style={{ color: "#757a9a", fontSize: 14 }}>{b.date}</div>
                <div style={{ color: "#8388a0", fontSize: 14, marginBottom: 4 }}>🕗 {b.time}</div>
                <div style={{ color: "#2e8b74", fontWeight: 500, fontSize: 14 }}>Seats:{b.seats}</div>
                <div
                  style={{
                    background: "linear-gradient(90deg, #d8f8df, #c1f1d2)",
                    borderRadius: 9,
                    marginTop: 18,
                    padding: "10px 0",
                    textAlign: "center",
                  }}
                >
                  ✈︎
                </div>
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
