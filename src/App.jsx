import React, { useState } from 'react'

const App = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  return (
    <div>
      <h1>name - {name}</h1>
      <h1>email - {email}</h1>
      <h1>password - {password}</h1>
      <form onSubmit={(e) =>{
        e.preventDefault()
        console.log(name, email, password)
        setName('')
        setEmail('')
          setPassword('')
        
      }} action="">
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='name' />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder='email' />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder='password' />
        <input type="submit" value="lets go" />
      </form>
    </div>
  )
}

export default App