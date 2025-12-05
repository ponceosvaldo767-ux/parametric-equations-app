// app.js

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadTheoryModule();
    loadGraphingModule();
    loadContextModule();
    loadReportModule();
}

function loadTheoryModule() {
    const theoryContent = document.getElementById('teoria-content');
    if (theoryContent) {
        theoryContent.innerHTML = `
            <h3>Ecuaciones Paramétricas</h3>
            <p>Las ecuaciones paramétricas son representaciones de curvas en el espacio usando un parámetro t.</p>
            <h3>Funciones Vectoriales</h3>
            <p>Las funciones vectoriales asignan un vector a cada valor de un parámetro.</p>
            <h3>Aplicaciones Reales</h3>
            <p>Aplicaciones en física, ingeniería y análisis de trayectorias.</p>
            <h3>Ejemplos Básicos</h3>
            <p>Circunferencia: x(t) = cos(t), y(t) = sin(t) con t ∈ [0, 2π]</p>
        `;
    }
}

function loadGraphingModule() {
    const graphButton = document.getElementById('graficar-btn');
    const exampleButton = document.getElementById('ejemplo-btn');
    const descargarGraficaBtn = document.getElementById('descargar-grafica-btn');
    
    if (graphButton) {
        graphButton.addEventListener('click', () => {
            const xFunction = document.getElementById('x-input').value;
            const yFunction = document.getElementById('y-input').value;
            const tMin = parseFloat(document.getElementById('t-min').value);
            const tMax = parseFloat(document.getElementById('t-max').value);
            
            if (xFunction && yFunction && !isNaN(tMin) && !isNaN(tMax)) {
                plotGraph(xFunction, yFunction, tMin, tMax);
            } else {
                alert('Por favor, ingresa funciones válidas y rango de t.');
            }
        });
    }
    
    if (exampleButton) {
        exampleButton.addEventListener('click', loadExampleProblem);
    }
    
    if (descargarGraficaBtn) {
        descargarGraficaBtn.addEventListener('click', downloadGraphImage);
    }
}

function plotGraph(xFunction, yFunction, tMin, tMax) {
    try {
        const points = 200;
        const tValues = Array.from({length: points}, (_, i) => tMin + (tMax - tMin) * i / (points - 1));
        const xValues = [];
        const yValues = [];
        
        for (let t of tValues) {
            try {
                const x = math.evaluate(xFunction, {t});
                const y = math.evaluate(yFunction, {t});
                xValues.push(x);
                yValues.push(y);
            } catch (e) {
                console.error('Error evaluando funciones en t =', t, e);
            }
        }
        
        const trace = {
            x: xValues,
            y: yValues,
            mode: 'lines',
            type: 'scatter',
            line: {color: '#1f77b4', width: 2}
        };
        
        const layout = {
            title: 'Gráfica de Ecuaciones Paramétricas',
            xaxis: { title: 'X' },
            yaxis: { title: 'Y' },
            hovermode: 'closest'
        };
        
        Plotly.newPlot('grafica', [trace], layout);
    } catch (error) {
        alert('Error al graficar: ' + error.message);
    }
}

function loadContextModule() {
    const contextoInput = document.getElementById('contexto-input');
    const autorInput = document.getElementById('autor-input');
    const fechaInput = document.getElementById('fecha-input');
    
    if (contextoInput && autorInput && fechaInput) {
        window.saveContext = function() {
            const projectData = {
                contexto: contextoInput.value,
                autor: autorInput.value,
                fecha: fechaInput.value
            };
            localStorage.setItem('projectData', JSON.stringify(projectData));
            alert('Datos guardados correctamente');
        };
    }
}

function loadReportModule() {
    const reportButton = document.getElementById('generar-reporte-btn');
    if (reportButton) {
        reportButton.addEventListener('click', generateReport);
    }
}

function generateReport() {
    try {
        const projectData = JSON.parse(localStorage.getItem('projectData')) || {};
        const xFunction = document.getElementById('x-input').value;
        const yFunction = document.getElementById('y-input').value;
        const tMin = document.getElementById('t-min').value;
        const tMax = document.getElementById('t-max').value;
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        
        // Título
        doc.setFontSize(18);
        doc.setFont(undefined, 'bold');
        doc.text('Reporte de Ecuaciones Paramétricas', 20, 20);
        
        // Línea separadora
        doc.setDrawColor(0, 123, 255);
        doc.line(20, 25, 190, 25);
        
        // Información del documento
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        
        let yPosition = 35;
        
        // Autor
        doc.setFont(undefined, 'bold');
        doc.text('Autor:', 20, yPosition);
        doc.setFont(undefined, 'normal');
        doc.text(projectData.autor || 'No especificado', 50, yPosition);
        
        // Fecha
        yPosition += 10;
        doc.setFont(undefined, 'bold');
        doc.text('Fecha:', 20, yPosition);
        doc.setFont(undefined, 'normal');
        doc.text(projectData.fecha || new Date().toLocaleDateString(), 50, yPosition);
        
        // Contexto
        yPosition += 15;
        doc.setFont(undefined, 'bold');
        doc.text('Contexto del Problema:', 20, yPosition);
        
        yPosition += 8;
        doc.setFont(undefined, 'normal');
        const contextoText = projectData.contexto || 'No especificado';
        const splitText = doc.splitTextToSize(contextoText, 170);
        doc.text(splitText, 20, yPosition);
        
        yPosition += splitText.length * 5 + 10;
        
        // Ecuaciones paramétricas
        doc.setFont(undefined, 'bold');
        doc.text('Ecuaciones Paramétricas:', 20, yPosition);
        
        yPosition += 8;
        doc.setFont(undefined, 'normal');
        doc.text(`x(t) = ${xFunction || 'No especificada'}`, 20, yPosition);
        yPosition += 5;
        doc.text(`y(t) = ${yFunction || 'No especificada'}`, 20, yPosition);
        yPosition += 5;
        doc.text(`Rango de t: [${tMin || '0'}, ${tMax || '2π'}]`, 20, yPosition);
        
        yPosition += 10;
        
        // Capturar la gráfica
        const grafica = document.getElementById('grafica');
        if (grafica && grafica.children.length > 0) {
            doc.setFont(undefined, 'bold');
            doc.text('Gráfica:', 20, yPosition);
            yPosition += 8;
            
            // Convertir la gráfica a imagen usando Plotly
            Plotly.downloadImage(grafica, {
                format: 'png',
                width: 800,
                height: 600,
                filename: 'temp_graph'
            }).then(() => {
                // Si Plotly logra guardar, continuamos de otra forma
                // Por ahora, usamos canvas como alternativa
                captureGraphAsImage(doc, grafica, yPosition);
            }).catch(() => {
                // Si falla, intentamos con canvas
                captureGraphAsImage(doc, grafica, yPosition);
            });
        } else {
            doc.setFont(undefined, 'italic');
            doc.text('(No hay gráfica para mostrar)', 20, yPosition);
        }
        
        // Guardar PDF de inmediato (sin esperar la imagen)
        setTimeout(() => {
            doc.save('reporte_ecuaciones_parametricas.pdf');
            alert('Reporte PDF generado correctamente: reporte_ecuaciones_parametricas.pdf');
        }, 100);
        
    } catch (error) {
        console.error('Error completo:', error);
        alert('Error generando reporte: ' + error.message);
    }
}

