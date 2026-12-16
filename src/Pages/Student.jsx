import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import App from '../App';
import Update from './Update';

function Student() {

    let [student, setStudent]= useState([])

    let navigate = useNavigate();

    async function getStudentData()
    {
        let res = await axios.get('http://localhost:3000/students')
        console.log(res.data);
        setStudent(res.data)
        
    }

    useEffect(() =>{
        getStudentData();
    },[])

    let onDelete = async (id) =>
    {
        if(confirm("Do you want to Delete " + id ))
        {
            await axios.delete('http://localhost:3000/students/' + id)
            getStudentData();
        }
    }

    function onEdit(id)
    {
         if(confirm("Do you want to Update " + id ))
         {
                navigate("/update/"+id);
                // <App id = {id}/>;
         }
    }
    
  return (
    <div>
        <h3>Student Details</h3>
        <table className='table table-hover' border={2} >
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>CONTACT</th>
                    <th>EMAIL</th>
                    <th>GENDER</th>
                    <th>COURSES</th>
                    <th>AREA</th>
                    <th>CITY</th>
                    <th>PINCODE</th>
                    <th>IMAGE</th>
                    <th colSpan={2}>ACTION</th>
                </tr>
            </thead>
            <tbody>
                {
                    student.map((st,i) =>
                    <tr key={i}>
                        <td>{st.id}</td>
                        <td>{st.name}</td>
                        <td>{st.age}</td>
                        <td>{st.contact}</td>
                        <td>{st.email}</td>
                        <td>{st.gender}</td>
                        <td>{st.course}</td>
                        <td>{st.address.area}</td>
                        <td>{st.address.city}</td>
                        <td>{st.address.pincode}</td>
                        <td><img src={st.image} height={90} width={70}/></td>
                        <td><button onClick={() => onDelete(st.id)}>DELETE</button></td>
                        <td><button onClick={() => onEdit(st.id)}>EDIT</button></td>
                    </tr>
                    )
                }
            </tbody>
        </table>

        {/* <Update stu = {student}/> */}
       

    </div>
  )
}

export default Student