
// import './App.css';
import Info from "./Info.js";
// import {PropTypes} from "prop-types"
import { useState } from 'react';

function App() {
  return (
    <div className="App">
      {/* <p>Welcome to the Inventory Management System!</p> */}
      <Info />
      <AddItem text="book" quantity={2}/>
      <AddItem text="phone"/>
      <AddItem />
      {/* <AddItem2 text="book" quantity={2}/>
      <AddItem2 text="phone"/>
      <AddItem2 /> */}
      <ButtonState />
    </div>
  );
}

function AddItem({ text, quantity }) { 
  let itemName = text ? text : "default";
  return (
    <>
      <form>
        <label for="text-form">Enter Item Name:</label>
        <input type="text" id="text-form" value={itemName} />
        {quantity ? <p>{quantity}</p> : <p>1</p>}
      </form>
    </>
  );
}

// Video 4:
// function AddItem2(props) { 
//   return (
//     <>
//       <form>
//         <label for="text-form">Enter Item Name:</label>
//         <input type="text" id="text-form" value={props.text} />
//         {props.quantity}
//       </form>
//     </>
//   );
// }

// The following is now deprecated:

// AddItem2.defaultProps = {
//   text: "default",
//   quantity: 1
// };

// AddItem2.propTypes = {
//   text: PropTypes.string,
//   number: PropTypes.number
// };

// Video 5:
function ButtonState() {

  const [title, setTitle] = useState("");
  const [count, setCount] = useState(0);

  const updateTitleClicked = () => {
    setTitle(`Clicked ${count} times`);
  }

  const updateCounterClicked = () => {
    setCount(count + 1);
  }
  return (
    <>
      <DataDisplay title={title} counter={count} />
      <button onClick={updateTitleClicked}>Update Title</button>
      <button onClick={updateCounterClicked}>Update Counter</button>
    </>
  )
}

function DataDisplay({ title, counter }) {
  return (
    <>
      <p>Title: {title}</p>
      <p>Counter: {counter}</p>
    </>
  );
}

export default App;
