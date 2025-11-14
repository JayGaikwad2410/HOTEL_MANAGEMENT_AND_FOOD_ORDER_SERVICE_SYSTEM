

// with  styling 
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Registration() {

    const [username, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [userrole, setUserrole] = useState('');
    const [islogin, setLogin] = useState(false);
    const navigate = useNavigate();

    const register = (event) => {
        event.preventDefault();
        const newuser = { username, email, mobile, password, userrole };
        axios.post("http://localhost:8080/register/registersave", newuser)
            .then((response) => {
                if (response.data) {
                    alert("Registration successful!");
                }
                setUserName('');
                setEmail('');
                setMobile('');
                setPassword('');
                setUserrole('');
            })
            .catch((error) => console.log("Error occurred: " + error));
    };

    const loginuser = (event) => {
        event.preventDefault();
        const logindata = { username, password };

        axios.post(`http://localhost:8080/register/login`, logindata)
            .then((response) => {
                if (response.data) {
                    localStorage.setItem("userdata", JSON.stringify(response.data));
                    const user = JSON.parse(localStorage.getItem("userdata"));

                    if (user.userrole === "Admin") {
                        navigate("/AdminDashBord");
                    } else {
                        navigate("/UserDashBord");
                    }
                    alert("Login Successful!");
                } else {
                    alert("Invalid credentials");
                }
            })
            .catch((error) => {
                console.error("Login Error:", error);
                alert("Login failed. Please try again.");
            });
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    {!islogin ? (
                        <div className="card shadow">
                            <div className="card-header text-center bg-primary text-white">
                                <h4>Register</h4>
                            </div>
                            <div className="card-body">
                                <form onSubmit={register}>
                                    <div className="mb-3">
                                        <label>Username</label>
                                        <input type="text" className="form-control" placeholder="Enter username" onChange={(e) => setUserName(e.target.value)} value={username} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Email</label>
                                        <input type="email" className="form-control" placeholder="Enter email" onChange={(e) => setEmail(e.target.value)} value={email} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Mobile</label>
                                        <input type="number" className="form-control" placeholder="Enter mobile number" onChange={(e) => setMobile(e.target.value)} value={mobile} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Password</label>
                                        <input type="password" className="form-control" placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} value={password} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Role</label>
                                        <select className="form-select" onChange={(e) => setUserrole(e.target.value)} value={userrole} required>
                                            <option value="">Select Role</option>
                                            <option value="Admin">Admin</option>
                                            <option value="User">User</option>
                                        </select>
                                    </div>
                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-success">Register</button>
                                        <button type="button" className="btn btn-secondary" onClick={() => setLogin(true)}>Already have an account? Login</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    ) : (
                        <div className="card shadow">
                            <div className="card-header text-center bg-success text-white">
                                <h4>Login</h4>
                            </div>
                            <div className="card-body">
                                <form onSubmit={loginuser}>
                                    <div className="mb-3">
                                        <label>Username</label>
                                        <input type="text" className="form-control" placeholder="Enter username" onChange={(e) => setUserName(e.target.value)} value={username} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Password</label>
                                        <input type="password" className="form-control" placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} value={password} required />
                                    </div>
                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-primary">Login</button>
                                        <button type="button" className="btn btn-outline-secondary" onClick={() => setLogin(false)}>New User? Register</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

