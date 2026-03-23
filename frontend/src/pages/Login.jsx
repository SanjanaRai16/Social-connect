import React from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div className="flex justify-center items-center h-screen">
      
      <div className="flex flex-col items-center gap-3">

        <fieldset className="bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-green-950">Login</legend>

          <label className="label">Email</label>
          <input type="email" className="input bg-base-100 w-full mb-2" placeholder="Email" />

          <label className="label">Password</label>
          <input type="password" className="input bg-base-100 w-full" placeholder="Password" />

          <button className="btn btn-neutral mt-4 w-full">Login</button>
        </fieldset>

        <p className="text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/" className="text-blue-500">Register</Link>
        </p>

      </div>

    </div>
  )
}