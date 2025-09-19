import React, { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import { Card, Text } from "@mantine/core";
import StudentForm from "./StudentForm";

const StudentList = () => {
  const { students } = useContext(StudentContext);

  return (
    <div>
        <StudentForm/>
      {students.map((student) => (
        <Card key={student.id} shadow="sm" padding="lg" style={{ marginLeft:"900px",marginTop:"50px"}}>
           <div>
          <Text>Name: {student.name}</Text>
          <Text>Age: {student.age}</Text>
          <Text>Email:{student.email}</Text>
          <Text>Course:{student.course}</Text>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default StudentList;
