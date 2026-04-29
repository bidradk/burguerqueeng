import "./Resultado.css"

function Resultado({resultado, mensagem}){
    return(
        <div>
            <p>{resultado}</p>
            <p>{mensagem}</p>
        </div>
    )
}
export default Resultado;