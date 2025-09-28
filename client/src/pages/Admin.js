import React, { useContext, useState } from 'react';
import { TripContext } from '../contexts/TripContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/admin.css';

const Admin = () => {
  const { trips, setTrips } = useContext(TripContext);

  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [newTrip, setNewTrip] = useState({
    from: '',
    to: '',
    date: '',
    price: '',
    duration: '',
    seatsAvailable: '',
    reviews: '',
    image: '',
    popular: false,
    discount: '',
  });

  const [imagePreview, setImagePreview] = useState('');

  const handleInputChange = e => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setNewTrip(prev => ({ ...prev, [name]: checked }));
    } else {
      setNewTrip(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (file && /image\/(png|jpeg|jpg)/.test(file.type)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setNewTrip(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file (png, jpg, jpeg)');
    }
  };

  const addTrip = e => {
    e.preventDefault();
    const newId = `T${(trips.length + 1).toString().padStart(3, '0')}`;
    const fullTrip = {
      id: newId,
      route: `${newTrip.from} → ${newTrip.to}`,
      from: newTrip.from,
      to: newTrip.to,
      date: newTrip.date,
      price: Number(newTrip.price),
      duration: newTrip.duration,
      seatsAvailable: Number(newTrip.seatsAvailable),
      reviews: newTrip.reviews ? Number(newTrip.reviews) : 0,
      image: newTrip.image,
      popular: newTrip.popular,
      discount: newTrip.discount ? Number(newTrip.discount) : 0,
    };
    setTrips([...trips, fullTrip]);
    setShowForm(false);
    setImagePreview('');
    setNewTrip({
      from: '',
      to: '',
      date: '',
      price: '',
      duration: '',
      seatsAvailable: '',
      reviews: '',
      image: '',
      popular: false,
      discount: '',
    });
  };

  const startEdit = idx => {
    setEditIndex(idx);
    setShowForm(true);
    setNewTrip(trips[idx]);
    setImagePreview(trips[idx].image);
  };

  const handleEditSubmit = e => {
    e.preventDefault();
    const editedTrip = {
      ...newTrip,
      price: Number(newTrip.price),
      seatsAvailable: Number(newTrip.seatsAvailable),
      reviews: newTrip.reviews ? Number(newTrip.reviews) : 0,
      discount: newTrip.discount ? Number(newTrip.discount) : 0,
      route: `${newTrip.from} → ${newTrip.to}`,
    };
    const updatedTrips = [...trips];
    updatedTrips[editIndex] = editedTrip;
    setTrips(updatedTrips);
    setEditIndex(null);
    setShowForm(false);
    setImagePreview('');
    setNewTrip({
      from: '',
      to: '',
      date: '',
      price: '',
      duration: '',
      seatsAvailable: '',
      reviews: '',
      image: '',
      popular: false,
      discount: '',
    });
  };

  const deleteTrip = idx => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      setTrips(trips.filter((_, i) => i !== idx));
    }
  };

  return (
    <>
      <Navbar />
      <div className="admin-dashboard-container">
        <h2 style={{ textAlign: 'center', fontWeight: 700, marginBottom: 32 }}>Admin Dashboard</h2>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-title">Total Trips</div>
            <div className="stat-number">{trips.length}</div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div className="section-title">Trip Management</div>
          <div className="control-row">
            <button
              onClick={() => {
                setShowForm(true);
                setEditIndex(null);
                setNewTrip({
                  from: '',
                  to: '',
                  date: '',
                  price: '',
                  duration: '',
                  seatsAvailable: '',
                  reviews: '',
                  image: '',
                  popular: false,
                  discount: '',
                });
                setImagePreview('');
              }}
            >
              Add New Trip
            </button>
          </div>

          {showForm && (
            <form className="add-trip-form" onSubmit={editIndex !== null ? handleEditSubmit : addTrip}>
              <input name="from" placeholder="From" value={newTrip.from} onChange={handleInputChange} required />
              <input name="to" placeholder="To" value={newTrip.to} onChange={handleInputChange} required />
              <input name="date" type="date" value={newTrip.date} onChange={handleInputChange} required />
              <input name="price" type="number" placeholder="Price" value={newTrip.price} onChange={handleInputChange} required />
              <input name="duration" placeholder="Duration (e.g., 4h 30min)" value={newTrip.duration} onChange={handleInputChange} required />
              <input name="seatsAvailable" type="number" placeholder="Available Seats" value={newTrip.seatsAvailable} onChange={handleInputChange} required />
              <input name="reviews" type="number" placeholder="Reviews" value={newTrip.reviews} onChange={handleInputChange} />
              <input type="file" accept="image/png,image/jpeg,image/jpg" onChange={handleImageChange} />
              {imagePreview && <img src={imagePreview} alt="Preview" style={{ width: 120, marginTop: 12 }} />}
              <label>
                <input type="checkbox" name="popular" checked={newTrip.popular} onChange={handleInputChange} />
                Popular
              </label>
              <input name="discount" type="number" placeholder="Discount (%)" value={newTrip.discount} onChange={handleInputChange} />

              <button className="submit-btn" type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
            </form>
          )}

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Route</th>
                <th>Date</th>
                <th>Price</th>
                <th>Seats</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip, idx) => (
                <tr key={trip.id}>
                  <td>{trip.id}</td>
                   <td>{trip.from} → {trip.to}</td>
                  
                  
                 
                  <td>{trip.date}</td>
                  <td>${trip.price.toFixed(2)}</td>
                  <td>{trip.seatsAvailable}</td>
                  <td>
                    <button className="action-icon-btn" title="Edit" onClick={() => startEdit(idx)} style={{ marginRight: 8 }}>
                      ✏️
                    </button>
                    <button className="action-icon-btn" title="Delete" onClick={() => deleteTrip(idx)}>
                      <img src="/images/delete-icon.jpeg" alt="Delete" style={{ width: '18px', height: '18px' }} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Admin;
