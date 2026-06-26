const express=require('express');
const cors=require('cors');
const {createProxyMiddleware}=require('http-proxy-middleware');

const app=express();
app.use(cors());

app.use('/movies',createProxyMiddleware({
    target:"http://localhost:3001",
    changeOrigin:true
}));

app.use('/theaters',createProxyMiddleware({
    target:"http://localhost:3002",
    changeOrigin:true
}));

app.use('/bookings',createProxyMiddleware({
    target:"http://localhost:3003",
    changeOrigin:true
}));

app.listen(3000,()=>{console.log("all services runing in 3000 port");});