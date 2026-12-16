import axios from 'axios';
import React, { useEffect, useState } from 'react'

function ViewStudents() {

    let [student, setStudent] = useState([])

    useEffect(() => {
        getAllStudents()
    },[])

    // function getAllStudents()
    // {
    //     axios.get('http://localhost:3000/students')
    //     .then((response) =>
    //         {
    //             setStudent(response.data);
    //             console.log(response.data)
    //         } 
    //     )
    //     .catch((errors) => console.log(errors))  
         
    // } OR

    // async function getAllStudents() {
    //     let response = await axios.get('http://localhost:3000/students')
    //     console.log(response.data);
    //     setStudent(response.data);
             
    // } OR

    // async function getAllStudents() {
    //     try{
    //     let response = await axios.get('http://localhost:3000/students')
    //     console.log(response.data);
    //     setStudent(response.data);
    //     }
    //     catch(errors)
    //     {
    //         console.log(errors);
            
    //     }
             
    // } OR

       let getAllStudents = async() => {
        try{
        let response = await axios.get('http://localhost:3000/students')
        console.log(response.data);
        setStudent(response.data);
        }
        catch(errors)
        {
            console.log(errors);
            
        }
             
    }
  return (
    <div>
        <h1>Student Details</h1>
        {/* <button onClick={getAllStudents} >GET</button> */}

        <table border={2}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>AREA</th>
                    <th>CITY</th>
                    
                </tr>
            </thead>
            <tbody>
                {
                    student.map((st, i) =>
                    <tr key={i}>
                        <td>{st.id}</td>
                        <td>{st.name}</td>
                        <td>{st.email}</td>
                        <td>{st.address.area}</td>
                        <td>{st.address.city}</td>
                    </tr>
                    )
                }
            </tbody>

        </table>
        {/* {
            student.map((st,i) => 
                <p key={i}>
                    ${st.id} | ${st.name} | ${st.email}
                </p>
            
            )
        } */}
    </div>
  )
}

export default ViewStudents;
