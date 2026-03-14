const destinoInput = document.getElementById('destino');
const duracionInput = document.getElementById('duracion');
const presupuestoInput = document.getElementById('presupuesto');
const transporteInput = document.getElementById('transporte');
const alojamientoInput = document.getElementById('alojamiento');
const comidaInput = document.getElementById('comida');
const actividadesInput = document.getElementById('actividades');
const calcularBtn = document.getElementById('calcular-btn');
const resultadoDiv = document.getElementById('resultado');

function validarDestino(destinoInput) {
  let destino = destinoInput.value.trim();
  if (destino === '' || destino.length < 3 || !/^[a-zA-Z\s]+$/.test(destino)) {
    return false;
  }
  return true;
}

function validarDuracion(duracionInput) {
  const duracion = parseInt(duracionInput.value);
    if (isNaN(duracion) || duracion <= 0) {
      return false;
    }
    return true;
}

function validarPresupuesto(presupuestoInput) {
  const presupuesto = parseFloat(presupuestoInput.value);
  if (presupuestoInput.value.trim() === '' || isNaN(presupuesto) || presupuesto <= 0) {
    return false;
  }
  return true;
}
function validarTransporte(transporteInput) {
    const transporte = parseFloat(transporteInput.value);
    if (transporteInput.value.trim() === '' || isNaN(transporte) || transporte < 0) {
        return false;
    }
    return true;
}
function validarAlojamiento(alojamientoInput) {
    const alojamiento = parseFloat(alojamientoInput.value);
    if (alojamientoInput.value.trim() === '' || isNaN(alojamiento) || alojamiento < 0) {
        return false;
    }
    return true;
}
function validarComida(comidaInput) {
    const comida = parseFloat(comidaInput.value);
    if (comidaInput.value.trim() === '' || isNaN(comida) || comida < 0) {
        return false;
    }
    return true;
}
function validarActividades(actividadesInput) {
    const actividades = parseFloat(actividadesInput.value);
    if (actividadesInput.value.trim() === '' || isNaN(actividades) || actividades < 0) {
        return false;
    }
    return true;
}

function mostrarError(idError, mensaje) {
    document.getElementById(idError).textContent = mensaje;
}

function limpiarErrores() {
    document.getElementById("error-destino").textContent = "";
    document.getElementById("error-duracion").textContent = "";
    document.getElementById("error-presupuesto").textContent = "";
    document.getElementById("error-transporte").textContent = "";
    document.getElementById("error-alojamiento").textContent = "";
    document.getElementById("error-comida").textContent = "";
    document.getElementById("error-actividades").textContent = "";
}

function generarTarjeta(datos) {
    return `
        <p><strong>Destino:</strong> ${datos.destino}</p>
        <p><strong>Duración:</strong> ${datos.duracion} días</p>
        <p><strong>Presupuesto disponible:</strong> $${datos.presupuesto}</p>
        <p><strong>Costo de transporte:</strong> $${datos.transporte}</p>
        <p><strong>Alojamiento por noche:</strong> $${datos.alojamiento}</p>
        <p><strong>Comida diaria:</strong> $${datos.comida}</p>
        <p><strong>Actividades diarias:</strong> $${datos.actividades}</p>
    `;
}

