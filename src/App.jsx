import { useState } from "react";
import Collage from "./Collage";
import Props from "./Props";
import Student from "./Student";
import Wrapper from "./Wrapper";
import User from "./User";
import Skills from "./Skills";
import StudentTable from "./StudentTable";
import ClockTask from "./ClockTask";

function App() {

  let userObject = {
    name: "Goutam",
    sername: "Sen",
    email: "sengoutam@gmail.com",
    address: "Village Surpala District Khargone (Madhya Pradesh)"
  }
  let collageName = ['DAVV', 'RGPV', 'MATHURADEVI']

  const [student, setStudent] = useState();
  const [gender, selectGender] = useState();
  const [city, selectCity] = useState("Delhi");
  const [clockColor, selectClockColor] = useState("green");
  return (
    <div>

      {/* <h1>Radio Buttons</h1>
     <h2 style={{color:"red"}}>Select Gender</h2>
     <input type="radio" value="Male" onChange={(event)=>selectGender(event.target.value)} name="gender" id="Male"/>
     <label htmlFor="Male">Male</label>

     <input type="radio" value="Female" onChange={(event)=>selectGender(event.target.value)} name="gender" id="Female"/>
     <label htmlFor="Female">Female</label>

     <h2>Selected Gender : {gender}</h2>

     <h1>Select City</h1>
     <select defaultValue="Delhi" onChange={(event)=>selectCity(event.target.value)}>
      <option value="Noida">Noida</option>
      <option value="Delhi">Delhi</option>
      <option value="Nagpur">Nagpur</option>
      <option value="Mumbai">Mumbai</option>
     </select>

     <h2>Selected City : {city}</h2>
     <StudentTable></StudentTable>
     
     */

      }
      <select onChange={(event)=>selectClockColor(event.target.value)} defaultValue="green">
        <option value="green">Green</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
      </select>

      <ClockTask color={clockColor}></ClockTask>
    </div>
  )
}


export default App;
