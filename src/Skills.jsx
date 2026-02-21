import { useState } from "react";

function Skills() {
    const [skills, setSkills] = useState([]);

  const handleSkills = (e) => {
  console.log("value:", e.target.value);
  console.log("checked:", e.target.checked);
  if(e.target.checked){
    setSkills([...skills,e.target.value]);
  }else{
    setSkills([...skills.filter((item)=>item!=event.target.value)]);
  }
};


    return <div>
        <h1>Select Your Skill </h1>
        <input type="checkbox" onChange={handleSkills} id="PHP" value="PHP" />
        <label htmlFor="PHP">PHP</label>
        <br></br>
        <input type="checkbox" onChange={handleSkills} id="JS" value="JS" />
        <label htmlFor="JS">JS</label>
        <br></br>
        <input type="checkbox" onChange={handleSkills} id="NODE" value="NODE" />
        <label htmlFor="NODE">NODE</label>
        <br></br>
        <input type="checkbox" onChange={handleSkills}  id="JAVA" value="JAVA" />
        <label htmlFor="JAVA">JAVA</label>
        <br></br>
        <input type="checkbox" onChange={handleSkills} id="PYTHON" value="PYTHON" />
        <label htmlFor="PYTHON">PYTHON</label>
        <br></br>
        <input type="checkbox" onChange={handleSkills} id="ANDROID" value="ANDROID" />
        <label htmlFor="ANDROID">ANDROID</label>
        <br></br>
 
        <h1 style={{color:"green"}}> My Skills : {skills.toString()}</h1>
    </div>
}

export default Skills;