// Función auxiliar para capturar la gráfica
function captureGraphAsImage(doc, grafica, yPosition) {
    try {
        // Usar html2canvas para capturar el elemento
        if (typeof html2canvas !== 'undefined') {
            html2canvas(grafica, { scale: 2 }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const imgWidth = 170;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                
                if (yPosition + imgHeight > doc.internal.pageSize.height - 20) {
                    doc.addPage();
                    yPosition = 20;
                }
                
                doc.addImage(imgData, 'PNG', 20, yPosition, imgWidth, imgHeight);
                doc.save('reporte_ecuaciones_parametricas.pdf');
            });
        }
    } catch (error) {
        console.warn('No se pudo capturar la imagen:', error);
    }
}

// Ejemplos de problemas para pruebas
const EJEMPLOS = [
    {
        nombre: 'Circunferencia',
        x: 'cos(t)',
        y: 'sin(t)',
        tMin: 0,
        tMax: '2*pi',
        contexto: 'Problema 1: Grafica la circunferencia unitaria. Una circunferencia de radio 1 centrada en el origen se puede describir usando ecuaciones paramétricas.'
    },
    {
        nombre: 'Lemniscata de Bernoulli',
        x: 'cos(t)/(1 + sin(t)^2)',
        y: 'sin(t)*cos(t)/(1 + sin(t)^2)',
        tMin: 0,
        tMax: '2*pi',
        contexto: 'Problema 2: Grafica la lemniscata de Bernoulli. Esta curva tiene forma de ocho infinito.'
    },
    {
        nombre: 'Espiral de Arquímedes',
        x: 't * cos(t)',
        y: 't * sin(t)',
        tMin: 0,
        tMax: '4*pi',
        contexto: 'Problema 3: Grafica la espiral de Arquímedes. La distancia desde el origen aumenta linealmente con el ángulo.'
    },
    {
        nombre: 'Trocoide',
        x: '3*cos(t) - cos(3*t)',
        y: '3*sin(t) - sin(3*t)',
        tMin: 0,
        tMax: '2*pi',
        contexto: 'Problema 4: Grafica una trocoide. Es la curva trazada por un punto en una circunferencia que rueda sobre otra.'
    }
];

function loadExampleProblem() {
    // Seleccionar un ejemplo aleatorio
    const ejemplo = EJEMPLOS[Math.floor(Math.random() * EJEMPLOS.length)];
    
    // Cargar las funciones en los campos
    document.getElementById('x-input').value = ejemplo.x;
    document.getElementById('y-input').value = ejemplo.y;
    document.getElementById('t-min').value = ejemplo.tMin;
    document.getElementById('t-max').value = ejemplo.tMax;
    
    // Cargar el contexto
    document.getElementById('contexto-input').value = ejemplo.contexto;
    document.getElementById('autor-input').value = 'Sistema de Ejemplos';
    document.getElementById('fecha-input').valueAsDate = new Date();
    
    // Graficar automáticamente
    setTimeout(() => {
        plotGraph(ejemplo.x, ejemplo.y, ejemplo.tMin, parseFloat(math.evaluate(ejemplo.tMax)));
    }, 100);
    
    // Mostrar mensaje
    alert(`Se cargó el ejemplo: ${ejemplo.nombre}\n\n${ejemplo.contexto}`);
}

// Función para descargar la gráfica como imagen PNG
function downloadGraphImage() {
    try {
        const grafica = document.getElementById('grafica');
        
        if (!grafica || grafica.children.length === 0) {
            alert('Por favor, genera una gráfica primero.');
            return;
        }
        
        // Usar Plotly para descargar directamente
        Plotly.downloadImage(grafica, {
            format: 'png',
            width: 1200,
            height: 800,
            filename: 'grafica_ecuaciones_parametricas'
        });
        
    } catch (error) {
        console.error('Error descargando gráfica:', error);
        alert('Error al descargar la gráfica: ' + error.message);
    }
}