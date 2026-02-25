let currentData = [];
let myChart = null;

// GENERACIÓN DE DATOS [cite: 12]
function generateRandomData() {
    currentData = Array.from({length: 20}, () => Math.floor(Math.random() * 100));
    document.getElementById('dataInput').value = currentData.join(', ');
    processData();
}

function processManualData() {
    const input = document.getElementById('dataInput').value;
    currentData = input.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    if(currentData.length < 20) alert("Mínimo 20 datos requeridos [cite: 12]");
    processData();
}

function processData() {
    if(currentData.length === 0) return;
    currentData.sort((a, b) => a - b);
    
    // CÁLCULOS ESTADÍSTICOS [cite: 13]
    const sum = currentData.reduce((a, b) => a + b, 0);
    const mean = (sum / currentData.length).toFixed(2);
    const min = currentData[0];
    const max = currentData[currentData.length - 1];
    
    document.getElementById('mean').innerText = mean;
    document.getElementById('range').innerText = max - min;
    // (Lógica de mediana y moda simplificada para el ejemplo)
    document.getElementById('median').innerText = currentData[Math.floor(currentData.length/2)];

    renderTable();
    updateChart('histogram');
}

// TABLA DE FRECUENCIAS [cite: 15]
function renderTable() {
    const counts = {};
    currentData.forEach(x => counts[x] = (counts[x] || 0) + 1);
    const tbody = document.querySelector('#freqTable tbody');
    tbody.innerHTML = '';
    
    let accFi = 0;
    Object.keys(counts).forEach(val => {
        let fi = counts[val];
        accFi += fi;
        let fr = (fi / currentData.length).toFixed(2);
        let Fr = (accFi / currentData.length).toFixed(2);
        
        tbody.innerHTML += `<tr><td>${val}</td><td>${fi}</td><td>${fr}</td><td>${accFi}</td><td>${Fr}</td></tr>`;
    });
}

// GRÁFICOS [cite: 16, 17, 18, 19]
function updateChart(type) {
    const ctx = document.getElementById('mainChart').getContext('2d');
    if(myChart) myChart.destroy();

    const labels = [...new Set(currentData)];
    const dataFi = labels.map(l => currentData.filter(d => d == l).length);

    let config = {
        type: type === 'ojiva' ? 'line' : 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Frecuencia',
                data: dataFi,
                backgroundColor: 'rgba(37, 99, 235, 0.5)',
                borderColor: '#2563eb',
                fill: type === 'ojiva'
            }]
        }
    };
    myChart = new Chart(ctx, config);
}

// COMBINATORIA [cite: 25]
function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

function calcCombinatoria() {
    const n = parseInt(document.getElementById('nVal').value);
    const r = parseInt(document.getElementById('rVal').value);
    if(n < r) return alert("n debe ser mayor a r");

    const p = factorial(n) / factorial(n - r);
    const c = p / factorial(r);

    document.getElementById('permRes').innerText = p;
    document.getElementById('combRes').innerText = c;
}

// CONJUNTOS [cite: 20]
function calcSets() {
    const a = new Set(document.getElementById('setA').value.split(',').map(s => s.trim()));
    const b = new Set(document.getElementById('setB').value.split(',').map(s => s.trim()));
    
    const union = new Set([...a, ...b]);
    const inter = new Set([...a].filter(x => b.has(x)));
    
    document.getElementById('unionRes').innerText = `{${Array.from(union).join(', ')}}`;
    document.getElementById('interRes').innerText = `{${Array.from(inter).join(', ')}}`;
}