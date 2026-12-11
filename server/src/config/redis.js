// import { createClient } from 'redis';
const { createClient } = require("redis");

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-11779.c61.us-east-1-3.ec2.cloud.redislabs.com',
        port: 11779
    }
});

module.exports = redisClient;

// client.on('error', err => console.log('Redis Client Error', err));

// await client.connect();

// await client.set('foo', 'bar');
// const result = await client.get('foo');
// console.log(result)  // >>> bar

