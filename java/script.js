async function obtenerClima(){
    var ciudad = document.getElementById("ciudad").value;
    var apikey="e4a9ecbe989e53b4d0c1b91d537cc82f";
    var url= `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apikey}&units=metric&lang=es`;
    try{
        var respuesta = await fetch(url);
        if(!respuesta.ok){
            throw new Error("ciudad no encontrada"); 
        }
        var datos=await respuesta.json();
        document.getElementById("resultado").innerHTML=`El clima en ${ciudad} es ${datos.weather[0].description} con una temperatura de ${datos.main.temp}°C.`;
    }
    catch(error){
        document.getElementById("resultado").innerHTML="Error al obtener el clima" + error.message;
    }
}