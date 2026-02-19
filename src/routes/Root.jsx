import { Outlet } from "react-router-dom"
import React from 'react'
import Navbar from "../components/Navbar"

function Root() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}

export default Root