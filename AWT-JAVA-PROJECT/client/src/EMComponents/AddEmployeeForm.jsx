import React, { useState } from 'react';
import axios from 'axios';
import AOS from "aos";
import 'aos/dist/aos.css';

const AddEmployeeForm = () => {
    const [formData, setFormData] = useState({
        employeeId: '',
        firstname: '',
        lastname: '',
        gender: '',
        dob: '',
        address: '',
        department: '',
        salary: '',
        shift: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8081/employeedetail/addemployee', formData);
            console.log(response.data);
            // Reset form after successful submission
            setFormData({
                employeeId: '',
                firstname: '',
                lastname: '',
                gender: '',
                dob: '',
                address: '',
                department: '',
                salary: '',
                shift: '',
            });
        } catch (error) {
            console.error('Error adding employee:', error);
        }
    };

    return (
        <div className="login-container">
            <h2 className="login-header">Add Employee</h2>
            <div className="login-card" style={{ width: '30%', height: "50%" }}>
                <form onSubmit={handleSubmit}>
                    name<input type="text" name="employeeId" placeholder="Employee ID" value={formData.employeeId} onChange={handleChange} />
                    <input type="text" name="firstname" placeholder="First Name" value={formData.firstname} onChange={handleChange} />
                    <input type="text" name="lastname" placeholder="Last Name" value={formData.lastname} onChange={handleChange} />
                    <input type="text" name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
                    <input type="text" name="dob" placeholder="Date of Birth" value={formData.dob} onChange={handleChange} />
                    <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
                    <input type="text" name="department" placeholder="Department" value={formData.department} onChange={handleChange} />
                    <input type="text" name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} />
                    <input type="text" name="shift" placeholder="Shift" value={formData.shift} onChange={handleChange} />
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
};

export default AddEmployeeForm;
