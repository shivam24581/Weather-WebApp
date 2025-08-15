import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import InfoBox from './InfoBox.jsx';
import SearcgBox from './SearcgBox.jsx';
import WeatherApp from './WeatherApp.jsx';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import './App.css'


function App() {
  const [count, setCount] = useState(0)
  
const hellobutton =()=>{
  console.log("Hello, World!");
}
  return (
    <>
      <div className='info-box-bg'>
        <WeatherApp/>
        <InfoBox/>
      </div>
    </>
  )
}

export default App
