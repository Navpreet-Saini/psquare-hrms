import React, { createContext, useState } from 'react';

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([
    { id: 'T001', from: 'New York', to: 'Boston', date: '2024-12-15', price: 48, seatsAvailable: 12 },
    { id: 'T002', from: 'Chicago', to: 'Los Angeles', date: '2024-12-18', price: 156, seatsAvailable: 8 },
    { id: 'T003', from: 'Atlanta', to: 'Miami', date: '2024-12-20', price: 129, seatsAvailable: 15 },
  ]);

  return (
    <TripContext.Provider value={{ trips, setTrips }}>
      {children}
    </TripContext.Provider>
  );
};
