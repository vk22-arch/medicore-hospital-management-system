import {Request,Response,NextFunction} from 'express';
import {pool} from '../db';
export function requestContext(req:Request,res:Response,next:NextFunction){
 req.requestId=(req.headers['x-request-id'] as string)||crypto.randomUUID(); res.setHeader('x-request-id',req.requestId); next();
}
export async function audit(req:Request,action:string,type:string,id?:string,metadata:Record<string,unknown>={}){
 try { await pool.query('INSERT INTO audit_logs(actor_id,action,resource_type,resource_id,request_id,metadata) VALUES($1,$2,$3,$4,$5,$6)',[req.user?.id||null,action,type,id||null,req.requestId,JSON.stringify(metadata)]); }
 catch(err){ console.error(JSON.stringify({level:'error',event:'audit_write_failed',requestId:req.requestId})); throw err; }
}
