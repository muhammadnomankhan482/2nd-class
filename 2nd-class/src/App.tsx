import './App.css'
import Counter from './component/counter'
import Input from "./component/input"
function App() {
    const handleIcon = () =>{
      alert("eye icon clicked")
    }

  return (
    <>
      <h1>Tasbeeh counter</h1>

      <Counter />
      <Input type="text" eyeIcon={false} placeholder='Enter your name' alt=''/>
      <Input type="number" eyeIcon={false} placeholder='Enter your number'/>
      <Input type="password" eyeIcon={true} userFunction={handleIcon} placeholder='Enter your password'/>
      <Input type="email" eyeIcon={false} placeholder='Enter your email'/>
    </>
  )
}

export default App
