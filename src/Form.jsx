import { useState } from "react";

export default function Form(){
    // let [fullName, setFullName] = useState("");
    let [formData, setFormData] = useState({
        fullName: "",       // ehi name hoyega sada inpupt che
        userName: "",
        password: "",
    })

    // let handle = (event) => {
    //     setFullName(event.target.value);
    // };

    // let handleInputChange = (event) => {
    //     // let fieldName = event.target.name; 
    //     // iskrke input elem nu ek name="" rkhna payega, jo ke state var nal match kreha
    //     // kera field change hoya? je input; te ode andr kehra? fullName, userName, passwrd?
        
    //     // console.log(fieldName); // name print hoke ayega, state var vala
    //     // let newValue = event.target.value;
    //     // console.log(newValue)
    //     // setFullName(event.target.value);


    //     let fieldName = event.target.name; 
    //     let newValue = event.target.value;
    //     setFormData((currData) => {
    //         // currData[fieldName] = newValue;
    //         // return {...currData};
    //         return {...currData, [fieldName] : newValue }
    //     });
    // };

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value }
        })
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName: "",
            userName: "",
            password: ""
        });
    }

    return (
        <form onSubmit={handleSubmit}>

            <label htmlFor="fullName">Full Name</label>
            <input type="text" placeholder="Enter Full Name" name="fullName"
                id="fullName" value={formData.fullName} onChange={handleInputChange}
            /> <br />

            <label htmlFor="fullName">Username</label>
            <input type="text" placeholder="Enter User Name" name="userName"
                id="userName" value={formData.userName} onChange={handleInputChange}
            /> <br />

            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Enter password" name="password"
                id="password" value={formData.password} onChange={handleInputChange}
            />
            <br />
            <button>Submit</button>
        </form>
    )
}








