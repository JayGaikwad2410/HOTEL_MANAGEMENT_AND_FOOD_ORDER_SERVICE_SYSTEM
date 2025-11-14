// import React, { useState } from 'react';
// import axios from 'axios';
// import AdminNavBar from './AdminNavBar';

// export default function AddRoom() {
//   const [roomType, setRoomType] = useState('');
//   const [capacity, setCapacity] = useState('');
//   const [price, setPrice] = useState('');
//   const [status, setStatus] = useState('');
//   const [imageUrl, setImageUrl] = useState('');

//   const handleImage = (e) => {
//     const file = e.target.files[0];
//     const path = `/img/${file.name}`;
//     console.log("Image path: " + path);
//     setImageUrl(path);
//   };

//   const addRoom = (event) => {
//     event.preventDefault();
//     const newRoom = { roomType, capacity, price, status, imageUrl };

//     axios.post('http://localhost:8081/hotel/addroom', newRoom)
//       .then((response) => {
//         if (response.data) {
//           alert("Room added successfully!");
//           setRoomType('');
//           setCapacity('');
//           setPrice('');
//           setStatus('');
//           setImageUrl('');
//         }
//       })
//       .catch((error) => {
//         console.log("Error occurred: " + error);
//       });
//   };

//   return (
//     <div>
//       <AdminNavBar />
//       <div className="form-container p-4">
//         <form onSubmit={addRoom} className="form">
//           <label>Room Type</label><br />
//           <input type="text" onChange={(e) => setRoomType(e.target.value)} value={roomType} /><br />

//           <label>Capacity</label><br />
//           <input type="text" onChange={(e) => setCapacity(e.target.value)} value={capacity} /><br />

//           <label>Price</label><br />
//           <input type="text" onChange={(e) => setPrice(e.target.value)} value={price} /><br />

//           <label>Status</label><br />
//           <input type="text" onChange={(e) => setStatus(e.target.value)} value={status} /><br />

//           <label>Image</label><br />
//           <input type="file" accept="image/*" onChange={handleImage} /><br /><br />

//           <input type="submit" className="btn btn-outline-success" value="Add Room" />
//         </form>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import axios from 'axios';
import AdminNavBar from './AdminNavBar';

export default function AddRoom() {
  const [roomNumber, setRoomNumber] = useState('');
  const [roomType, setRoomType] = useState('');
  const [size, setSize] = useState('');
  const [price, setPrice] = useState('');
  const [available, setAvailable] = useState('true');
  const [imageFile, setImageFile] = useState(null);

  const handleImage = (e) => {
    setImageFile(e.target.files[0]);
  };

  const addRoom = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("roomNumber", roomNumber);
    formData.append("roomType", roomType);
    formData.append("size", size);
    formData.append("price", price);
    formData.append("available", available); // boolean in string form
    formData.append("image", imageFile);

    axios.post('http://localhost:8080/hotel/addroom', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    .then(() => {
      alert("Room added successfully!");
      setRoomNumber('');
      setRoomType('');
      setSize('');
      setPrice('');
      setAvailable('true');
      setImageFile(null);
    })
    .catch((error) => {
      console.error("Error occurred: ", error);
      alert("Error while adding room. Check server logs.");
    });
  };

  return (
    <div>
      <AdminNavBar />
      <div className="form-container p-4">
        <h3 className="mb-3">Add New Room</h3>
        <form onSubmit={addRoom} className="form">
          <div className="mb-3">
            <label>Room Number</label>
            <input type="number" className="form-control" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label>Room Type</label>
            <select className="form-select" value={roomType} onChange={(e) => setRoomType(e.target.value)} required>
              <option value="">-- Select Room Type --</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Suite">Suite</option>
              <option value="King">King</option>
              <option value="Queen">Queen</option>
              <option value="Twin">Twin</option>
              <option value="Family">Family</option>
              <option value="Executive">Executive</option>
              <option value="Presidential">Presidential</option>
            </select>
          </div>

          {/* <div className="mb-3">
            <label>Size</label>
            <input type="text" className="form-control" value={size} onChange={(e) => setSize(e.target.value)} required />
          </div> */}
<div className="mb-3">
  <label>Room Size (sq. ft.)</label>
  <select className="form-select" value={size} onChange={(e) => setSize(e.target.value)} required>
    <option value="">-- Select Room Size --</option>
    <option value="150">150 sq. ft.</option>
    <option value="200">200 sq. ft.</option>
    <option value="250">250 sq. ft.</option>
    <option value="300">300 sq. ft.</option>
    <option value="350">350 sq. ft.</option>
    <option value="400">400 sq. ft.</option>
    <option value="450">450 sq. ft.</option>
    <option value="500">500 sq. ft.</option>
  </select>
</div>

          <div className="mb-3">
            <label>Price</label>
            <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select className="form-select" value={available} onChange={(e) => setAvailable(e.target.value)}>
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Image</label>
            <input type="file" className="form-control" accept="image/*" onChange={handleImage} required />
          </div>

          <button type="submit" className="btn btn-outline-success">Add Room</button>
        </form>
      </div>
    </div>
  );
}
