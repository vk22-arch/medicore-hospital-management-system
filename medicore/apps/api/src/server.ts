import 'dotenv/config';import {app} from './app';import {pool} from './db';import {seedDemoUsers} from './seed';
const port=Number(process.env.PORT)||4000;
async function start(){await pool.query('SELECT 1');await seedDemoUsers();const server=app.listen(port,()=>console.log(JSON.stringify({level:'info',event:'api_started',port})));const shutdown=()=>server.close(async()=>{await pool.end();process.exit(0);});process.on('SIGTERM',shutdown);process.on('SIGINT',shutdown);}
start().catch(err=>{console.error('API startup failed',err);process.exit(1);});
