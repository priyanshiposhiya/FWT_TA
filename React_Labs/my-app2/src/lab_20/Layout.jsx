import React from 'react'
import { Outlet } from 'react-router-dom'

import './style.css'
import Navbar from './Navbar'
import Sidebar from './sidebar'
import Footer from './footer'


function Layout() {
  return (
    <>
      <div className="container text-center ">
        <div className="row">
          <div className="col col-2">
            <h1>Logo</h1>
          </div>
          <div className="col">
            <Navbar />
          </div>
        </div>
        <div className="row">
          <div className="col col-4">
            <Sidebar />
          </div>
          <div className="col">
            <Outlet/>
          </div>
        </div>
        <div className="row">
          <div className="col col-12">
            <Footer />
          </div>
        </div>
      </div>
    </>
  )
}

export default Layout