import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const API_URL = "http://localhost:5000"; //JSON Server URL

  const [step, setStep] = useState(1);
  const [cities, setCities] = useState([]);
  const [users, setUsers] = useState([]);
  const [cityName, setCityName] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    salary: "",
    mobile: "",
    profilePic: null,
  });

  // Fetch cities and users
  useEffect(() => {
    fetchCities();
    fetchUsers();
  }, []);

  const fetchCities = async () => {
    try {
      const res = await axios.get(`${API_URL}/cities`);
      setCities(res.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_URL}/users`);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  //Add City
  const handleCitySubmit = async (e) => {
    e.preventDefault();
    if (cityName.trim()) {
      await axios.post(`${API_URL}/cities`, { name: cityName });
      setCityName("");
      fetchCities();
      setStep(2);
    }
  };

  // Handle Image Upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) =>
        setFormData({ ...formData, profilePic: event.target.result });
      reader.readAsDataURL(file);
    }
  };

  // Add User
  const handleUserSubmit = async (e) => {
    e.preventDefault();
    const { name, city, salary, mobile, profilePic } = formData;
    if (name && city && salary && mobile) {
      await axios.post(`${API_URL}/users`, formData);
      fetchUsers();
      setFormData({
        name: "",
        city: "",
        salary: "",
        mobile: "",
        profilePic: null,
      });
      setStep(3);
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/users/${id}`);
    fetchUsers();
  };

  // Edit User
  const handleEdit = async (user) => {
    setFormData(user);
    await axios.delete(`${API_URL}/users/${user.id}`);
    fetchUsers();
    setStep(2);
  };

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">Practical Task</h1>
      </div>

      {/* Step 1: Add City */}
      {step >= 1 && (
        <div className="card shadow mb-4">
          <div className="card-header bg-primary text-white">
            <h5>Step 1: Add City</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleCitySubmit}>
              <div className="row g-3 align-items-end">
                <div className="col-md-8">
                  <label className="form-label">City Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    placeholder="Enter city name"
                    required
                  />
                </div>
                <div className="col-md-4 text-end">
                  <button type="submit" className="btn btn-success w-100">
                    Add City
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Step 2: Add User */}
      {step >= 2 && (
        <div className="card shadow mb-4">
          <div className="card-header bg-success text-white">
            <h5>Step 2: Add User</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleUserSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter name"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <select
                    className="form-select"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    required
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city.id} value={city.name}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Salary</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                    placeholder="Enter salary"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Mobile</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value })
                    }
                    placeholder="Enter mobile number"
                    required
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label">Profile Picture</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>

                {formData.profilePic && (
                  <div className="col-md-12 text-center mt-3">
                    <img
                      src={formData.profilePic}
                      alt="Preview"
                      className="rounded-circle shadow-sm"
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                )}

                <div className="col-12 text-end mt-3">
                  <button type="submit" className="btn btn-primary">
                    Submit User
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Step 3: Display Users */}
      {step >= 3 && (
        <div className="card shadow">
          <div className="card-header bg-warning text-dark">
            <h5>Step 3: Display Users</h5>
          </div>
          <div className="card-body">
            {users.length === 0 ? (
              <div className="alert alert-info text-center">
                No users found. Add users in Step 2.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered align-middle text-center">
                  <thead className="table-light">
                    <tr>
                      <th>Sr. No.</th>
                      <th>Name</th>
                      <th>City</th>
                      <th>Salary</th>
                      <th>Mobile</th>
                      <th>Profile Picture</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.city}</td>
                        <td>₹{user.salary}</td>
                        <td>{user.mobile}</td>
                        <td>
                          {user.profilePic ? (
                            <img
                              src={user.profilePic}
                              alt="Profile"
                              style={{
                                width: "60px",
                                height: "60px",
                                borderRadius: "8px",
                                objectFit: "cover",
                              }}
                            />
                          ) : (
                            "No Image"
                          )}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => handleEdit(user)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(user.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-3 text-center">
              <button
                onClick={() => setStep(1)}
                className="btn btn-outline-primary me-2"
              >
                Back to Step 1
              </button>
              <button
                onClick={() => setStep(2)}
                className="btn btn-outline-success"
              >
                Add More Users
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
