import React from 'react'
import './App.css'

function App() {
  // let name = "Naveed"
  // let age = 18
  // function greet() {
  //   return "My name  is Naveed"
  // }
  let arr =["Naveed","Ahmad","Adeel","Khalil"]
  return (
    <>
    {/* <h1>hello {name} {greet()} jsx</h1> */}
    {/* <h1>{age>=18?'you can drive':'you can not drive'}</h1> */}
   {/* <h1 style={{
    backgroundColor:'red',
    color:'black',
   }}>hello </h1> */}

   {/* {age>18 ? <p style={{color:"green"}}>you are drive</p> : <p style={{color: "red"}}>you are not drive</p>} */}
      {/* {arr.map(function (item, index) {
        return <h1 key={index}>{item}</h1>
      })} */}
    <div>
      {/* <p>hello</p> */}
    </div>
    {React.createElement(
      'div', null, React.createElement(
        'p',null, 'hello'
      )
    )}
    </>
  )
}

export default App
