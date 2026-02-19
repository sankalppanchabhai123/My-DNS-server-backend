const dgram = require('node:dgram');
const dnspacket = require("dns-packet")
const server = dgram.createSocket('udp4');


const db = {
    'sankalp.dev': '1.2.3.4',
    'plaknas.dev': '1.2.2.1',
}

server.on("error", (error) => {
    console.log("Internal server error " + error);
    server.close();
})

server.on("message", (messg, rinfo) => {
    // const incommingMeg = dnspacket.decode(messg);
    const incomingMsg = dnspacket.decode(messg);
    // console.log({ mes: incommingMeg.questions },
    //     { rinfo: rinfo })
    // console.log(messg.toString);
    console.log(`got message: ${messg} from address ${rinfo.address} and port ${rinfo.port}`)
    const domain = incomingMsg.questions[0].name;
    const ipFromDb = db[domain];

    if (!ipFromDb) {
        console.log(`Domain not found: ${domain}`);
        return;
    }
    const ans = dnspacket.encode({
        type: 'response',
        id: incomingMsg.id,
        flags: dnspacket.AUTHORITATIVE_ANSWER,
        questions: incomingMsg.questions,
        answers: [{
            type: 'A',
            class: 'IN',
            name: incomingMsg.questions[0].name,
            data: ipFromDb,
        }]
    })

    server.send(ans, rinfo.port, rinfo.address);
})

server.on("listening", () => {
    const address = server.address();
    console.log(`server listening ${address.address}:${address.port}`);
})

server.bind(8000, 'localhost', () => {
    console.log('Server bound to port 8000');
});


