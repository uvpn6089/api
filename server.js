const http = requrie('http');
const server = http.createServer((req, res) => {
    req.end("i am online");
});
server.listen(3000, () => {
    console.log("Server is running baccha")
})
