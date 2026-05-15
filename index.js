let nombre=document.getElementById("nombre")
let soltero=document.getElementById("soltero")
let edad=document.getElementById("edad")
let caja1=document.getElementById("caja1")
let boton=document.getElementById("boton")
let arreglo=[]

boton.addEventListener("click",suma)


function suma(){

    const objeto={
        r1:nombre.value,
        r2:soltero.value,
        r3:Number=edad.value,
    }
     arreglo.push(objeto)
    

     caja1.innerHTML=caja1.innerHTML+
     `<div>
     <p>${objeto.r1}</p>
     <p>${objeto.r2}</p>
     <p>${objeto.r3}</p>
     <hr>
     </div>`



}