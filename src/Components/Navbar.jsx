import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div>
            {/* <nav class="navbar bg-primary" data-bs-theme="dark"> */}
  <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">

        {/* <nav className="navbar navbar-expand-lg bg-body-tertiary"> */}
  <div className="container-fluid">
    <a className="navbar-brand">CJC EdTech</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'/'}>Home</Link>
        </li>
        
        {/* <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'students'}>Students</Link>
        </li>

       

        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'products'}>Products</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'users'}>Users</Link>
        </li> */}

        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'login'}>Login</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'register'}>Register</Link>
        </li>
       
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to={'Courses'}>Courses</Link>
        </li>
        
      </ul>

     
    </div>
  </div>
{/* </nav> */}
</nav>

     
    </div>
  
    
  )
}

export default Navbar;