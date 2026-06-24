const express = require('express');

const app = express();

app.get('/', (req,res)=>{
  res.send('Application Deployed using Jenkins + Docker + GCP');
});

app.listen(3000,()=>{
  console.log("Server running");
});
