// import http from "node:http"
import app from "./src/app.js"


const PORT = 3000;

// const rotas = {
//     "/": "aula de backend com node.js :)",
//     "/linguagens": "javascript, java, phyton, c#...",
//     "/linguagens/javascript": "a linguagem javascript vem sendo muito utilizada no mercado...",
// }

// const server = http.createServer((req, res) =>{
//     res.writeHead(200, {"content-type": "text/plan"})
//     res.end(rotas[req.url])
// })

//http://localhost:3000/
app.listen(PORT, () =>{
    console.log("servidor rodando")
})