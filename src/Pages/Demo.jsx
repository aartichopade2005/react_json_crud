import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Demo() {

    let [demo, setDemo] = useState([])

  async function getUsers()
    {
        try{
        let res = await axios.get('https://dummyjson.com/users')
        console.log(res.data);
        setDemo(res.data.users)
        }
        catch(errors)
        {
            console.log(errors);
            
        }
        
    }

    useEffect(() =>{
        getUsers();
    },[])
  return (
    <div>
        <h1>Demo Components</h1>
        <div className='tablediv'>
        <table border={2} className='d'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>AGE</th>
                     <th>CONTACT</th>
                    <th>GENDER</th>
                    <th>UNIVERSITY</th>
                    <th>DOB</th>
                     <th>USERNAME</th>
                    <th>PASSWORD</th>
                    <th>CITY</th>
                    <th>ADDRESS</th>
                </tr>
            </thead>
            <tbody>
                {
                        demo.map((user, i) =>
                        <tr key={i}>
                            <td>{user.id}</td>
                            <td>{user.firstName}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                            <td>{user.phone}</td>
                            <td>{user.gender}</td>
                            <td>{user.university}</td>
                            <td>{user.birthDate}</td>
                            <td>{user.username}</td>
                            <td>{user.password}</td>
                            <td>{user.address.address}</td>
                            <td>{user.address.city}</td>
                        </tr>
                        )
                }
            </tbody>
        </table>
        </div>

    </div>
  )
}

export default Demo;