import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import Tooltip from "./components/Tooltip"
import {useState} from "react"


function App() {
  const [visible, setVisible] = useState(true)
  const toggle = () => setVisible(prev => !prev)
  
  return (
    <>
      <Tooltip theme="dark" x={100} y={100} openMessage={() => console.log("link clicked")} visible={visible}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="blue" x={100} y={250} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="green" x={100} y={400} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="magenta" x={100} y={550} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="light" x={500} y={100} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="lavender" x={500} y={250} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="pinkish" x={500} y={400} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <Tooltip theme="mint" x={500} y={550} visible={visible} toggle={toggle}>
        <Tooltip.Title>Archive notes</Tooltip.Title>
        <Tooltip.Content>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Content>
      </Tooltip>
      <button onClick={toggle}>Toggle</button>
    </>
  )
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<StrictMode><App /></StrictMode>);
