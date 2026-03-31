//mainfile somrab dak data trov yk tv dak in main
import React, { createContext } from 'react'
import Usecontext from './Usecontext';
export const Mycontext= createContext()


function Providecontext() {
    const Data = [
  { id: 1, name: "Liam Smith", age: 28, gender: "Male", salary: 72000 },
  { id: 2, name: "Olivia Johnson", age: 34, gender: "Female", salary: 85000 },
  { id: 3, name: "Noah Williams", age: 45, gender: "Male", salary: 98000 },
  { id: 4, name: "Emma Brown", age: 22, gender: "Female", salary: 48000 },
  { id: 5, name: "Oliver Jones", age: 31, gender: "Non-binary", salary: 67000 },
  { id: 6, name: "Ava Garcia", age: 29, gender: "Female", salary: 71000 },
  { id: 7, name: "Elijah Miller", age: 52, gender: "Male", salary: 112000 },
  { id: 8, name: "Sophia Davis", age: 26, gender: "Female", salary: 59000 },
  { id: 9, name: "James Rodriguez", age: 38, gender: "Male", salary: 89000 },
  { id: 10, name: "Isabella Martinez", age: 41, gender: "Female", salary: 94000 },
  { id: 11, name: "Benjamin Hernandez", age: 33, gender: "Male", salary: 78000 },
  { id: 12, name: "Mia Lopez", age: 27, gender: "Female", salary: 62000 },
  { id: 13, name: "Lucas Gonzalez", age: 58, gender: "Male", salary: 115000 },
  { id: 14, name: "Charlotte Wilson", age: 30, gender: "Female", salary: 75000 },
  { id: 15, name: "Mason Anderson", age: 36, gender: "Male", salary: 82000 },
  { id: 16, name: "Amelia Thomas", age: 24, gender: "Female", salary: 51000 },
  { id: 17, name: "Ethan Taylor", age: 48, gender: "Male", salary: 105000 },
  { id: 18, name: "Harper Moore", age: 32, gender: "Non-binary", salary: 69000 },
  { id: 19, name: "Alexander Jackson", age: 39, gender: "Male", salary: 88000 },
  { id: 20, name: "Evelyn Martin", age: 25, gender: "Female", salary: 54000 }
];
  return (
    <div>
      <Mycontext.Provider value={Data}>
        <Usecontext/>
      </Mycontext.Provider>
    </div>
  )
}

export default Providecontext

