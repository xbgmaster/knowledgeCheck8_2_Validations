import { useState } from 'react'
import './App.css'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import UsernameForm from './UsernameForm'
import ColorForm from './ColorForm'
import FeedbackForm from './FeedbackForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Form Validation Examples</h1>
      <div className="container">
        <LoginForm />
      </div>
      <hr />
      <div className="container">
      <RegisterForm />
      </div>
      <hr />
      <div className="container">
        <UsernameForm />
      </div>
      <hr />
      <div className="container">
        <ColorForm />
      </div>
      <hr />
      <div className="container">
        <FeedbackForm />
      </div>
    </>
  )
}

export default App
