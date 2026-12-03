import {Request,Response,NextFunction} from 'express';
import jwt from 'jsonwebtoken';
import {pool} from '../db';
import {AuthUser,Role} from '../types';
const secret=()=>process.env.JWT_SECRET || 'unsafe-local-fallback-change-me';
export function authenticate(req:Request,res:Response,next:NextFunction){
 const token=(req.headers.authorization||'').replace(/^Bearer /,'');
 if(!token) return res.status(401).json({error:{code:'UNAUTHENTICATED',message:'Sign in required',requestId:req.requestId}});
 try { const payload=jwt.verify(token,secret()) as AuthUser; req.user=payload; next(); }
 catch { return res.status(401).json({error:{code:'INVALID_TOKEN',message:'Session is invalid or expired',requestId:req.requestId}}); }
}
export const allow=(...roles:Role[])=>(req:Request,res:Response,next:NextFunction)=>{
 if(!req.user || !roles.includes(req.user.role)) return res.status(403).json({error:{code:'FORBIDDEN',message:'You do not have permission for this action',requestId:req.requestId}});
 next();
};
export async function patientAccess(req:Request,res:Response,next:NextFunction){
 if(!req.user) return res.status(401).end();
 if(req.user.role!=='PATIENT') return next();
 const id=req.params.id;
 const {rows}=await pool.query('SELECT id FROM patients WHERE user_id=$1 AND id=$2',[req.user.id,id]);
 if(!rows.length) return res.status(404).json({error:{code:'NOT_FOUND',message:'Patient record not found',requestId:req.requestId}});
 next();
}
