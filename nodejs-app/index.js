const express = require('express');
const { Client } = require('@elastic/elasticsearch');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3000;

// Cliente de Elasticsearch
const client = new Client({ node: 'http://elasticsearch:9200' });

// Endpoint que ingesta datos
app.get('/track', async (req, res) => {
  const payload = {
    message: 'alguien ha visitado este endpoint',
    requestId: uuidv4(),
    dateTime: new Date().toISOString(),
  };

  try {
    const result = await client.index({
      index: 'visits-log',
      document: payload,
    });

    res.json({ status: 'indexed', id: result._id, payload });
  } catch (error) {
    console.error('Error al indexar:', error);
    res.status(500).json({ error: 'No se pudo indexar el documento' });
  }
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
