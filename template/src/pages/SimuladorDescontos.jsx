import { useState } from "react";

import EntradaValor from "../componentes/EntradaValor";
import SeletorCliente from "../componentes/SeletorCliente";
import BotaoCalcular from "../componentes/BotaoCalcular";
import Resultado from "../componentes/Resultado";

function SimuladorDescontos(){
    const [valor, setValor] = useState("");
    const [cliente, setCliente] = useState("");
    const [resultado, setResultado] = useState("");
    const [mensagem, setMensagem] =  useState("");


    const calcularDesconto = () => {
        if(valor === "" ){
            setResultado("Digite o valor do combo.")
            setMensagem(null);
        }
        else if(cliente === ""){
            setResultado("Selecione o tipo de cliente")
            setMensagem("")
        } else{


            let desconto = 0;
            switch(cliente){
                case "vip":
                    desconto = 0.20
                    break

                case "funcionario":
                    desconto = 0.30
                    break

                case "parceiro":
                    desconto = 0.15
                    break

                case "comum":
                    desconto = 0.05
                    break

                default:
                    setMensagem("Selecione o tipo de cliente!");
                    
            }

            const valorFinal = valor - (valor * desconto)
            setResultado("O valor final do combo é R$ " + valorFinal.toFixed(2))

            setMensagem("Agradeçemos pela preferência!")

        }
    }
    return(
        <>
         <div className="card-geral">
        
        

        <div className="container">
            <h2>&copy; Simulador de Descontos</h2>

            <EntradaValor valor={valor} setValor={setValor} />
            <SeletorCliente cliente={cliente} setCliente={setCliente} />
            <BotaoCalcular calcular={calcularDesconto} />
            <Resultado resultado={resultado} mensagem={mensagem}/>
            

        </div>
        </div>
        

        </>
    )
    
}
export default SimuladorDescontos;