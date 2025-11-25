// Datos de entrada y salida
const entradas = {
    'lunes-semana1': 70,
    'miercoles-semana1': 100,
    'viernes-semana1': 150,
    'lunes-semana2': 70,
    'miercoles-semana2': 100,
    'viernes-semana2': 150
};

const salidas = {
    'lunes-semana1': 36,
    'martes-semana1': 38,
    'miercoles-semana1': 75,
    'jueves-semana1': 22,
    'viernes-semana1': 49,
    'lunes-semana2': 62,
    'martes-semana2': 126,
    'miercoles-semana2': 132,
    'jueves-semana2': 0,
    'viernes-semana2': 23
};

// Días sin stock disponible (aunque la salida sea 0)
const diasSinStock = ['jueves-semana2'];

// Días de la semana
const diasSemana = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];

// Calcular stock día por día
function calcularStock() {
    let stock = 50; // Stock inicial
    const stockPorDia = [];
    
    // Semana 1
    const semana1 = [];
    diasSemana.forEach((dia, index) => {
        const key = `${dia}-semana1`;
        const entrada = entradas[key] || 0;
        const salida = salidas[key] || 0;
        
        // Las entradas ocurren a primera hora, así que se suman antes de las salidas
        stock += entrada;
        const stockAntesSalida = stock;
        
        // Verificar si hay suficiente stock para la salida
        if (stock >= salida) {
            stock -= salida;
        } else {
            // Si no hay suficiente stock, se vende lo que hay disponible
            stock = 0;
        }
        
        semana1.push({
            dia: dia.charAt(0).toUpperCase() + dia.slice(1),
            entrada: entrada,
            salida: salida,
            stockAntesSalida: stockAntesSalida,
            stockFinal: stock,
            sinStock: stockAntesSalida < salida || diasSinStock.includes(key)
        });
        
        stockPorDia.push({
            semana: 1,
            dia: dia,
            stock: stock
        });
    });
    
    // Semana 2
    const semana2 = [];
    diasSemana.forEach((dia, index) => {
        const key = `${dia}-semana2`;
        const entrada = entradas[key] || 0;
        const salida = salidas[key] || 0;
        
        // Las entradas ocurren a primera hora, así que se suman antes de las salidas
        stock += entrada;
        const stockAntesSalida = stock;
        
        // Verificar si hay suficiente stock para la salida
        if (stock >= salida) {
            stock -= salida;
        } else {
            // Si no hay suficiente stock, se vende lo que hay disponible
            stock = 0;
        }
        
        semana2.push({
            dia: dia.charAt(0).toUpperCase() + dia.slice(1),
            entrada: entrada,
            salida: salida,
            stockAntesSalida: stockAntesSalida,
            stockFinal: stock,
            sinStock: stockAntesSalida < salida || diasSinStock.includes(key)
        });
        
        stockPorDia.push({
            semana: 2,
            dia: dia,
            stock: stock
        });
    });
    
    return { semana1, semana2, stockFinal: stock };
}

// Renderizar tabla
function renderizarTabla(datos, elementoId) {
    const tbody = document.getElementById(elementoId);
    tbody.innerHTML = '';
    
    datos.forEach(item => {
        const tr = document.createElement('tr');
        tr.className = item.sinStock ? 'bg-red-50' : '';
        
        const tdDia = document.createElement('td');
        tdDia.className = 'border border-gray-300 px-4 py-2';
        tdDia.textContent = item.dia;
        
        const tdEntrada = document.createElement('td');
        tdEntrada.className = 'border border-gray-300 px-4 py-2 text-center';
        tdEntrada.textContent = item.entrada > 0 ? item.entrada : '-';
        if (item.entrada > 0) {
            tdEntrada.className += ' text-green-700 font-semibold';
        }
        
        const tdSalida = document.createElement('td');
        tdSalida.className = 'border border-gray-300 px-4 py-2 text-center';
        if (item.sinStock && item.salida === 0) {
            tdSalida.textContent = '0 (sin stock)';
            tdSalida.className += ' text-red-600 italic';
        } else {
            tdSalida.textContent = item.salida;
            if (item.salida > 0) {
                tdSalida.className += ' text-red-700 font-semibold';
            }
        }
        
        const tdStock = document.createElement('td');
        tdStock.className = 'border border-gray-300 px-4 py-2 text-center font-bold';
        tdStock.textContent = item.stockFinal;
        if (item.sinStock) {
            tdStock.className += ' text-red-600';
        } else if (item.stockFinal < 50) {
            tdStock.className += ' text-orange-600';
        } else {
            tdStock.className += ' text-blue-700';
        }
        
        tr.appendChild(tdDia);
        tr.appendChild(tdEntrada);
        tr.appendChild(tdSalida);
        tr.appendChild(tdStock);
        
        tbody.appendChild(tr);
    });
}

// Calcular totales
function calcularTotales() {
    const totalEntradas = Object.values(entradas).reduce((sum, val) => sum + val, 0);
    const totalSalidas = Object.values(salidas).reduce((sum, val) => sum + val, 0);
    
    document.getElementById('totalEntradas').textContent = totalEntradas;
    document.getElementById('totalSalidas').textContent = totalSalidas;
}

// Inicializar
function init() {
    const resultado = calcularStock();
    
    renderizarTabla(resultado.semana1, 'semana1');
    renderizarTabla(resultado.semana2, 'semana2');
    
    document.getElementById('stockFinal').textContent = resultado.stockFinal;
    
    calcularTotales();
}

// Ejecutar cuando se carga la página
document.addEventListener('DOMContentLoaded', init);

