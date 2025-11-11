import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar />
      <Card title="Card Title 1" content="This is the content of card 1." />
      <Card title="Card Title 2" content="This is the content of card 2." />
      <Card title="Card Title 3" content="This is the content of card 3." />
    </div>
  )
}

export default App


 