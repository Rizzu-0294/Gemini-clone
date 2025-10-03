import React from 'react'
import SideBar from './Components/sidebar/SideBar'
import Main from './Components/Main/Main'
import { GoogleGenAI } from "@google/genai";
import ContextProvider from './Context/Context';

function App() {
  
  return (
    <>
      <SideBar />
      <Main />  
    </>
  )
}


export default App