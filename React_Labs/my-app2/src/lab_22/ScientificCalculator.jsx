import React, { useState } from 'react'
import './Calculator.css'

function ScientificCalculator() {
    const [exp,setExp]=useState('')
    const handleClick=(value)=>{
        if(value==="="){
            try{
                let expression = exp
                .replace(/sin/g,'Math.sin')
                .replace(/cos/g,'Math.cos')
                .replace(/tan/g,'Math.tan')
                .replace(/log/g,'Math.log')
                .replace(/√/g,'Math.sqrt')
                .replace(/exp/g,'Math.exp')
                .replace(/pow/g,'Math.pow')
                .replace(/π/g,'Math.PI')
                setExp(eval(expression))
            }
            catch(error){
                setExp('Error')
            }
        }
        else if(value=="AC"){
            setExp('')
        }
        else if(value=="⌦"){
            setExp(exp.slice(0,-1))
        }
        else{
            setExp(exp + value)
        }
    }
  return (
    <>
      <table border="1" align="center" spacing="0">
        <tr>
            <td colspan="4">
                <input type="text" id="mytext" value={exp}/>
            </td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("sin")}>sin</button></td>
            <td><button onClick={()=>handleClick("cos")}>cos</button></td>
            <td><button onClick={()=>handleClick("tan")}>tan</button></td>
            <td><button onClick={()=>handleClick("log")}>log</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("π")}>π</button></td>
            <td><button onClick={()=>handleClick("exp")}>exp</button></td>
            <td><button onClick={()=>handleClick("pow")}>pow</button></td>
            <td><button onClick={()=>handleClick("√")}>√</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("7")}>7</button></td>
            <td><button onClick={()=>handleClick("8")}>8</button></td>
            <td><button onClick={()=>handleClick("9")}>9</button></td>
            <td><button onClick={()=>handleClick("/")}>/</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("4")}>4</button></td>
            <td><button onClick={()=>handleClick("5")}>5</button></td>
            <td><button onClick={()=>handleClick("6")}>6</button></td>
            <td><button onClick={()=>handleClick("*")}>*</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("1")}>1</button></td>
            <td><button onClick={()=>handleClick("2")}>2</button></td>
            <td><button onClick={()=>handleClick("3")}>3</button></td>
            <td><button onClick={()=>handleClick("-")}>-</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("0")}>00</button></td>
            <td><button onClick={()=>handleClick("0")}>0</button></td>
            <td><button onClick={()=>handleClick("(")}>(</button></td>
            <td><button onClick={()=>handleClick(")")}>)</button></td>
        </tr>
        <tr>
            <td><button onClick={()=>handleClick("+")}>+</button></td>
            <td><button onClick={()=>handleClick("=")}>=</button></td>
            <td><button class="clear" onClick={()=>handleClick("AC")}>AC</button></td>
            <td><button onClick={()=>handleClick("⌦")}>⌦</button></td>
        </tr>
    </table>
    </>
  )
}

export default ScientificCalculator