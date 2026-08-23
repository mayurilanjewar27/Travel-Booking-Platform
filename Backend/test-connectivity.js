const dns = require('dns').promises;
const net = require('net');

async function testConnection() {
  try {
    console.log("Step 1: Testing DNS resolution of cluster0.92lyjpd.mongodb.net");
    const addresses = await dns.resolve4('cluster0.92lyjpd.mongodb.net');
    console.log("✓ Resolved to:", addresses);
    
    console.log("\nStep 2: Testing SRV record lookup");
    const srvRecords = await dns.resolveSrv('_mongodb._tcp.cluster0.92lyjpd.mongodb.net');
    console.log("✓ SRV Records:", srvRecords.slice(0, 1)); // Just show first one
    
    if (srvRecords.length > 0) {
      console.log("\nStep 3: Testing connection to first shard");
      const firstShard = srvRecords[0];
      const socket = net.createConnection({
        host: firstShard.name,
        port: firstShard.port,
        timeout: 5000
      });
      
      socket.on('connect', () => {
        console.log(`✓ Successfully connected to ${firstShard.name}:${firstShard.port}`);
        socket.destroy();
        process.exit(0);
      });
      
      socket.on('error', (err) => {
        console.error(`✗ Failed to connect to ${firstShard.name}:${firstShard.port}`);
        console.error("Error:", err.message);
        process.exit(1);
      });
    }
  } catch (error) {
    console.error("Error during test:", error.message);
    process.exit(1);
  }
}

testConnection();
