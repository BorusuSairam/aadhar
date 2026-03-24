import React, { useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

const App = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    gender: "",
    maritalStatus: "",
    relationName: "",
    doorNo: "",
    village: "",
    town: "",
    district: "",
    state: "",
    pincode: "",
    phone: "",
    aadhar: "",
    dob: "",
    photo: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const getRelationLabel = () => {
    if (data.gender === "Male") return "Father Name (S/O)";
    if (data.gender === "Female" && data.maritalStatus === "Married")
      return "Husband Name (W/O)";
    if (data.gender === "Female") return "Father Name (D/O)";
    return "Relation Name";
  };
const handleSubmit = () => {
  for (let key in data) {
    if (!data[key]) {
      alert("All fields including photo are mandatory!");
      return;
    }
  }

  // ✅ Aadhaar validation
  const aadhar = data.aadhar.replace(/\D/g, ""); // remove non-numbers

  if (aadhar.length !== 12) {
    alert("Aadhaar number must be exactly 12 digits!");
    return;
  }

  // optional: update cleaned value
  const updatedData = { ...data, aadhar };

  navigate("/aadhar", { state: updatedData });
};

  return (
    <div className="container">
      <h1>Aadhaar Form</h1>

      <input name="name" placeholder="Enter Name" onChange={handleChange} />

      <label>Gender:</label>
      <div className="row">
        <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
      </div>

      <label>Marital Status:</label>
      <div className="row">
        <input type="radio" name="maritalStatus" value="Single" onChange={handleChange} /> Single
        <input type="radio" name="maritalStatus" value="Married" onChange={handleChange} /> Married
      </div>

      {data.gender && (
        <input
          name="relationName"
          placeholder={getRelationLabel()}
          onChange={handleChange}
        />
      )}

      <input name="doorNo" placeholder="Door No" onChange={handleChange} />
      <input name="village" placeholder="Village Name" onChange={handleChange} />
      <input name="town" placeholder="Town Name" onChange={handleChange} />
      <input name="district" placeholder="District" onChange={handleChange} />
      <input name="state" placeholder="State" onChange={handleChange} />
      <input name="pincode" placeholder="Pincode" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} maxLength={10} />
<input
  name="aadhar"
  placeholder="Aadhaar Number"
  maxLength="12"
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, ""); // only numbers
    setData({ ...data, aadhar: value });
  }}
/>
      <input type="date" name="dob" onChange={handleChange} />

      <label>Upload Photo:</label>
      <input type="file" accept="image/*" onChange={handleImage} />

      {data.photo && (
        <img src={data.photo} alt="preview" className="preview" />
      )}

      <button onClick={handleSubmit}>Generate Aadhaar</button>
    </div>
  );
};

export default App;
