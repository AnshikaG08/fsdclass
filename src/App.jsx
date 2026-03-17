import React from 'react'
import './App.css'

const App = () => {
  return (
    <div className="main-container">
      <div className="card profile-card text-center">
        <h1 className="title">My Profile</h1>

        <div className="info">
          <h4>Name: Anshika Gautam</h4>
          <h4>Age: 19</h4>
          <h4>City: Ghaziabad</h4>
        </div>

        <button className="btn btn-primary mt-3">
          Contact Me
        </button>
      </div>
    </div>
  )
}

export default App