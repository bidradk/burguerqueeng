import "./BotaoCalcular.css"
function BotaoCalcular({calcular}){
    return(
        <div>

            <button onClick={calcular}>Calcular Desconto</button>
        </div>
    )
}
export default BotaoCalcular;