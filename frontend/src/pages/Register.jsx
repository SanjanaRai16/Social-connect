import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
export default function Register() {
  const [formData,setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  })
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }
 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    console.log(formData);
  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-5 border-black-800">
      <fieldset className="bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-green-950">Register</legend>
<label className="label">Name</label>
          <input type="text" className="input bg-base-100 w-full mb-2" placeholder="Name" onChange={handleChange} value={formData.name} name="name" />
          <label className="label">Phone</label>
          <input type="tel" className="input bg-base-100 w-full mb-2" placeholder="Phone" onChange={handleChange} value={formData.phone} name="phone" />
          <label className="label">Email</label>
          <input type="email" className="input bg-base-100 w-full mb-2" placeholder="Email" onChange={handleChange} value={formData.email} name="email" />

          <label className="label">Password</label>
          <input type="password" className="input bg-base-100 w-full" placeholder="Password" onChange={handleChange} value={formData.password} name="password" />

          <button className="btn btn-neutral mt-4 w-full" onClick={handleSubmit}>Register</button>
        </fieldset>
<p className="text-sm text-gray-500">
  Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
</p>

        </div>
      </div>
  
  )
}