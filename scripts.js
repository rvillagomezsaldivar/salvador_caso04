// Libreria javascript
function CalculoCalorias() {

    //Declaramos nuestras variables

    let comida, tamaño; //Entrada
    let calorias; //Salida

    //Fase 1: Entrada de datos

    comida = document.getElementById("comida").value;
    tamaño = document.getElementById("porcion").value;

    //Fase 2: Proceso de datos

    //Condition with if and else , Dependig of the foof and portion;
    //If the food is the option one ;
    
    if ( comida == "1" ) {
        if ( tamaño == "A" ) {
            calorias = "300-400";
        } else if ( tamaño == "B" ) {
            calorias = "400-600";
        } else if ( tamaño == "C" ) {
            calorias = "600-800";
        }
    }

    //If the food is the option two;
    
    if ( comida == "2" ) {
        if ( tamaño == "A" ) {
            calorias = "500-700";
        } else if ( tamaño == "B" ) {
            calorias = "700-900";
        } else if ( tamaño == "C" ) {
            calorias = "900-1200";
        }
    }

    //If the food is the option three;

    if ( comida == "3" ) {
        if ( tamaño == "A" ) {
            calorias = "400-600";
        } else if ( tamaño == "B" ) {
            calorias = "600-800";
        } else if ( tamaño == "C" ) {
            calorias = "800-1000";
        }
    }

    //If the food is the option four;

    if ( comida == "4" ) {
        if ( tamaño == "A" ) {
            calorias = "150-250";
        } else if ( tamaño == "B" ) {
            calorias = "250-400";
        } else if ( tamaño == "C" ) {
            calorias = "400-600";
        }
    }

    //Fase 3: Salida de datos

    document.getElementById("resultados").innerHTML =
    "<h1><u>RESUMEN DE LA ALIMENTACIÓN ELEGIDA:</u></h1>"+"<br>"+
    "El tipo de comida seleccionado N."+comida+"<br>"+
    "Tamaño de porcion seleccionada: "+tamaño+"<br>"+
    "Rango aproximado de calorías a consumir: "+calorias;


}

function NuevaConsulta() {
    document.getElementById("frmCalorias").reset();
    document.getElementById("resultados").innerHTML="";
    
}