import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Search } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { analytics } from '../../firebase/config';
import { logEvent } from 'firebase/analytics';

import constituenciesData from '../../data/constituencies.json';

/**
 * BoothLocator allows users to find their constituency and polling booth via PIN code.
 * Includes map integration and Analytics tracking.
 */
const BoothLocator = React.memo(function BoothLocator() {
  const { t } = useLanguage();
  const [pin, setPin] = useState('');
  const [boothData, setBoothData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState({ lat: 28.6139, lng: 77.2090 });

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (pin.length !== 6) return;
    setLoading(true);

    if (analytics) {
      logEvent(analytics, 'search_booth', { pin_code: pin });
    }

    
    setTimeout(() => {
      const data = constituenciesData[pin];
      
      if (data && data.booths.length > 0) {
        const firstBooth = data.booths[0];
        setLocation({ lat: firstBooth.lat, lng: firstBooth.lng });
        setBoothData({
          state: data.state,
          district: data.district,
          constituency: data.constituency,
          name: firstBooth.name,
          address: firstBooth.address,
          distance: '1.2 km', // Mock distance
          position: { lat: firstBooth.lat, lng: firstBooth.lng }
        });
      } else {
        setBoothData(null);
        alert("No booth found for this PIN code in our mock database (try 110001, 400001, 560001, or 600001).");
      }
      setLoading(false);
    }, 800);
  }, [pin]);

  return (
    <div className="booth-locator card">
      <h2 className="section-title">
        <MapPin size={24} className="icon-heading" />
        {t('findBooth')}
      </h2>
      <p className="subtitle">Enter your 6-digit PIN code to find your polling booth and constituency details.</p>
      
      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="number" 
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder={t('pinPlaceholder')}
          className="input-field"
          aria-label="Enter PIN Code"
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Searching...' : <Search size={20} />}
        </button>
      </form>

      {boothData && (
        <div className="booth-result">
          <div className="booth-card">
            <h3>{boothData.name}</h3>
            <p><strong>State:</strong> {boothData.state}</p>
            <p><strong>District:</strong> {boothData.district}</p>
            <p><strong>Constituency:</strong> {boothData.constituency}</p>
            <p><strong>Address:</strong> {boothData.address}</p>
            <p className="badge">Distance: {boothData.distance}</p>
            <button className="btn-outline mt-3">Get Directions</button>
          </div>
          
          <div style={{ height: '300px', width: '100%', marginTop: '1rem', borderRadius: '8px', overflow: 'hidden' }}>
            {apiKey ? (
              <APIProvider apiKey={apiKey}>
                <Map
                  defaultCenter={location}
                  defaultZoom={15}
                  mapId="DEMO_MAP_ID"
                  gestureHandling={'greedy'}
                  disableDefaultUI={true}
                >
                  <AdvancedMarker position={boothData.position}>
                    <MapPin color="red" size={32} />
                  </AdvancedMarker>
                </Map>
              </APIProvider>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', color: '#64748b' }}>
                <p>Google Maps API Key not configured.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

BoothLocator.propTypes = {};

export default BoothLocator;
