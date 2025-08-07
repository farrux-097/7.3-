import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    
    if (username === 'admin' && password === '123') {
      localStorage.setItem('token', 'mytoken') 
      navigate('/dashboard') 
    } else {
      alert('Login yoki parol xato')
    }
  }

  return (
    <div className="p-4 max-w-sm mx-auto">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input  type="text"  placeholder="Login"  value={username}  onChange={(e) => setUsername(e.target.value)}  className="border-1 border-slate-300 shadow-md rounded-[20px] p-2 outline-none" />
        <input  type="password"  placeholder="Parol"  value={password}  onChange={(e) => setPassword(e.target.value)}  className="border-1 border-slate-300 shadow-md rounded-[20px] p-2 outline-none" />
        <button type="submit" className="bg-blue-500 rounded-[20px] text-white py-2">Next</button>
      </form>
    </div>
  )
}

export default Login
