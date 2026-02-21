import './App.css'
import Input from "./component/input"
function App() {
    const handleIcon = () =>{
      alert("eye icon clicked")
    }

  return (
    <>
      <h1>Hello World</h1>
      <Input type="text" eyeIcon={false}/>
      <Input type="password" eyeIcon={true} userFunction={handleIcon}/>
      <Input type="email" eyeIcon={false}/>
      <Input type="number" eyeIcon={false}/>

    </>
  )
}

export default App
