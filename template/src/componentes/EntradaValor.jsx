import "./EntradaValor.css"

function EntradaValor({valor, setValor}){

    return(
        <div className="card">

            <h3>Valor da Compra</h3>

            <input type="number" placeholder="Digite" value={valor}
            onChange={(e) => setValor(e.target.value)} />
        </div>
    )
}
export default EntradaValor;