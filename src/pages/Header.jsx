import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Auth Demo</h1>
          <nav className="flex gap-4 text-sm">
            <Link className="hover:text-blue-600" to="/">
              Home
            </Link>
            <Link className="hover:text-blue-600" to="/login">
              Login
            </Link>
            <Link className="hover:text-blue-600" to="/register">
              Register
            </Link>
 
          </nav>
        </div>
      </header>
  )
}
