const inventoryData = [
    {
        part: '250526257919',
        description: 'DRIVE SHAFT (15T)(8.02)NUP 497ENG. BS2/3',
        qty: 0,
        location1: 'M0-7020102',
        location2: '',
        location3: '',
        lps: '',
        chn: '[]',
        typ: 'MHCV'
    },
    {
        part: '272425400138',
        description: 'CLUTCH COVER 330 DIA. BS1/2/3/4',
        qty: 1,
        location1: 'M FLOOR 2',
        location2: '',
        location3: '',
        lps: '',
        chn: '[]',
        typ: 'MHCV'
    },
    {
        part: '278605999978',
        description: 'TAPPET VALVE BS1/3/4',
        qty: 0,
        location1: '',
        location2: '',
        location3: '',
        lps: '',
        chn: '[]',
        typ: 'MHCV'
    }
];

function renderTable() {
    const tableBody = document.getElementById('inventory-table').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = ''; // Clear table before re-rendering
    inventoryData.forEach(item => {
        let row = tableBody.insertRow();
        Object.values(item).forEach(text => {
            let cell = row.insertCell();
            let textNode = document.createTextNode(text);
            cell.appendChild(textNode);
        });
    });
}

function handleFormSubmit(event) {
    event.preventDefault();

    const newItem = {
        part: document.getElementById('part').value,
        description: document.getElementById('description').value,
        qty: parseInt(document.getElementById('qty').value) || 0,
        location1: document.getElementById('location1').value,
        location2: document.getElementById('location2').value,
        location3: document.getElementById('location3').value,
        lps: document.getElementById('lps').value,
        chn: document.getElementById('chn').value,
        typ: document.getElementById('typ').value,
    };

    inventoryData.push(newItem);
    renderTable();
    document.getElementById('add-item-form').reset();
}


window.onload = function() {
    renderTable();
    const form = document.getElementById('add-item-form');
    form.addEventListener('submit', handleFormSubmit);
};
