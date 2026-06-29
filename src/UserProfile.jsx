import {useState} from 'react';
export const UserProfile =() =>{
    const [user,setUser]=useState({
        name:"praveen",
        age:21,
        email:'gandhamproveen@gmail.com'
    })
    console.log("component rendered");
    const updateName = () => {
        setUser({...user, name:"John Doe"});
    }
    return(
        <div>
            <h2>{user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Email: {user.email}</p>
            <button onClick={()=>{updateName()}}>Update Name</button>
        </div>
    )
}