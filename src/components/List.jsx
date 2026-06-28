function List({list, setList}){
    return(
        <div className="list-user">
            {
                list.map((item, index)=>(
                    <div key={index}>
                        <p>
                            Nome:
                            <span>
                                {item.name}
                            </span>
                        </p>
                        <p>
                            Email:
                            <span>
                                {item.email}
                            </span>
                        </p>
                        <p>
                            Sexo:
                            <span>
                                {item.sexo}
                            </span>
                        </p>
                        <p>
                            Plano:
                            <span>
                                {item.plano}
                            </span>
                        </p>

                    </div>
                ))
            }
        </div>
    )
}

export default List