import React from 'react'
import Usestate from '../components/Usestate'
import Card from '../components/card'

function State_prob() {
  let data = [
  { id: 1, name: "Alex Rivera", age: 28, gender: "Non-binary", email: "alex.r@example.com", image: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Jordan Smith", age: 34, gender: "Male", email: "j.smith@example.com", image: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Sam Taylor", age: 22, gender: "Female", email: "s.taylor@example.com", image: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "Riley Cho", age: 31, gender: "Female", email: "riley.c@example.com", image: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "Morgan Lee", age: 45, gender: "Male", email: "m.lee@example.com", image: "https://i.pravatar.cc/150?u=5" },
  { id: 6, name: "Casey Mack", age: 27, gender: "Non-binary", email: "casey.m@example.com", image: "https://i.pravatar.cc/150?u=6" },
  { id: 7, name: "Jamie Vost", age: 39, gender: "Male", email: "jamie.v@example.com", image: "https://i.pravatar.cc/150?u=7" },
  { id: 8, name: "Skyler Park", age: 25, gender: "Female", email: "s.park@example.com", image: "https://i.pravatar.cc/150?u=8" },
  { id: 9, name: "Quinn Moore", age: 52, gender: "Male", email: "q.moore@example.com", image: "https://i.pravatar.cc/150?u=9" },
  { id: 10, name: "Taylor Reed", age: 30, gender: "Female", email: "t.reed@example.com", image: "https://i.pravatar.cc/150?u=10" }
];
  return (
    <div>
      <Usestate/>
      {/* <Card name={'Narin'} age={60} gender={'female'} email={'narin@gamil.com'} img={'https://i.pinimg.com/736x/58/fc/6c/58fc6c162899a900bf389aafa02091a8.jpg'} /> */}
      <div className='grid grid-cols-2'>
        {
        data.map(e=>(
          <Card name={e.name} age={e.age} gender={e.gender} email={e.email} img={e.img}/>
        ))
      }
      </div>
    </div>
  )
}

export default State_prob
