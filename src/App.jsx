import { useState } from "react"

import Form from "./components/Form"
import List from "./components/List"

function App(){
  const [list, setList] = useState([])

  return(
    <div>

      <div className="header-app">
        <h1>Formulário de cadastro</h1>
        <p>Preenchas seus dados</p>
      </div>

      <div className="container-form">
        <Form 
          list={list}
          setList={setList}
        />
      </div>

      <div>
        <List 
          list={list}
          setList={setList}
        />
      </div>


    </div>
  )
}

export default App