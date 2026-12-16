import React from 'react'
import { useNavigate } from 'react-router-dom';

function AdminDashBoard() {

    let navigate = useNavigate()

    function onRegister()
    {
        navigate("/register")
    }

    function onAddCourse()
    {
        navigate("/addcourse")
    }

    function onViewStudents()
    {
        navigate("/students")
    }
  return (
    <div>
        <br/>
        <div className='btndiv'>
        <button onClick={onRegister}>Add Student </button>
        <button onClick={onAddCourse}>Add Course </button>
        <button onClick={onViewStudents}>View Students</button>
        </div>
    </div>
  )
}

export default AdminDashBoard;