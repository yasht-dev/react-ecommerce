import React, { useEffect, useState } from 'react';
import { FaLocationDot } from "react-icons/fa6";

const Location = () => {
  const [location, setLocation] = useState('Detecting location...');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );

          const data = await response.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.county ||
            'Unknown';

          const state = data.address.state || '';

          setLocation(`${city}, ${state}`);
        } catch (error) {
          setLocation('Location not found');
        }
      },
      (error) => {
        setLocation('Permission denied');
      }
    );
  }, []);

  return (
    <div className="flex items-center gap-2">
      <FaLocationDot />
      <span>{location}</span>
    </div>
  );
};

export default Location;