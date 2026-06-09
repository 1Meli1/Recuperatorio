const formulario = document.getElementById("formulario");


document.getElementById("tipo").addEventListener("change",()=>{

    let tipo = document.getElementById("tipo").value;
    let regreso = document.getElementById("regreso");
    
    if(tipo=="ida"){
        regreso.disabled=true;
        regreso.value="";
    }else{
        regreso.disabled=false;
    }


});


// Validaciones


function validarTipo(){

    let valor = document.getElementById("tipo").value;
    if(valor==""){
        errorTipo.innerHTML="Seleccione tipo de viaje";
        return false;
    }
    errorTipo.innerHTML="";
    return true;

}

//

function validarOrigen(){

    let valor=document.getElementById("origen").value;
    if(valor==""){
        errorOrigen.innerHTML="Seleccione origen";
        return false;
    }
    errorOrigen.innerHTML="";
    return true;
}

//

function validarDestino(){

    let valor=document.getElementById("destino").value;
    if(valor==""){
        errorDestino.innerHTML="Seleccione destino";
        return false;
    }
    if(valor==origen.value){
        errorDestino.innerHTML="Destino igual al origen";
        return false;
    }
    errorDestino.innerHTML="";
    return true;

}

//

function validarFechas(){

    let partida = new Date(
        document.getElementById("partida").value
    );
    let regreso = new Date(
        document.getElementById("regreso").value
    );
    let tipo = document.getElementById("tipo").value;
    
    if(document.getElementById("partida").value==""){
        errorPartida.innerHTML="Ingrese fecha partida";
        return false;
    }
    if(tipo=="idaVuelta"){
        if(document.getElementById("regreso").value==""){
            errorRegreso.innerHTML="Ingrese regreso";
            return false;
        }
        if(regreso <= partida){
            errorRegreso.innerHTML=
            "La fecha regreso debe ser mayor";
            return false;
        }
    }
    errorPartida.innerHTML="";
    errorRegreso.innerHTML="";
    return true;
}

//

function validarClase(){

    if(clase.value==""){
        errorClase.innerHTML="Seleccione clase";
        return false;
    }
    errorClase.innerHTML="";
    return true;
}

//

function validarAdultos(){

    if (adultos.value==""){
        errorAdultos.innerHTML = "Seleccione cantidad de pasajeros";
        return false;
    }
    errorAdultos.innerHTML="";
    return true;

}

//

function Codigo_Reserva(){
    let origenTexto=origen.value;
    let destinoTexto=destino.value;

    function centro(palabra){

        let letras=palabra.replaceAll(" ","");
        let mitad=Math.floor(letras.length/2);
        return letras.substring(
            mitad-1,
            mitad+2
        ).toUpperCase();
}

return centro(origenTexto)+centro(destinoTexto);

}

//

formulario.addEventListener("submit",(e)=>{

e.preventDefault();

let valido=true;


if(!validarTipo()) valido=false;
if(!validarOrigen()) valido=false;
if(!validarDestino()) valido=false;
if(!validarFechas()) valido=false;
if(!validarClase()) valido=false;
if(!validarAdultos()) valido=false;

if(valido){
    
    let codigo=Codigo_Reserva();
    resultado.innerHTML=
    `
    <h3>Reserva confirmada</h3>
    Código: <b>${codigo}</b>
    <br><br>
    Origen: ${origen.value}
    <br>
    Destino: ${destino.value}
    <br>
    Clase: ${clase.value}
    <br>
    Pasajeros:
    Adultos ${adultos.value},
    Niños ${ninos.value},
    Bebés ${bebes.value}
    `;
}

});
