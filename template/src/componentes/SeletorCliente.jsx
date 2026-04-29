import "./SeletorCliente.css"

function SeletorCliente({ setCliente}){
    return(
        <div className="card">

            <h3>Tipo de Cliente</h3>

            <select onChange={(e) => setCliente(e.target.value)}>

                <option value="">Escolha...</option>
                <option value="comum">Cliente Comum</option>
                <option value="vip">Cliente Vip</option>
                <option value="funcionario">Funcionários</option>
                <option value="parceiro">Parceiro</option>
                
            </select>
        </div>
    )
}
export default SeletorCliente;