document.getElementById("tripForm").addEventListener("submit", function (evento) {

    
    evento.preventDefault();
    limpiarErrores();

    let destino = document.getElementById("destino").value;
    let duracion = document.getElementById("duracion").value;
    let presupuesto = document.getElementById("presupuesto").value;
    let transporte = document.getElementById("transporte").value;
    let alojamiento = document.getElementById("alojamiento").value;
    let comida = document.getElementById("comida").value;
    let actividades = document.getElementById("actividades").value;

    if (!validarDestino(document.getElementById("destino"))) {
        mostrarError("error-destino", "El destino es obligatorio, debe tener al menos 3 caracteres y solo contener letras.");
        return;
    }
    if (!validarDuracion(document.getElementById("duracion"))) {
        mostrarError("error-duracion", "La duración debe ser un número mayor a 0.");
        return;
    }
    if (!validarPresupuesto(document.getElementById("presupuesto"))) {
        mostrarError("error-presupuesto", "El presupuesto es obligatorio y debe ser mayor a 0.");
        return;
    }
    if (!validarTransporte(document.getElementById("transporte"))) {
        mostrarError("error-transporte", "El costo de transporte es obligatorio y no puede ser negativo.");
        return;
    }
    if (!validarAlojamiento(document.getElementById("alojamiento"))) {
        mostrarError("error-alojamiento", "El costo de alojamiento es obligatorio y no puede ser negativo.");
        return;
    }
    if (!validarComida(document.getElementById("comida"))) {
        mostrarError("error-comida", "El costo de comida es obligatorio y no puede ser negativo.");
        return;
    }
    if (!validarActividades(document.getElementById("actividades"))) {
        mostrarError("error-actividades", "El costo de actividades es obligatorio y no puede ser negativo.");
        return;
    }

    
    let datosViaje = {
        destino: destino,
        duracion: duracion,
        presupuesto: presupuesto,
        transporte: transporte,
        alojamiento: alojamiento,
        comida: comida,
        actividades: actividades,
    };

    let duracionNum = parseInt(duracion);
    let presupuestoNum = parseFloat(presupuesto);
    let transporteNum = parseFloat(transporte);
    let alojamientoNum = parseFloat(alojamiento);
    let comidaNum = parseFloat(comida);
    let actividadesNum = parseFloat(actividades);

    let costoTransporte = transporteNum;
    let costoAlojamiento = alojamientoNum * duracionNum;
    let costoComida = comidaNum * duracionNum;
    let costoActividades = actividadesNum * duracionNum;
    let costoTotal = costoTransporte + costoAlojamiento + costoComida + costoActividades;
    let gastoDiario = costoTotal / duracionNum;
    let diferencia = presupuestoNum - costoTotal;

    document.getElementById('resDestino').textContent = destino;
    document.getElementById('resDuracion').textContent = duracion + ' días';
    document.getElementById('resPresupuesto').textContent = '$' + presupuestoNum.toLocaleString();
    document.getElementById('costoTransporte').textContent = '$' + costoTransporte.toLocaleString();
    document.getElementById('costoAlojamiento').textContent = '$' + costoAlojamiento.toLocaleString();
    document.getElementById('costoComida').textContent = '$' + costoComida.toLocaleString();
    document.getElementById('costoActividades').textContent = '$' + costoActividades.toLocaleString();
    document.getElementById('costoTotal').textContent = '$' + costoTotal.toLocaleString();
    document.getElementById('gastoDiario').textContent = '$' + gastoDiario.toFixed(0);

    let economico = document.getElementById('catEconomico');
    let moderado = document.getElementById('catModerado');
    let lujoso = document.getElementById('catLujoso');
    economico.style.display = 'none';
    moderado.style.display = 'none';
    lujoso.style.display = 'none';
    if (gastoDiario < 100000) {
        economico.style.display = 'inline';
    } else if (gastoDiario < 300000) {
        moderado.style.display = 'inline';
    } else {
        lujoso.style.display = 'inline';
    }

    let resultSuccess = document.getElementById('resultSuccess');
    let resultDanger = document.getElementById('resultDanger');
    if (diferencia >= 0) {
        resultSuccess.style.display = 'block';
        resultDanger.style.display = 'none';
        document.getElementById('sobrante').textContent = '$' + diferencia.toLocaleString();
    } else {
        resultSuccess.style.display = 'none';
        resultDanger.style.display = 'block';
        document.getElementById('faltante').textContent = '$' + Math.abs(diferencia).toLocaleString();
    }

    document.getElementById("summaryGrid").innerHTML = generarTarjeta(datosViaje);
    document.querySelector(".form-section").style.display = "none";
    document.getElementById("resultsSection").style.display = "block";

});

document.getElementById("btnReset").addEventListener("click", function() {
   
    limpiarErrores();
    document.getElementById("tripForm").reset();
    document.querySelector(".form-section").style.display = "block";
    document.getElementById("resultsSection").style.display = "none";
    document.getElementById("summaryGrid").innerHTML = "";
    document.getElementById('resDestino').textContent = '-';
    document.getElementById('resDuracion').textContent = '-';
    document.getElementById('resPresupuesto').textContent = '-';
    document.getElementById('costoTransporte').textContent = '$0';
    document.getElementById('costoAlojamiento').textContent = '$0';
    document.getElementById('costoComida').textContent = '$0';
    document.getElementById('costoActividades').textContent = '$0';
    document.getElementById('costoTotal').textContent = '$0';
    document.getElementById('gastoDiario').textContent = '$0';
    document.getElementById('catEconomico').style.display = 'none';
    document.getElementById('catModerado').style.display = 'none';
    document.getElementById('catLujoso').style.display = 'none';
    document.getElementById('resultSuccess').style.display = 'none';
    document.getElementById('resultDanger').style.display = 'none';
});
