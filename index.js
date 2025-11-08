const express = require('express');
const fs = require('fs').promises;
const path = require('path');

app = express();

async function salvarDataJSON(timestamp) {
    const dataDir = path.join(__dirname, 'data');
    const dataFile = path.join(dataDir, 'data.json');
    
    try {
        await fs.mkdir(dataDir, { recursive: true });
        
        const jsonData = {
            timedate: timestamp
        };
        
        await fs.writeFile(dataFile, JSON.stringify(jsonData, null, 2), 'utf-8');
        
    } catch (erro) {
        console.error('Erro ao salvar JSON:', erro);
    }
}

function toISOStringComTimezone(date) {
    const pad = (num) => String(num).padStart(2, '0');
    
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}-03:00`;
}

app.get('/', async (req, res) => {
    const date = new Date();

    const formattedDate = toISOStringComTimezone(date);

    await salvarDataJSON(formattedDate);

    res.send('Ola! A data foi salva no arquivo JSON.');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});