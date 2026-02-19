const dgram = require('node:dgram');

const server = dgram.createSocket('udp4');

server.on("error", (error) => {
    console.log("Internal server error " + error);
    server.close();
})

server.on("message", (messg, rinfo) => {
    console.log(messg.toString);
    console.log(`got message: ${messg} from address ${rinfo.address} and port ${rinfo.port}`)
})

server.on("listening", () => {
    const address = server.address();
    console.log(`server listening ${address.address}:${address.port}`);
})

server.bind({
    address: 'localhost',
    port: 8000,
    exclusive: true,
});


