import { useState } from "react"

function sendUser(name, email, sexo, plano, terms, list, setList){
    //verificar nome
    if(name.trim().length === 0){
        alert("Preencha seu nome")
        return
    }

    //verificar email
    if(email.trim().length === 0){
        alert("Preencha seu email")
        return
    }

    //VERIFICAR SE EMAIL JÁ ESTA CADASTRADO
    const emailExiste = list.some(user => user.email === email)

    if(emailExiste){
        alert("Esse email já está cadastrado")
        return
    }

    //verificar sexo
    if(sexo.length === 0){
        alert("Selecione seu sexo")
        return
    }

    //verificar termos
    if(!terms){
        alert("Para se cadastrar você precisa concordar com os termos")
        return
    }

    //ADICIONAR DADOS A LISTA DO USUÁRIO
    const user = {
        name,
        email,
        sexo,
        plano,
        terms
    }

    //ENVIAR PARA A LISTA
    setList([...list, user])
}

function Form({list, setList}){
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [sexo, setSexo] = useState("")
    const [plano, setPlano] = useState("premium")
    const [terms, setTerms] = useState(false)

    return(
        <form action="">
            <input type="text" name="" id="nameInput" placeholder="Nome" 
                value={name}
                onChange={(e)=> setName(e.target.value)}
            />
            
            <input type="email" id="emailInput" placeholder="Email"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
            />

            <div>
                <h2>Sexo:</h2>

                <label htmlFor="">
                    <input type="radio" name="sex" id="" 
                        value="masculino"
                        onChange={(e)=> setSexo(e.target.value)}
                    />
                    Masculino
                </label>

                <label htmlFor="">
                    <input type="radio" name="sex" id="" 
                        value="feminino"
                        onChange={(e)=> setSexo(e.target.value)}
                    />
                    Feminino
                </label>
            </div>

            <div>
                <h2>Plano:</h2>
                <select name="" id=""
                    onChange={(e)=> setPlano(e.target.value)}
                >
                    <option value="premium">Premium</option>
                    <option value="standart">Standart</option>
                </select>
            </div>

            <div>
                <label htmlFor="">
                    <h2>Aceita os termos?</h2>
                    <input type="checkbox" name="" id="" 
                        onChange={(e)=>{
                            e.target.checked 
                                ? setTerms(true)
                                : serTerms(false)
                        }}
                    />
                </label>
            </div>

            <div>
                <button type="button" onClick={
                    ()=>{
                        sendUser(name, email, sexo, plano, terms, list, setList)
                    }
                }>
                    Enviar
                </button>
            </div>
            
        </form>
    )
}

export default Form