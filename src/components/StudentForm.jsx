import React, { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { TextInput, Button } from "@mantine/core";

const StudentForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const[email,setemail] = useState("");
  const[course,setcourse] = useState("");
  const { addStudent } = useContext(StudentContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && age && email && course) {
      addStudent({ name, age: Number(age),email,course });
      setName("");
      setAge("");
      setemail("");
      setcourse("");

    }
  };

  return (
    <>
    <div style={{display:"flex"}}>
    <div>  
          <h1 id="add">Add new Students</h1>
          <h2 id="add1">Fill in the information below to register a new student.</h2>
    </div>
    <div>
    <form onSubmit={handleSubmit} style={{backgroundColor:"rgba(216, 215, 212, 1)",padding:"40px",height:"500px",marginRight:"100px"}}>
      <TextInput
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        
        id="name"
      />
      <TextInput
        label="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter your age"
        style={{ marginTop: "10px"}}
        id="age"
      />
      <TextInput
      label="Email"
      value={email}
      onChange={(e) =>setemail(e.target.value)}
      
      placeholder="Enter your email"
      style={{ marginTop: "10px" }}
      id="email"
     />

     <TextInput
     label="course"
     value={course}
     onChange={(e) => setcourse(e.target.value)}
     
     placeholder="Enter your course"
      style={{ marginTop: "10px" }}
      id="course"
      />
      <Button type="submit" style={{}} id="btn-studentform">
        Add Student
      </Button>
    </form>
    </div>
    </div>
    </>
  );
};

export default StudentForm;
