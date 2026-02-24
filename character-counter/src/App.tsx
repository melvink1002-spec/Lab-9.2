import { useState } from 'react'
import './App.css'
import { TextInput } from './components/TextInput/TextInput'
import { StatsDisplay } from './components/StatsDisplay/StatsDisplay';

function App() {
  const [text, setText] = useState("intialValue");

  const handleChange = (event: string) => {

    const newText = event;

    setText(newText);

  }

  return (
    <>
      <TextInput onTextChange={handleChange} />
      <StatsDisplay text = {text}/>
    </>
  )
}

export default App