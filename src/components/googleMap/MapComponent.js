import React, { useState } from 'react';
import { withGoogleMap, withScriptjs, GoogleMap, Polygon, Marker, InfoWindow } from 'react-google-maps';
import { DrawingManager } from 'react-google-maps/lib/components/drawing/DrawingManager';
import PlacesAutocomplete, { geocodeByAddress, getLatLng } from 'react-places-autocomplete';

function MapPolygn() {
  const [polygons, setPolygons] = useState(null);
  const [polygonVal, setPolygonVal] = useState(null);
  const [lat, setLat] = useState(12.9698605);
  const [log, setLog] = useState(77.73184719999999);
  const [address, setAddress] = useState('Applaunch Bangalore, Nallurhalli Road, Nallurhalli, Whitefield, Bengaluru, Karnataka, India');

  const [showAddress, setShowAddress] = useState('');
  console.log('showAddress', showAddress);

  const handleChange = address2 => {
    setAddress(address2);
    setShowAddress(address2);
  };

  const handleSelect = address1 => {
    setAddress(address1);
    setShowAddress(address1);
    geocodeByAddress(address1)
      .then(results => getLatLng(results[0]))
      .then(latLng => {
        setLat(latLng.lat);
        setLog(latLng.lng);
      })
      .catch(error => console.error('Error', error));
  };
  const triangleCoords = [
    { lat: 25.774, lng: -80.19 },
    { lat: 18.466, lng: -66.118 },
    { lat: 32.321, lng: -64.757 },
    { lat: 25.774, lng: -80.19 },
  ];
  function getPaths(polygon) {
    var polygonBounds = polygon.getPath();
    var bounds = [];
    for (var i = 0; i < polygonBounds.length; i++) {
      var point = {
        lat: polygonBounds.getAt(i).lat(),
        lng: polygonBounds.getAt(i).lng(),
      };
      bounds.push(point);
    }
    setPolygons(polygon);
    setPolygonVal(bounds);
  }

  return (
    <>
      {/* <div>
        <button
          onClick={() => {
            polygons.setMap(null);
          }}
        >
          delete
        </button>
      </div> */}
      <PlacesAutocomplete value={address} onChange={handleChange} onSelect={handleSelect}>
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <div>
            <input
              {...getInputProps({
                placeholder: 'Search Places ...',
                className: 'location-search-input',
              })}
              style={{ width: '400px', padding: '15px', fontSize: '20px' }}
            />
            <div className="autocomplete-dropdown-container">
              {loading && <div>Loading...</div>}
              {suggestions.map(suggestion => {
                const className = suggestion.active ? 'suggestion-item--active' : 'suggestion-item';
                // inline style for demonstration purpose
                const style = suggestion.active
                  ? { backgroundColor: '#fafafa', cursor: 'pointer' }
                  : { backgroundColor: '#ffffff', cursor: 'pointer' };
                return (
                  <div
                    {...getSuggestionItemProps(suggestion, {
                      className,
                      style,
                    })}
                  >
                    <span>{suggestion.description}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </PlacesAutocomplete>
      <GoogleMap
        defaultZoom={10}
        // defaultCenter={{ lat: lat, lng: log }}
        center={{
          lat: lat,
          lng: log,
        }}
        // defaultCenter={{ lat: -34.397, lng: 150.644 }}
      >
        <Polygon
          path={triangleCoords}
          key={1}
          editable={true}
          options={{
            strokeColor: '#FF0000',
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: '#FF0000',
            fillOpacity: 0.35,
          }}
        />
        <Marker position={{ lat: lat, lng: log }} title={showAddress}>
          <InfoWindow>
            <div>{address}</div>
          </InfoWindow>
        </Marker>
        {/* <DrawingManager
          defaultDrawingMode={google.maps.drawing.OverlayType.POLYGON}
          onPolygonComplete={getPaths}
          //   onPolygonComplete={onPolygonCompleted}
          defaultOptions={{
            drawingControl: true,
            drawingControlOptions: {
              position: google.maps.ControlPosition.TOP_CENTER,
              drawingModes: [google.maps.drawing.OverlayType.POLYGON],
            },
            polygonOptions: { editable: true },
          }}
        /> */}
      </GoogleMap>
    </>
  );
}

const MapWrapped = withScriptjs(withGoogleMap(MapPolygn));

export default function MapComponent() {
  return (
    <div style={{ width: '100%', height: '50vh' }}>
      <MapWrapped
        googleMapURL={`https://maps.googleapis.com/maps/api/js?v=3.exp&libraries=geometry,drawing,places&key=${process.env.REACT_APP_GOOGLE_API_KEY}`}
        loadingElement={<div style={{ height: '100%' }} />}
        containerElement={<div style={{ height: '100%' }} />}
        mapElement={<div style={{ height: '100%' }} />}
      />
    </div>
  );
}
