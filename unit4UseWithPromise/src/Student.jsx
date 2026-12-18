import {use} from 'react'
const studentPromise = new Promise((resolve)=>{
    setTimeout(()=>{
        resolve({
            name: "Nishita",
            course: "React JS"
        });
    }, 2000);
});

export default function Student(){
    const student=use(studentPromise);
    return(
        <div>
            <h2>Student Details</h2>
            <p>Name: {student.name}</p>
            <p>Course: {student.course}</p>
        </div>
    );
}