const ORIGIN="https://taqariri-v2-dev.anaaba00001.workers.dev", COOKIE="__Host-taqariri", ITERATIONS=600000, DAY=86400;
const originOf=env=>typeof env.PUBLIC_ORIGIN==="string"&&/^https:\/\/[^/]+$/.test(env.PUBLIC_ORIGIN)?env.PUBLIC_ORIGIN:ORIGIN;
const security={"X-Robots-Tag":"noindex, nofollow","Strict-Transport-Security":"max-age=31536000","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Cross-Origin-Resource-Policy":"same-origin","Cross-Origin-Opener-Policy":"same-origin","Referrer-Policy":"no-referrer","Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()","Content-Security-Policy":"default-src 'self'; script-src 'self'; script-src-attr 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'self'; upgrade-insecure-requests"};
const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{...security,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...extra}});
const enc=new TextEncoder(), now=()=>Math.floor(Date.now()/1000), hex=a=>Array.from(a,x=>x.toString(16).padStart(2,"0")).join(""), unhex=s=>Uint8Array.from(s.match(/../g)||[],c=>parseInt(c,16)), random=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n))), sha=async v=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(v))));
const authReady=e=>e.AUTH_ENABLED==="1"&&!!e.RESEND_API_KEY&&!!e.RESEND_FROM&&(typeof e.AUTH_RATE_SECRET==="string"&&e.AUTH_RATE_SECRET.length>=32);
const okEmail=e=>typeof e==="string"&&e.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), emailOf=e=>typeof e==="string"?e.trim().toLowerCase():"";
const validPassword=p=>typeof p==="string"&&p.length>=12&&p.length<=128, tokenOK=t=>typeof t==="string"&&/^[a-f0-9]{64}$/.test(t);
const cookie=(value,age)=>COOKIE+"="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+age;
function sessionToken(req){const s=req.headers.get("Cookie")||"";return s.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1)||""}
async function hashPass(password,salt,iterations=ITERATIONS){const key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);return hex(new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:unhex(salt),iterations},key,256)))}
async function equal(a,b){if(!/^[a-f0-9]{64}$/.test(a)||!/^[a-f0-9]{64}$/.test(b))return false;const key=await crypto.subtle.importKey("raw",unhex(a),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);const msg=enc.encode("taqariri-password-check");const alt=await crypto.subtle.importKey("raw",unhex(b),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return crypto.subtle.verify("HMAC",key,await crypto.subtle.sign("HMAC",alt,msg),msg)}
async function body(req,max=8192){if(!(req.headers.get("Content-Type")||"").toLowerCase().startsWith("application/json"))throw Error("invalid_request");let data="",size=0;const stream=req.body?.getReader();if(!stream)throw Error("invalid_request");const dec=new TextDecoder();for(;;){const {done,value}=await stream.read();if(done)break;size+=value.byteLength;if(size>max){await stream.cancel();throw Error("invalid_request")}data+=dec.decode(value,{stream:true})}data+=dec.decode();try{const parsed=JSON.parse(data);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw Error();return parsed}catch{throw Error("invalid_request")}}
async function limit(env,req,subject,action){const stamp=Math.floor(now()/900)*900,ip=req.headers.get("CF-Connecting-IP")||"unknown";const k1=await sha(env.AUTH_RATE_SECRET+"|ip|"+ip),k2=await sha(env.AUTH_RATE_SECRET+"|"+action+"|"+subject);const seeds=[{key:k1,max:20},{key:k2,max:5}];for(const {key,max} of seeds){const row=await env.DB.prepare("INSERT INTO auth_rate_limits(key,window_start,count) VALUES(?,?,1) ON CONFLICT(key,window_start) DO UPDATE SET count=count+1 RETURNING count").bind(key,stamp).first();if(!row||row.count>max)return false}await env.DB.prepare("DELETE FROM auth_rate_limits WHERE window_start < ?").bind(stamp-DAY).run();return true}
async function apiLimit(env,req,action){const active=env.API_RATE_LIMIT_ENABLED==="1"||env.AUTH_ENABLED==="1"&&env.API_RATE_LIMIT_ENABLED!=="0";if(!active)return true;if(typeof env.AUTH_RATE_SECRET!=="string"||env.AUTH_RATE_SECRET.length<32)return false;const stamp=Math.floor(now()/60)*60,ip=(req.headers.get("CF-Connecting-IP")||"unknown").slice(0,160),seeds=[{key:await sha(env.AUTH_RATE_SECRET+"|api-ip|"+ip),max:120},{key:await sha(env.AUTH_RATE_SECRET+"|api-action|"+action+"|"+ip),max:60}];for(const {key,max} of seeds){const row=await env.DB.prepare("INSERT INTO auth_rate_limits(key,window_start,count) VALUES(?,?,1) ON CONFLICT(key,window_start) DO UPDATE SET count=count+1 RETURNING count").bind(key,stamp).first();if(!row||row.count>max)return false}await env.DB.prepare("DELETE FROM auth_rate_limits WHERE window_start < ?").bind(stamp-DAY).run();return true}
async function sendLink(env,email,purpose){const t=random(),expires=now()+1800;await env.DB.prepare("DELETE FROM auth_tokens WHERE expires_at < ?").bind(now()).run();await env.DB.prepare("INSERT INTO auth_tokens(token_hash,purpose,email,expires_at) VALUES(?,?,?,?)").bind(await sha(t),purpose,email,expires).run();const url=originOf(env)+"/saas.html?view="+(purpose==="signup"?"complete":"reset")+"#token="+t;const message={from:env.RESEND_FROM,to:[email],subject:purpose==="signup"?"طھظپط¹ظٹظ„ ط­ط³ط§ط¨ طھظ‚ط§ط±ظٹط±ظٹ":"ط§ط³طھط¹ط§ط¯ط© ظƒظ„ظ…ط© ط§ظ„ظ…ط±ظˆط± | طھظ‚ط§ط±ظٹط±ظٹ",text:"ط§ظپطھط­ ط§ظ„ط±ط§ط¨ط· ط®ظ„ط§ظ„ 30 ط¯ظ‚ظٹظ‚ط©: "+url+"\nط¥ط°ط§ ظ„ظ… طھط·ظ„ط¨ ط§ظ„ط±ط§ط¨ط· ظپطھط¬ط§ظ‡ظ„ ظ‡ط°ظ‡ ط§ظ„ط±ط³ط§ظ„ط©."};if(typeof env.RESEND_REPLY_TO==="string"&&env.RESEND_REPLY_TO.includes("@"))message.reply_to=env.RESEND_REPLY_TO;const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify(message)});if(!response.ok){await env.DB.prepare("DELETE FROM auth_tokens WHERE token_hash=?").bind(await sha(t)).run();console.error(JSON.stringify({event:"transactional_email_failed"}))}}
async function takeToken(env,token,purpose){if(!tokenOK(token))return null;return env.DB.prepare("UPDATE auth_tokens SET consumed_at=? WHERE token_hash=? AND purpose=? AND consumed_at IS NULL AND expires_at>? RETURNING email").bind(now(),await sha(token),purpose,now()).first()}
async function newSession(env,user,req){const t=random(),sid=random(16),stamp=now(),agent=(req.headers.get("User-Agent")||"").slice(0,240);await env.DB.prepare("DELETE FROM auth_sessions WHERE expires_at < ?").bind(stamp).run();await env.DB.prepare("INSERT INTO auth_sessions(token_hash,user_id,expires_at,created_at,session_id,user_agent,last_seen_at) VALUES(?,?,?,?,?,?,?)").bind(await sha(t),user,stamp+7*DAY,stamp,sid,agent,stamp).run();return cookie(t,7*DAY)}
async function current(env,req){const t=sessionToken(req);if(!tokenOK(t))return null;const row=await env.DB.prepare("SELECT s.session_id,s.created_at,s.last_seen_at,c.user_id,c.email,c.display_name FROM auth_sessions s JOIN auth_credentials c ON c.user_id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(await sha(t),now()).first();if(row)await env.DB.prepare("UPDATE auth_sessions SET last_seen_at=? WHERE token_hash=?").bind(now(),await sha(t)).run();return row}
async function account(env,req){const user=await current(env,req);if(!user)return json({authenticated:false});const active=await activePlan(env,user.user_id);const {results:invoices}=await env.DB.prepare("SELECT number,issued_at,amount_halalas,status FROM invoices WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();const {results:test_receipts}=await env.DB.prepare("SELECT number,order_id,plan_id,amount_halalas,currency,status,starts_at,ends_at,issued_at,refunded_at FROM sandbox_receipts WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();return json({authenticated:true,user:{id:user.user_id,name:user.display_name,email:user.email},role:await isAdmin(env,user.user_id)?"owner":"client",admin:await isAdmin(env,user.user_id),subscription:active||{name:"ط§ظ„ط¨ط§ظ‚ط© ط§ظ„ظ…ط¬ط§ظ†ظٹط©",status:"free",ends_at:null},invoices,test_receipts})}
async function sessions(env,req,user){
 if(req.method==="GET"){const {results}=await env.DB.prepare("SELECT session_id,created_at,last_seen_at,expires_at,user_agent FROM auth_sessions WHERE user_id=? ORDER BY created_at DESC").bind(user.user_id).all();return json({sessions:results.map(x=>({id:x.session_id,created_at:x.created_at,last_seen_at:x.last_seen_at,expires_at:x.expires_at,user_agent:x.user_agent||"ط؛ظٹط± ظ…ط¹ط±ظˆظپ",current:x.session_id===user.session_id}))})}
 if(req.method!=="DELETE")return json({error:"method_not_allowed"},405,{Allow:"GET, DELETE"});const v=await body(req);if(v.id!=="all"&&!safeId(v.id))return json({error:"invalid_request"},400);
 if(v.id==="all"){await env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=? AND session_id<>?").bind(user.user_id,user.session_id||"").run();return json({ok:true,revoked:"others"})}
 const owned=await env.DB.prepare("SELECT session_id FROM auth_sessions WHERE user_id=? AND session_id=?").bind(user.user_id,v.id).first();if(!owned)return json({error:"not_found"},404);await env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=? AND session_id=?").bind(user.user_id,v.id).run();return json({ok:true,revoked:v.id},200,v.id===user.session_id?{"Set-Cookie":cookie("",0)}:{})
}
async function exportAccount(env,user){
 const profile=await env.DB.prepare("SELECT name,settings_json,created_at,updated_at FROM profiles WHERE user_id=? ORDER BY id").bind(user.user_id).all();
 const {results:folders}=await env.DB.prepare("SELECT id,name,created_at FROM report_folders WHERE user_id=? ORDER BY name").bind(user.user_id).all();
 const {results:templates}=await env.DB.prepare("SELECT id,name,content_json,created_at FROM report_templates WHERE user_id=? ORDER BY name").bind(user.user_id).all();
 const {results:reports}=await env.DB.prepare("SELECT id,title,content_json,schema_version,revision,created_at,updated_at FROM reports WHERE user_id=? ORDER BY updated_at DESC LIMIT 1000").bind(user.user_id).all();
 const exported=[];for(const row of reports){let content=JSON.parse(row.content_json);if(row.schema_version===2){if(content.object_key){if(!env.REPORT_BUCKET||!content.object_key.startsWith(user.user_id+"/sync/"))return json({error:"storage_unavailable"},503);const object=await env.REPORT_BUCKET.get(content.object_key);if(!object)return json({error:"storage_unavailable"},503);content=JSON.parse(await new Response(object.body).text())}else content=content.content}exported.push({id:row.id,title:row.title,revision:row.revision,created_at:row.created_at,updated_at:row.updated_at,content})}
 const {results:images}=await env.DB.prepare("SELECT id,report_id,mime_type,byte_size,created_at FROM report_images WHERE user_id=? ORDER BY created_at DESC").bind(user.user_id).all();const {results:backups}=await env.DB.prepare("SELECT id,title,byte_size,status,created_at FROM report_backups WHERE user_id=? ORDER BY created_at DESC").bind(user.user_id).all();const {results:versions}=await env.DB.prepare("SELECT id,report_id,revision,title,content_json,schema_version,reason,created_at FROM report_versions WHERE user_id=? ORDER BY created_at DESC LIMIT 5000").bind(user.user_id).all();
 const {results:invoices}=await env.DB.prepare("SELECT number,amount_halalas,currency,status,issued_at FROM invoices WHERE user_id=? ORDER BY issued_at DESC").bind(user.user_id).all();const {results:subscriptions}=await env.DB.prepare("SELECT plan_id,status,starts_at,ends_at,created_at FROM subscriptions WHERE user_id=? ORDER BY created_at DESC").bind(user.user_id).all();const {results:support}=await env.DB.prepare("SELECT id,subject,message,status,priority,admin_note,created_at,updated_at FROM support_tickets WHERE user_id=? ORDER BY created_at DESC").bind(user.user_id).all();
 const result={format:"taqariri-account-export-v3",exported_at:new Date().toISOString(),account:{id:user.user_id,email:user.email,name:user.display_name},profiles:profile.results.map(x=>({...x,settings:JSON.parse(x.settings_json)})),folders,templates:templates.map(x=>({...x,content:JSON.parse(x.content_json)})),reports:exported,versions,images:images.map(x=>({...x,download_path:"/api/account/export/file/image/"+x.id})),backups:backups.map(x=>({...x,download_path:"/api/account/export/file/backup/"+x.id})),invoices,subscriptions,support_tickets:support};if(enc.encode(JSON.stringify(result)).byteLength>8*1024*1024)return json({error:"export_too_large",hint:"download_files_individually"},413);return json(result,200,{"Content-Disposition":'attachment; filename="taqariri-account-export.json"'})
}
async function exportAccountFile(env,req,user,path){
 if(req.method!=="GET")return json({error:"method_not_allowed"},405,{Allow:"GET"});if(!env.REPORT_BUCKET)return json({error:"storage_unavailable"},503);
 const parts=path.split("/");if(parts.length!==7)return json({error:"not_found"},404);
 let kind,id;try{kind=decodeURIComponent(parts[5]);id=decodeURIComponent(parts[6])}catch{return json({error:"not_found"},404)}if(!safeId(id))return json({error:"not_found"},404);
 let row;
 if(kind==="image")row=await env.DB.prepare("SELECT object_key,mime_type FROM report_images WHERE id=? AND user_id=?").bind(id,user.user_id).first();
 else if(kind==="backup")row=await env.DB.prepare("SELECT object_key FROM report_backups WHERE id=? AND user_id=?").bind(id,user.user_id).first();
 else if(kind==="report"){const report=await env.DB.prepare("SELECT content_json,schema_version FROM reports WHERE id=? AND user_id=?").bind(id,user.user_id).first();if(report?.schema_version===2){const packed=JSON.parse(report.content_json);row=packed.object_key?{object_key:packed.object_key,mime_type:"application/json"}:null}}else return json({error:"not_found"},404);
 if(!row?.object_key||!row.object_key.startsWith(user.user_id+"/"))return json({error:"not_found"},404);const object=await env.REPORT_BUCKET.get(row.object_key);if(!object)return json({error:"not_found"},404);
 return new Response(object.body,{status:200,headers:{...security,"Content-Type":row.mime_type||"application/octet-stream","Content-Disposition":'attachment; filename="'+id+'"',"Cache-Control":"no-store"}});
}
async function deleteAccount(env,req,user){
 if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});
 const v=await body(req);if(v.confirm!=="\u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u064a"||!validPassword(v.password))return json({error:"invalid_request"},400);
 const cred=await env.DB.prepare("SELECT password_hash,password_salt,password_iterations FROM auth_credentials WHERE user_id=?").bind(user.user_id).first();
 const hash=await hashPass(v.password,cred?.password_salt||"0".repeat(32),cred?.password_iterations||ITERATIONS);
 if(!cred||!await equal(hash,cred.password_hash))return json({error:"invalid_credentials"},401);
 const owner=await isAdmin(env,user.user_id);if(owner){const owners=await env.DB.prepare("SELECT COUNT(*) AS n FROM platform_admins").first();if((owners?.n||0)<2)return json({error:"last_owner_forbidden"},409)}
 const job=await env.DB.prepare("SELECT id,status FROM account_deletions WHERE user_id=?").bind(user.user_id).first();if(job?.status==="completed")return json({ok:true,already_deleted:true},200,{"Set-Cookie":cookie("",0)});
 const jobId=job?.id||crypto.randomUUID();await env.DB.prepare("INSERT INTO account_deletions(id,user_id,status,started_at,attempts,last_error) VALUES(?,?, 'deleting',CURRENT_TIMESTAMP,1,NULL) ON CONFLICT(user_id) DO UPDATE SET status='deleting',started_at=CURRENT_TIMESTAMP,attempts=attempts+1,last_error=NULL").bind(jobId,user.user_id).run();
 const keys=[];const backups=await env.DB.prepare("SELECT object_key FROM report_backups WHERE user_id=?").bind(user.user_id).all();keys.push(...backups.results.map(x=>x.object_key));const images=await env.DB.prepare("SELECT object_key FROM report_images WHERE user_id=?").bind(user.user_id).all();keys.push(...images.results.map(x=>x.object_key));const reports=await env.DB.prepare("SELECT content_json,schema_version FROM reports WHERE user_id=?").bind(user.user_id).all();for(const row of reports.results){if(row.schema_version===2){const packed=JSON.parse(row.content_json);if(packed.object_key)keys.push(packed.object_key)}}const versions=await env.DB.prepare("SELECT content_json,schema_version FROM report_versions WHERE user_id=?").bind(user.user_id).all();for(const row of versions.results){if(row.schema_version===2){const packed=JSON.parse(row.content_json);if(packed.object_key)keys.push(packed.object_key)}}
 if(keys.length&&!env.REPORT_BUCKET){await env.DB.prepare("UPDATE account_deletions SET status='failed',last_error=? WHERE id=?").bind("storage_unavailable",jobId).run();return json({error:"storage_unavailable",deletion_id:jobId},503)}
 try{for(const key of [...new Set(keys)])await env.REPORT_BUCKET.delete(key)}catch{await env.DB.prepare("UPDATE account_deletions SET status='failed',last_error=? WHERE id=?").bind("r2_delete_failed",jobId).run();return json({error:"storage_unavailable",deletion_id:jobId},503)}
 try{await env.DB.batch([
  env.DB.prepare("INSERT INTO system_logs(id,level,event,path,detail,user_id) VALUES(?,?,?,?,?,NULL)").bind(crypto.randomUUID(),"info","account_deletion_completed","/api/account/delete",JSON.stringify({deletion_id:jobId})),
  env.DB.prepare("DELETE FROM admin_audit WHERE actor_id=? OR target_id=?").bind(user.user_id,user.user_id),
  env.DB.prepare("DELETE FROM admin_activity WHERE actor_id=? OR target_id=?").bind(user.user_id,user.user_id),
  env.DB.prepare("DELETE FROM system_logs WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM sandbox_refund_attempts WHERE order_id IN (SELECT order_id FROM sandbox_receipts WHERE user_id=? )").bind(user.user_id),
  env.DB.prepare("DELETE FROM sandbox_receipts WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM test_payment_orders WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM auth_tokens WHERE email=?").bind(user.email),
  env.DB.prepare("DELETE FROM report_images WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM report_backups WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM reports WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM report_folders WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM profiles WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM invoices WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM subscriptions WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM auth_credentials WHERE user_id=?").bind(user.user_id),
  env.DB.prepare("DELETE FROM users WHERE id=?").bind(user.user_id)
 ])}catch(e){console.error(JSON.stringify({event:"account_deletion_failed",name:e?.name||"Error",message:e?.message||"unknown"}));if(String(e?.message||"").includes("last_owner_forbidden"))return json({error:"last_owner_forbidden"},409);try{await env.DB.prepare("UPDATE account_deletions SET status='failed',last_error=? WHERE id=?").bind("database_delete_failed",jobId).run()}catch{}try{await env.DB.prepare("INSERT INTO system_logs(id,level,event,path,detail,user_id) VALUES(?,?,?,?,?,NULL)").bind(crypto.randomUUID(),"error","account_deletion_failed","/api/account/delete",JSON.stringify({deletion_id:jobId,reason:"database_delete_failed"})).run()}catch{}return json({error:"service_unavailable",deletion_id:jobId},503)}
 return json({ok:true,deletion_id:jobId},200,{"Set-Cookie":cookie("",0)});
}
async function legacyDeleteAccount(env,req,user){
 if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});const v=await body(req);if(v.confirm!=="ط­ط°ظپ ط­ط³ط§ط¨ظٹ"||!validPassword(v.password))return json({error:"invalid_request"},400);const cred=await env.DB.prepare("SELECT password_hash,password_salt,password_iterations FROM auth_credentials WHERE user_id=?").bind(user.user_id).first();const hash=await hashPass(v.password,cred?.password_salt||"0".repeat(32),cred?.password_iterations||ITERATIONS);if(!cred||!await equal(hash,cred.password_hash))return json({error:"invalid_credentials"},401);
 const keys=[];const backups=await env.DB.prepare("SELECT object_key FROM report_backups WHERE user_id=?").bind(user.user_id).all();keys.push(...backups.results.map(x=>x.object_key));const images=await env.DB.prepare("SELECT object_key FROM report_images WHERE user_id=?").bind(user.user_id).all();keys.push(...images.results.map(x=>x.object_key));const reports=await env.DB.prepare("SELECT content_json,schema_version FROM reports WHERE user_id=?").bind(user.user_id).all();for(const row of reports.results){if(row.schema_version===2){const packed=JSON.parse(row.content_json);if(packed.object_key)keys.push(packed.object_key)}}const versions=await env.DB.prepare("SELECT content_json,schema_version FROM report_versions WHERE user_id=?").bind(user.user_id).all();for(const row of versions.results){if(row.schema_version===2){const packed=JSON.parse(row.content_json);if(packed.object_key)keys.push(packed.object_key)}}if(keys.length&&!env.REPORT_BUCKET)return json({error:"storage_unavailable"},503);try{for(const key of [...new Set(keys)])await env.REPORT_BUCKET.delete(key)}catch{return json({error:"storage_unavailable"},503)}
 await env.DB.batch([env.DB.prepare("DELETE FROM admin_audit WHERE actor_id=? OR target_id=?").bind(user.user_id,user.user_id),env.DB.prepare("DELETE FROM admin_activity WHERE actor_id=? OR target_id=?").bind(user.user_id,user.user_id),env.DB.prepare("DELETE FROM system_logs WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM sandbox_refund_attempts WHERE order_id IN (SELECT order_id FROM sandbox_receipts WHERE user_id=? )").bind(user.user_id),env.DB.prepare("DELETE FROM sandbox_receipts WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM test_payment_orders WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM auth_tokens WHERE email=?").bind(user.email),env.DB.prepare("DELETE FROM report_images WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM report_backups WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM reports WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM report_folders WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM profiles WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM invoices WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM subscriptions WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM auth_credentials WHERE user_id=?").bind(user.user_id),env.DB.prepare("DELETE FROM users WHERE id=?").bind(user.user_id)]);return json({ok:true},200,{"Set-Cookie":cookie("",0)})
}
async function auth(env,req,action){if(!["signup","forgot","complete","login","reset","logout"].includes(action))return json({error:"not_found"},404);if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);if(!authReady(env))return json({error:"auth_not_configured"},503);const v=await body(req),email=emailOf(v.email);if(action==="logout"){const t=sessionToken(req);if(tokenOK(t))await env.DB.prepare("DELETE FROM auth_sessions WHERE token_hash=?").bind(await sha(t)).run();return json({ok:true},200,{"Set-Cookie":cookie("",0)})}
 if(["signup","forgot","login"].includes(action)&&!okEmail(email))return json({error:"invalid_request"},400);
 if(!await limit(env,req,email||"token",action))return json({error:"too_many_requests"},429);
 if(action==="signup"||action==="forgot"){const exists=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(email).first();if(action==="signup"?!exists:!!exists){try{await sendLink(env,email,action==="signup"?"signup":"reset")}catch{console.error(JSON.stringify({event:"email_request_failed"}))}}return json({ok:true})}
  if(action==="login"){if(!validPassword(v.password))return json({error:"invalid_credentials"},401);const u=await env.DB.prepare("SELECT user_id,password_hash,password_salt,password_iterations FROM auth_credentials WHERE email=?").bind(email).first();const hash=await hashPass(v.password,u?.password_salt||"0".repeat(32),u?.password_iterations||ITERATIONS);if(!u||!await equal(hash,u.password_hash))return json({error:"invalid_credentials"},401);return json({ok:true},200,{"Set-Cookie":await newSession(env,u.user_id,req)})}
 if(!validPassword(v.password)||!tokenOK(v.token))return json({error:"invalid_request"},400);
  if(action==="complete"&&(typeof v.name!=="string"||v.name.trim().length<1||v.name.trim().length>100||v.accepted!==true))return json({error:"invalid_request"},400);
 const rec=await takeToken(env,v.token,action==="complete"?"signup":"reset");if(!rec)return json({error:"invalid_token"},400);const salt=random(16),hash=await hashPass(v.password,salt);
  if(action==="complete"){const already=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(rec.email).first();if(already)return json({error:"invalid_token"},400);const id=crypto.randomUUID();await env.DB.batch([env.DB.prepare("INSERT INTO users(id,auth_provider,auth_subject,email) VALUES(?,'email',?,?)").bind(id,rec.email,rec.email),env.DB.prepare("INSERT INTO auth_credentials(user_id,email,display_name,password_hash,password_salt,password_iterations) VALUES(?,?,?,?,?,?)").bind(id,rec.email,v.name.trim(),hash,salt,ITERATIONS)]);return json({ok:true},200,{"Set-Cookie":await newSession(env,id,req)})}
 const old=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(rec.email).first();if(!old)return json({error:"invalid_token"},400);await env.DB.batch([env.DB.prepare("UPDATE auth_credentials SET password_hash=?,password_salt=?,password_iterations=? WHERE user_id=?").bind(hash,salt,ITERATIONS,old.user_id),env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=?").bind(old.user_id)]);return json({ok:true})
}
async function isAdmin(env,uid){return !!(await env.DB.prepare("SELECT user_id FROM platform_admins WHERE user_id=?").bind(uid).first())}
async function adminLog(env,actor,target,action,detail){try{await env.DB.prepare("INSERT INTO admin_activity(id,actor_id,target_id,action,detail) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),actor||null,target||null,action,typeof detail==="string"?detail:JSON.stringify(detail)).run()}catch{}}
async function activePlan(env,uid){
 await env.DB.prepare("UPDATE subscriptions SET status='expired' WHERE user_id=? AND status='active' AND ends_at IS NOT NULL AND datetime(ends_at)<=CURRENT_TIMESTAMP").bind(uid).run();
 const select="p.id,p.name,p.price_halalas,p.billing_period,p.report_limit,p.folder_limit,p.storage_limit_bytes,p.cloud_reports,p.cloud_backups,p.cloud_images";
 const p=await env.DB.prepare(`SELECT ${select},s.status,s.ends_at FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=? AND s.status='active' AND p.active=1 AND p.price_halalas>0 AND (s.starts_at IS NULL OR datetime(s.starts_at)<=CURRENT_TIMESTAMP) AND datetime(s.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(s.ends_at) DESC LIMIT 1`).bind(uid).first();
 if(p)return {...p,source:"paid"};
 if(sandboxReady(env)&&env.TEST_ENTITLEMENTS_ENABLED==="1"){const t=await env.DB.prepare(`SELECT ${select},r.ends_at FROM sandbox_receipts r JOIN plans p ON p.id=r.plan_id WHERE r.user_id=? AND r.status='paid' AND p.active=1 AND datetime(r.starts_at)<=CURRENT_TIMESTAMP AND datetime(r.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(r.ends_at) DESC LIMIT 1`).bind(uid).first();if(t)return {...t,status:"active",source:"sandbox"}}
 if(env.ADMIN_TRIALS_ENABLED==="1"){const t=await env.DB.prepare(`SELECT ${select},t.ends_at FROM admin_trials t JOIN plans p ON p.id=t.plan_id WHERE t.user_id=? AND p.active=1 AND datetime(t.ends_at)>CURRENT_TIMESTAMP`).bind(uid).first();if(t)return {...t,status:"active",source:"trial"}}
 return null;
}
async function entitlement(env,user){
 const active=user&&await activePlan(env,user.user_id);
 return {plan:active?.name||"ظ…ط¬ط§ظ†ظٹط©",plan_id:active?.id||"free",source:active?.source||"free",ends_at:active?.ends_at||null,cloud_reports:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"),local_reports:true,cloud_backups:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET),cloud_images:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET),report_limit:active?.report_limit||0,folder_limit:active?.folder_limit||0};
}
const safeId=s=>typeof s==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(s);
const bounded=(s,max)=>typeof s==="string"&&s.trim().length<=max;
// Private immutable backups; no public object URL or client-provided R2 key.
async function backups(env,req,path,uid,access){
 if(!env.REPORT_BUCKET)return json({error:"storage_not_configured"},503);
 const method=req.method;
 if(path==="/api/backups"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,title,byte_size,created_at FROM report_backups WHERE user_id=? AND status='ready' ORDER BY created_at DESC LIMIT 100").bind(uid).all();return json({backups:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req,8*1024*1024);
  if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||!Array.isArray(v.content.images)||v.content.images.length!==6||!Array.isArray(v.content.marks)||v.content.marks.length!==4)return json({error:"invalid_request"},400);
  const payload=JSON.stringify(v.content),bytes=enc.encode(payload).byteLength,id=crypto.randomUUID(),key=uid+"/"+id+".json";
  let reserved;try{reserved=await withStorageLock(env,uid,async()=>{const used=await storageUsage(env,uid),usedBytes=used.reportBytes+used.versionBytes+used.imageBytes+used.backupBytes,limit=Number(access.storage_limit_bytes||0);if(limit>0&&usedBytes+bytes>limit)return {error:"storage_limit"};return env.DB.prepare("INSERT INTO report_backups(id,user_id,title,object_key,byte_size,status) SELECT ?,?,?,?,?,'pending' WHERE (SELECT COUNT(*) FROM report_backups WHERE user_id=?)<100 RETURNING id").bind(id,uid,v.title.trim(),key,bytes,uid).first()})}catch(error){if(error?.message==="storage_busy")return json({error:"storage_busy"},503);throw error}
  if(reserved?.error)return json(reserved,409);
  if(!reserved)return json({error:"backup_limit"},409);
  try{await env.REPORT_BUCKET.put(key,payload,{httpMetadata:{contentType:"application/json"}});await env.DB.prepare("UPDATE report_backups SET status='ready' WHERE id=? AND user_id=?").bind(id,uid).run()}
  catch{try{await env.REPORT_BUCKET.delete(key)}catch{}await env.DB.prepare("DELETE FROM report_backups WHERE id=? AND user_id=?").bind(id,uid).run();console.error("backup_reconciliation_required");return json({error:"storage_unavailable"},503)}
  return json({id},201);
 }
 const m=path.match(/^\/api\/backups\/([^/]+)$/);
 if(!m||!safeId(m[1]))return json({error:"not_found"},404);
 if(method!=="GET")return json({error:"method_not_allowed"},405);
 const row=await env.DB.prepare("SELECT object_key FROM report_backups WHERE id=? AND user_id=? AND status='ready'").bind(m[1],uid).first();
 if(!row)return json({error:"not_found"},404);
 const object=await env.REPORT_BUCKET.get(row.object_key);
 if(!object)return json({error:"storage_unavailable"},503);
 return new Response(object.body,{headers:{...security,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
}
async function adminApi(env,req,path){
  if(!authReady(env))return json({error:"authentication_required"},401);
  const user=await current(env,req);if(!user)return json({error:"authentication_required"},401);
  if(!await isAdmin(env,user.user_id))return json({error:"forbidden"},403);
  if(req.method!=="GET"&&req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
 if(path==="/api/admin/overview"&&req.method==="GET"){
  const counts=await env.DB.prepare("SELECT (SELECT COUNT(*) FROM users) AS users,(SELECT COUNT(DISTINCT user_id) FROM subscriptions WHERE status='active' AND datetime(ends_at)>CURRENT_TIMESTAMP) AS paid_subscribers,(SELECT COUNT(*) FROM subscriptions WHERE status='expired') AS expired_subscriptions,(SELECT COUNT(*) FROM reports) AS reports,(SELECT COUNT(*) FROM invoices WHERE status='paid') AS paid_invoices,(SELECT COALESCE(SUM(amount_halalas),0) FROM invoices WHERE status='paid') AS paid_halalas,(SELECT COUNT(*) FROM admin_trials WHERE datetime(ends_at)>CURRENT_TIMESTAMP) AS trials,(SELECT COUNT(*) FROM support_tickets WHERE status IN ('open','in_progress')) AS open_support,(SELECT COUNT(*) FROM system_logs WHERE level='error') AS errors").first();
  const {results:plans}=await env.DB.prepare("SELECT p.id,p.name,p.price_halalas,p.currency,p.billing_period,p.active,COUNT(DISTINCT s.user_id) AS subscribers FROM plans p LEFT JOIN subscriptions s ON s.plan_id=p.id AND s.status='active' AND datetime(s.ends_at)>CURRENT_TIMESTAMP GROUP BY p.id ORDER BY p.price_halalas").all();
  return json({counts,plans,trial_management:env.ADMIN_TRIALS_ENABLED==="1"});
 }
 if(path==="/api/admin/security"&&req.method==="GET")return json({controls:{api_rate_limiting:env.API_RATE_LIMIT_ENABLED==="1"||env.AUTH_ENABLED==="1"&&env.API_RATE_LIMIT_ENABLED!=="0",origin_checks:true,csrf_protection:true,parameterized_queries:true,output_encoding:true,security_headers:true,password_hashing:"PBKDF2-SHA256",password_iterations:ITERATIONS,session_cookie:"HttpOnly; Secure; SameSite=Strict"},configuration:{authentication:authReady(env),resend:!!env.RESEND_API_KEY&&!!env.RESEND_FROM,moyasar_test:sandboxReady(env),live_payment:false,private_storage:!!env.REPORT_BUCKET,cloud_reports:env.CLOUD_REPORTS_ENABLED==="1"},privacy:{account_export:true,account_deletion:true,owner_isolation:true,public_object_urls:false,test_data_only:env.MOYASAR_TEST_ENABLED==="1"}});
 if(path==="/api/admin/users"&&req.method==="GET"){
  const q=new URL(req.url).searchParams,offset=Number(q.get("offset")||0);if(!Number.isInteger(offset)||offset<0||offset>100000)return json({error:"invalid_request"},400);
  const values=[],filters=["1=1"],term=(q.get("q")||"").trim().slice(0,100),plan=q.get("plan")||"",status=q.get("status")||"";
  if(term){filters.push("(LOWER(u.email) LIKE LOWER(?) OR LOWER(COALESCE(c.display_name,'')) LIKE LOWER(?))");values.push("%"+term+"%","%"+term+"%")}if(plan&&safeId(plan)){filters.push("EXISTS (SELECT 1 FROM subscriptions sx WHERE sx.user_id=u.id AND sx.plan_id=? AND sx.status='active' AND datetime(sx.ends_at)>CURRENT_TIMESTAMP)");values.push(plan)}if(status==="active"){filters.push("EXISTS (SELECT 1 FROM subscriptions sx WHERE sx.user_id=u.id AND sx.status='active' AND datetime(sx.ends_at)>CURRENT_TIMESTAMP)")}if(status==="expired"){filters.push("EXISTS (SELECT 1 FROM subscriptions sx WHERE sx.user_id=u.id AND sx.status='expired')")}
  values.push(offset);
  const {results}=await env.DB.prepare("SELECT u.id,u.email,c.display_name,u.created_at,CASE WHEN a.user_id IS NULL THEN 'client' ELSE 'owner' END AS role,(SELECT p.name FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=u.id AND s.status='active' AND datetime(s.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(s.ends_at) DESC LIMIT 1) AS paid_plan,(SELECT MAX(s.ends_at) FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND datetime(s.ends_at)>CURRENT_TIMESTAMP) AS paid_until,t.plan_id AS trial_plan,t.ends_at AS trial_until,(SELECT COUNT(*) FROM reports r WHERE r.user_id=u.id) AS reports,(SELECT COUNT(*) FROM support_tickets st WHERE st.user_id=u.id AND st.status IN ('open','in_progress')) AS open_tickets FROM users u LEFT JOIN auth_credentials c ON c.user_id=u.id LEFT JOIN platform_admins a ON a.user_id=u.id LEFT JOIN admin_trials t ON t.user_id=u.id WHERE "+filters.join(" AND ")+" ORDER BY u.created_at DESC,u.id LIMIT 50 OFFSET ?").bind(...values).all();
  return json({users:results,offset});
 }
 if(path==="/api/admin/plans"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT id,name,price_halalas,currency,billing_period,active,report_limit,folder_limit,storage_limit_bytes,cloud_reports,cloud_backups,cloud_images FROM plans ORDER BY price_halalas").all();return json({plans:results})}
 const planMatch=path.match(/^\/api\/admin\/plans\/([a-zA-Z0-9_-]+)$/);
 if(planMatch&&req.method==="PUT"){
  const id=planMatch[1],v=await body(req);if(!bounded(v.name,80)||!v.name.trim()||!Number.isInteger(v.price_halalas)||v.price_halalas<0||v.price_halalas>1000000||!['none','month','year'].includes(v.billing_period)||![0,1].includes(Number(v.active))||![0,1].includes(Number(v.cloud_reports))||![0,1].includes(Number(v.cloud_backups))||![0,1].includes(Number(v.cloud_images))||![Number.isInteger(v.report_limit),Number.isInteger(v.folder_limit),Number.isInteger(v.storage_limit_bytes)].every(Boolean)||v.report_limit<0||v.folder_limit<0||v.storage_limit_bytes<0)return json({error:"invalid_request"},400);
  const updated=await env.DB.prepare("UPDATE plans SET name=?,price_halalas=?,billing_period=?,active=?,report_limit=?,folder_limit=?,storage_limit_bytes=?,cloud_reports=?,cloud_backups=?,cloud_images=? WHERE id=? RETURNING id").bind(v.name.trim(),v.price_halalas,v.billing_period,Number(v.active),v.report_limit,v.folder_limit,v.storage_limit_bytes,Number(v.cloud_reports),Number(v.cloud_backups),Number(v.cloud_images),id).first();if(!updated)return json({error:"not_found"},404);await adminLog(env,user.user_id,id,"plan_updated",v);return json({ok:true,id});
 }
 if(path==="/api/admin/billing"&&req.method==="GET"){
   const {results:invoices}=await env.DB.prepare("SELECT i.number,i.amount_halalas,i.status,i.issued_at,u.email FROM invoices i JOIN users u ON u.id=i.user_id ORDER BY i.issued_at DESC LIMIT 100").all();
   const {results:tests}=await env.DB.prepare("SELECT r.number,r.order_id,r.plan_id,r.amount_halalas,r.status,r.issued_at,r.ends_at,u.email FROM sandbox_receipts r JOIN users u ON u.id=r.user_id ORDER BY r.issued_at DESC LIMIT 100").all();
   return json({invoices,tests,test_refund_enabled:sandboxReady(env)&&env.TEST_ENTITLEMENTS_ENABLED==="1",real_revenue_halalas:invoices.filter(x=>x.status==="paid").reduce((sum,x)=>sum+x.amount_halalas,0)});
  }
 if(path==="/api/admin/templates"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT id,name,content_json,created_at FROM report_templates WHERE user_id IS NULL ORDER BY name").all();return json({templates:results.map(x=>({...x,content:JSON.parse(x.content_json)}))})}
 if(path==="/api/admin/templates"&&req.method==="POST"){
  const v=await body(req);if(!bounded(v.name,120)||!v.name.trim()||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||enc.encode(JSON.stringify(v.content)).byteLength>256*1024)return json({error:"invalid_request"},400);const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO report_templates(id,user_id,name,content_json) VALUES(?,?,?,?)").bind(id,null,v.name.trim(),JSON.stringify(v.content)).run();await adminLog(env,user.user_id,id,"template_created",{name:v.name});return json({ok:true,id},201);
 }
 const templateMatch=path.match(/^\/api\/admin\/templates\/([a-zA-Z0-9_-]+)$/);
 if(templateMatch&&req.method==="PUT"){
  const v=await body(req);if(!bounded(v.name,120)||!v.name.trim()||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||enc.encode(JSON.stringify(v.content)).byteLength>256*1024)return json({error:"invalid_request"},400);const row=await env.DB.prepare("UPDATE report_templates SET name=?,content_json=? WHERE id=? AND user_id IS NULL RETURNING id").bind(v.name.trim(),JSON.stringify(v.content),templateMatch[1]).first();if(!row)return json({error:"not_found"},404);await adminLog(env,user.user_id,templateMatch[1],"template_updated",{name:v.name});return json({ok:true});
 }
 if(templateMatch&&req.method==="DELETE"){const row=await env.DB.prepare("DELETE FROM report_templates WHERE id=? AND user_id IS NULL RETURNING id").bind(templateMatch[1]).first();if(!row)return json({error:"not_found"},404);await adminLog(env,user.user_id,templateMatch[1],"template_deleted",{});return json({ok:true})}
 if(path==="/api/admin/roles"&&req.method==="POST"){
  if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);const v=await body(req);if(!safeId(v.user_id)||!['owner','client'].includes(v.role)||!(await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(v.user_id).first()))return json({error:"invalid_request"},400);if(v.role==="client"){if(v.user_id===user.user_id)return json({error:"self_demotion_forbidden"},409);const owners=await env.DB.prepare("SELECT COUNT(*) AS n FROM platform_admins").first();if((owners?.n||0)<2)return json({error:"last_owner_forbidden"},409);await env.DB.prepare("DELETE FROM platform_admins WHERE user_id=?").bind(v.user_id).run()}else await env.DB.prepare("INSERT OR IGNORE INTO platform_admins(user_id) VALUES(?)").bind(v.user_id).run();await adminLog(env,user.user_id,v.user_id,"role_changed",{role:v.role});return json({ok:true,role:v.role});
 }
 if(path==="/api/admin/support"&&req.method==="GET"){
  const q=new URL(req.url).searchParams,status=q.get("status")||"",values=[];let filter="";if(['open','in_progress','resolved','closed'].includes(status)){filter=" WHERE t.status=?";values.push(status)}const {results}=await env.DB.prepare("SELECT t.id,t.subject,t.message,t.status,t.priority,t.admin_note,t.created_at,t.updated_at,u.id AS user_id,u.email,c.display_name FROM support_tickets t JOIN users u ON u.id=t.user_id LEFT JOIN auth_credentials c ON c.user_id=t.user_id"+filter+" ORDER BY CASE t.priority WHEN 'urgent' THEN 0 WHEN 'high' THEN 1 ELSE 2 END,t.updated_at DESC LIMIT 100").bind(...values).all();return json({tickets:results});
 }
 const supportMatch=path.match(/^\/api\/admin\/support\/([a-zA-Z0-9_-]+)$/);
 if(supportMatch&&req.method==="PUT"){
  const v=await body(req);if(!['open','in_progress','resolved','closed'].includes(v.status)||!['low','normal','high','urgent'].includes(v.priority)||!bounded(v.admin_note||"",4000))return json({error:"invalid_request"},400);const row=await env.DB.prepare("UPDATE support_tickets SET status=?,priority=?,admin_note=?,updated_at=CURRENT_TIMESTAMP WHERE id=? RETURNING user_id").bind(v.status,v.priority,(v.admin_note||"").trim(),supportMatch[1]).first();if(!row)return json({error:"not_found"},404);await adminLog(env,user.user_id,row.user_id,"support_updated",{ticket:supportMatch[1],status:v.status,priority:v.priority});return json({ok:true});
 }
 if(path==="/api/admin/activity"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT a.action,a.actor_id,a.target_id,a.detail,a.created_at,c.email AS actor_email FROM admin_activity a LEFT JOIN auth_credentials c ON c.user_id=a.actor_id ORDER BY a.created_at DESC,a.id DESC LIMIT 100").all();return json({events:results})}
 if(path==="/api/admin/logs"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT l.level,l.event,l.path,l.detail,l.user_id,l.created_at,c.email FROM system_logs l LEFT JOIN auth_credentials c ON c.user_id=l.user_id ORDER BY l.created_at DESC,l.id DESC LIMIT 100").all();return json({logs:results})}
 if(path==="/api/admin/test-refund"&&req.method==="POST"){
  if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
  if(!sandboxReady(env)||env.TEST_ENTITLEMENTS_ENABLED!=="1")return json({error:"checkout_not_enabled"},503);
  const v=await body(req);if(!safeId(v.order)||v.confirm!==true)return json({error:"invalid_request"},400);
  const order=await env.DB.prepare("SELECT o.*,r.provider_payment,r.status AS receipt_status FROM test_payment_orders o JOIN sandbox_receipts r ON r.order_id=o.id WHERE o.id=?").bind(v.order).first();
  if(!order)return json({error:"not_found"},404);
  if(order.receipt_status==="refunded")return json({status:"refunded",test:true});
  if(order.receipt_status!=="paid")return json({error:"refund_review_required"},409);
  const inv=await providerInvoice(env,order);if(!inv)return json({error:"payment_mismatch"},409);
  const p=matchingPayment(inv,order,order.provider_payment);if(!p)return json({error:"payment_mismatch"},409);
   if(p.refunded===order.amount_halalas){await recordRefund(env,order);await adminLog(env,user.user_id,order.user_id,"sandbox_refunded",{order:order.id});return json({status:"refunded",test:true})}
  if(p.refunded!==0||!["paid","captured"].includes(p.status))return json({error:"refund_review_required"},409);
  // One durable attempt before external side effect. Ambiguous failures must be reconciled via GET, never double submitted.
  const reserved=await env.DB.prepare("UPDATE sandbox_receipts SET status='refund_pending' WHERE order_id=? AND status='paid' RETURNING order_id").bind(order.id).first();
  if(!reserved)return json({error:"refund_review_required"},409);
  await env.DB.prepare("INSERT INTO sandbox_refund_attempts(order_id,actor_id) VALUES(?,?)").bind(order.id,user.user_id).run();
  const r=await fetch("https://api.moyasar.com/v1/payments/"+encodeURIComponent(order.provider_payment)+"/refund",{method:"POST",headers:providerHeaders(env),redirect:"error",body:JSON.stringify({amount:order.amount_halalas})});
  if(!r.ok)return json({error:"refund_review_required"},409);
  const result=await r.json();
  if(result.id!==order.provider_payment||result.invoice_id!==order.provider_invoice||result.amount!==order.amount_halalas||result.currency!=="SAR"||result.refunded!==order.amount_halalas||result.status!=="refunded")return json({error:"refund_review_required"},409);
   await recordRefund(env,order);await adminLog(env,user.user_id,order.user_id,"sandbox_refunded",{order:order.id});return json({status:"refunded",test:true});
 }
 if(path==="/api/admin/test-reconcile"&&req.method==="POST"){
  if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
  if(!sandboxReady(env)||env.TEST_ENTITLEMENTS_ENABLED!=="1")return json({error:"checkout_not_enabled"},503);
  const v=await body(req);if(!safeId(v.order))return json({error:"invalid_request"},400);
  const order=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE id=?").bind(v.order).first();if(!order)return json({error:"not_found"},404);
  return reconcileTest(env,order);
 }
  if(path==="/api/admin/audit"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT action,actor_id,target_id,detail,created_at FROM admin_audit ORDER BY created_at DESC,id DESC LIMIT 50").all();return json({events:results})}
 if(path==="/api/admin/trial"&&req.method==="POST"){
  if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
  if(env.ADMIN_TRIALS_ENABLED!=="1")return json({error:"trial_management_disabled"},403);
  const v=await body(req);if(!safeId(v.user_id)||!["grant","revoke"].includes(v.action)||v.user_id===user.user_id)return json({error:"invalid_request"},400);
  if(!await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(v.user_id).first())return json({error:"not_found"},404);
  if(v.action==="grant"&&(!["monthly","yearly"].includes(v.plan_id)||!Number.isInteger(v.days)||v.days<1||v.days>90))return json({error:"invalid_request"},400);
  const expiry=v.action==="grant"?new Date(Date.now()+v.days*DAY*1000).toISOString():null;
  const change=v.action==="grant"?env.DB.prepare("INSERT INTO admin_trials(user_id,plan_id,ends_at,assigned_by) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET plan_id=excluded.plan_id,ends_at=excluded.ends_at,assigned_by=excluded.assigned_by,updated_at=CURRENT_TIMESTAMP").bind(v.user_id,v.plan_id,expiry,user.user_id):env.DB.prepare("DELETE FROM admin_trials WHERE user_id=?").bind(v.user_id);
   await env.DB.batch([change,env.DB.prepare("INSERT INTO admin_audit(id,actor_id,target_id,action,detail) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),user.user_id,v.user_id,v.action==="grant"?"trial_granted":"trial_revoked",JSON.stringify({plan:v.plan_id||null,ends_at:expiry}))]);await adminLog(env,user.user_id,v.user_id,v.action==="grant"?"trial_granted":"trial_revoked",{plan:v.plan_id||null,ends_at:expiry});
  return json({ok:true,ends_at:expiry});
 }
 return json({error:"not_found"},404);
}
// Stored report snapshots use D1 for text and private R2 for image-heavy payloads.
// Inline object references are generated server side; never dereference client supplied keys.
async function reportStorage(env,uid,id,content){
 const payload=JSON.stringify(content),size=enc.encode(payload).byteLength;
 const media=JSON.stringify(content).includes("data:image/");
 if(!media&&size<=65536)return {data:payload,key:null,size};
 if(!env.REPORT_BUCKET)return null;
 const key=uid+"/sync/"+id+"/"+crypto.randomUUID()+".json";
 await env.REPORT_BUCKET.put(key,payload,{httpMetadata:{contentType:"application/json"}});
 return {data:"{}",key,size};
}
async function dropAsset(env,key){if(key&&env.REPORT_BUCKET)try{await env.REPORT_BUCKET.delete(key)}catch{console.error("sync_cleanup_required")}}
function packedKey(packed,uid,id){return packed&&typeof packed.object_key==="string"&&packed.object_key.startsWith(uid+"/sync/"+id+"/")?packed.object_key:null}
async function storedContentBytes(env,row,uid){
 const packed=JSON.parse(row.content_json||"{}");
 const key=row.schema_version===2?packedKey(packed,uid,row.report_id||row.id):null;
 if(key){if(!env.REPORT_BUCKET)throw Error("storage_unavailable");const head=await env.REPORT_BUCKET.head(key);if(!head)throw Error("storage_unavailable");return {bytes:Number(head.size||0),key}}
 const content=row.schema_version===2&&packed.content!==undefined?packed.content:packed;
 return {bytes:enc.encode(JSON.stringify(content)).byteLength,key:null};
}
 async function storageUsage(env,uid){
 const {results:reports}=await env.DB.prepare("SELECT id AS report_id,id,content_json,schema_version,storage_bytes,deleted_at FROM reports WHERE user_id=?").bind(uid).all();
 const {results:versions}=await env.DB.prepare("SELECT report_id,content_json,schema_version FROM report_versions WHERE user_id=?").bind(uid).all();
 const keys=new Set(),sumRows=async rows=>{let bytes=0;for(const row of rows){const value=await storedContentBytes(env,row,uid);if(value.key){if(!keys.has(value.key)){keys.add(value.key);bytes+=value.bytes}}else bytes+=value.bytes}return bytes};
 const reportBytes=await sumRows(reports),versionBytes=await sumRows(versions);
 const images=await env.DB.prepare("SELECT COUNT(*) AS count,COALESCE(SUM(byte_size),0) AS bytes FROM report_images WHERE user_id=?").bind(uid).first();
  const backups=await env.DB.prepare("SELECT COUNT(*) AS count,COALESCE(SUM(byte_size),0) AS bytes FROM report_backups WHERE user_id=? AND status IN ('pending','ready')").bind(uid).first();
  return {reports,versions,reportBytes,versionBytes,imageBytes:Number(images?.bytes||0),backupBytes:Number(backups?.bytes||0),imageCount:Number(images?.count||0),backupCount:Number(backups?.count||0),keys};
 }
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function withStorageLock(env,uid,work){
  const token=crypto.randomUUID(),deadline=Date.now()+5000;
  for(let attempt=0;attempt<8;attempt++){
   const row=await env.DB.prepare("INSERT INTO storage_locks(user_id,token,expires_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET token=excluded.token,expires_at=excluded.expires_at WHERE storage_locks.expires_at<? RETURNING token").bind(uid,token,deadline,Date.now()).first();
   if(row?.token===token)break;
   if(attempt===7)throw Error("storage_busy");
   await wait(25*(attempt+1));
  }
  try{return await work()}finally{await env.DB.prepare("DELETE FROM storage_locks WHERE user_id=? AND token=?").bind(uid,token).run()}
 }
async function usage(env,uid){
 try{
  const stored=await storageUsage(env,uid),active=stored.reports.filter(x=>x.deleted_at===null).length,deleted=stored.reports.length-active,folders=await env.DB.prepare("SELECT COUNT(*) AS count FROM report_folders WHERE user_id=?").bind(uid).first(),access=await entitlementV2(env,await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE user_id=?").bind(uid).first()),total=stored.reportBytes+stored.versionBytes+stored.imageBytes+stored.backupBytes,limit=Number(access.storage_limit_bytes||0),percent=limit>0?Math.round(total/limit*100):null;
  return json({reports:active,deleted_reports:deleted,versions:stored.versions.length,report_limit:access.report_limit,folders:Number(folders?.count||0),folder_limit:access.folder_limit,storage_bytes:total,storage_limit_bytes:limit,storage_limit_configured:limit>0,storage_percent:percent,storage_warning:percent!==null&&percent>=80,storage_breakdown:{reports:stored.reportBytes,versions:stored.versionBytes,images:stored.imageBytes,backups:stored.backupBytes},image_count:stored.imageCount,backup_count:stored.backupCount});
 }catch(error){if(error?.message==="storage_unavailable")return json({error:"storage_unavailable"},503);throw error}
}
async function reportVersions(env,req,path,uid,access){
 const match=path.match(/^\/api\/reports\/([^/]+)\/versions(?:\/(\d+)\/restore)?$/);if(!match||!safeId(match[1]))return json({error:"not_found"},404);const id=match[1],revision=match[2]?Number(match[2]):null;
 const report=await env.DB.prepare("SELECT id,title,revision,deleted_at,content_json,schema_version FROM reports WHERE id=? AND user_id=?").bind(id,uid).first();if(!report)return json({error:"not_found"},404);
 if(req.method==="GET"&&!revision){const {results}=await env.DB.prepare("SELECT revision,title,reason,created_at FROM report_versions WHERE report_id=? AND user_id=? ORDER BY revision DESC LIMIT 50").bind(id,uid).all();return json({versions:results})}
 if(req.method!=="POST"||!revision)return json({error:"method_not_allowed"},405,{Allow:"GET, POST"});
 const version=await env.DB.prepare("SELECT title,content_json,schema_version,revision FROM report_versions WHERE report_id=? AND user_id=? AND revision=?").bind(id,uid,revision).first();if(!version)return json({error:"not_found"},404);
 const packed=JSON.parse(version.content_json),key=version.schema_version===2?packedKey(packed,uid,id):null;let sourceContent=version.schema_version===2?(packed.content??packed):packed;if(key){if(!env.REPORT_BUCKET)return json({error:"storage_unavailable"},503);const object=await env.REPORT_BUCKET.head(key);if(!object)return json({error:"storage_unavailable"},503);const full=await env.REPORT_BUCKET.get(key);if(!full)return json({error:"storage_unavailable"},503);sourceContent=JSON.parse(await new Response(full.body).text())}
 if(JSON.stringify(sourceContent).includes("data:image/")&&!access.cloud_images)return json({error:"cloud_images_not_enabled"},403);
  try{return await withStorageLock(env,uid,async()=>{
   if(report.deleted_at!==null){const count=await env.DB.prepare("SELECT COUNT(*) AS count FROM reports WHERE user_id=? AND deleted_at IS NULL").bind(uid).first();if(Number(access.report_limit||0)>0&&Number(count?.count||0)>=Number(access.report_limit))return json({error:"report_limit"},409)}
   const sourceBytes=(await storedContentBytes(env,{...version,report_id:id},uid)).bytes,storage=await storageUsage(env,uid),sourceAddsKey=key&&!storage.keys.has(key),limit=Number(access.storage_limit_bytes||0),projected=storage.reportBytes+storage.versionBytes+storage.imageBytes+storage.backupBytes+(sourceAddsKey?sourceBytes:key?0:sourceBytes);if(limit>0&&projected>limit)return json({error:"storage_limit"},409);
   const newRevision=Number(report.revision)+1;try{await env.DB.batch([env.DB.prepare("INSERT INTO report_versions(id,report_id,user_id,revision,title,content_json,schema_version,reason) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(report_id,revision) DO NOTHING").bind(crypto.randomUUID(),id,uid,report.revision,report.title,report.content_json,report.schema_version,"restore_source"),env.DB.prepare("UPDATE reports SET title=?,content_json=?,schema_version=?,storage_bytes=?,revision=?,deleted_at=NULL,updated_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND revision=?").bind(version.title,version.content_json,version.schema_version,sourceBytes,newRevision,id,uid,report.revision)]);}catch{return json({error:"conflict"},409)}
   return json({id,revision:newRevision,restored_from:revision});
  })}catch(error){if(error?.message==="storage_busy")return json({error:"storage_busy"},503);throw error}
}
async function reportTrash(env,req,path,uid,access){
 const match=path.match(/^\/api\/reports\/([^/]+)\/(trash|restore)$/);if(!match||!safeId(match[1]))return json({error:"not_found"},404);if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});const deleted=match[2]==="trash";
  if(!deleted){try{return await withStorageLock(env,uid,async()=>{const row=await env.DB.prepare("SELECT id FROM reports WHERE id=? AND user_id=? AND deleted_at IS NOT NULL").bind(match[1],uid).first();if(!row)return json({error:"not_found"},404);const count=await env.DB.prepare("SELECT COUNT(*) AS count FROM reports WHERE user_id=? AND deleted_at IS NULL").bind(uid).first();if(Number(access.report_limit||0)>0&&Number(count?.count||0)>=Number(access.report_limit))return json({error:"report_limit"},409);const restored=await env.DB.prepare("UPDATE reports SET deleted_at=NULL WHERE id=? AND user_id=? RETURNING id,deleted_at").bind(match[1],uid).first();return restored?json({ok:true,id:restored.id,deleted_at:restored.deleted_at}):json({error:"not_found"},404)})}catch(error){if(error?.message==="storage_busy")return json({error:"storage_busy"},503);throw error}}
  const row=await env.DB.prepare("UPDATE reports SET deleted_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? RETURNING id,deleted_at").bind(match[1],uid).first();return row?json({ok:true,id:row.id,deleted_at:row.deleted_at}):json({error:"not_found"},404);
}
async function trash(env,req,uid){if(req.method!=="GET")return json({error:"method_not_allowed"},405,{Allow:"GET"});const {results}=await env.DB.prepare("SELECT id,title,revision,updated_at,deleted_at FROM reports WHERE user_id=? AND deleted_at IS NOT NULL ORDER BY deleted_at DESC LIMIT 100").bind(uid).all();return json({reports:results});}
function imageInfo(type,bytes){
 const a=new Uint8Array(bytes),text=new TextDecoder(),validSize=(width,height)=>Number.isInteger(width)&&Number.isInteger(height)&&width>0&&height>0&&width<=12000&&height<=12000;
 if(type==="image/png"&&a.length>=24&&a.slice(0,8).join(",")==="137,80,78,71,13,10,26,10"){const view=new DataView(a.buffer,a.byteOffset,a.byteLength);if(text.decode(a.slice(12,16))!=="IHDR"||view.getUint32(8)>a.length-8||!validSize(view.getUint32(16),view.getUint32(20)))return null;return "png"}
 if(type==="image/webp"&&a.length>=30&&text.decode(a.slice(0,4))==="RIFF"&&text.decode(a.slice(8,12))==="WEBP"){const view=new DataView(a.buffer,a.byteOffset,a.byteLength);if(view.getUint32(4,true)+8>a.length)return null;const chunk=text.decode(a.slice(12,16));if(chunk==="VP8X"&&a.length>=30)return validSize(1+((a[24])|(a[25]<<8)|(a[26]<<16)),1+((a[27])|(a[28]<<8)|(a[29]<<16)))?"webp":null;if(chunk==="VP8L"&&a.length>=25)return a[21]===47?"webp":null;if(chunk==="VP8 "&&a.length>=30&&a[23]===157)return validSize(a[26]|(a[27]<<8),a[28]|(a[29]<<8))?"webp":null;return null}
 if(type==="image/jpeg"&&a.length>=4&&a[0]===255&&a[1]===216){let offset=2;while(offset+3<a.length){if(a[offset]!==255){offset++;continue}while(offset<a.length&&a[offset]===255)offset++;const marker=a[offset++];if(marker===217)break;if(marker===218)break;if(marker===1||(marker>=208&&marker<=215))continue;if(offset+1>=a.length)break;const size=(a[offset]<<8)|a[offset+1];if(size<2||offset+size>a.length)break;if((marker>=192&&marker<=195)||(marker>=197&&marker<=199)||(marker>=201&&marker<=203)||(marker>=205&&marker<=207)){if(size>=7){const height=(a[offset+3]<<8)|a[offset+4],width=(a[offset+5]<<8)|a[offset+6];if(validSize(width,height)&&a[a.length-2]===255&&a[a.length-1]===217)return "jpg";}}offset+=size}return null}
 return null
}
async function reportImages(env,req,path,uid,access){
 const match=path.match(/^\/api\/reports\/([^/]+)\/images(?:\/([^/]+))?$/);if(!match||!safeId(match[1])||match[2]&&!safeId(match[2]))return json({error:"not_found"},404);const reportId=match[1],imageId=match[2];const report=await env.DB.prepare("SELECT id FROM reports WHERE id=? AND user_id=? AND deleted_at IS NULL").bind(reportId,uid).first();if(!report)return json({error:"not_found"},404);
 if(req.method==="GET"){const row=imageId?await env.DB.prepare("SELECT id,object_key,mime_type FROM report_images WHERE id=? AND report_id=? AND user_id=?").bind(imageId,reportId,uid).first():null;if(imageId&&!row)return json({error:"not_found"},404);if(!imageId){const {results}=await env.DB.prepare("SELECT id,mime_type,byte_size,created_at FROM report_images WHERE report_id=? AND user_id=? ORDER BY created_at DESC").bind(reportId,uid).all();return json({images:results})}if(!env.REPORT_BUCKET)return json({error:"storage_unavailable"},503);const object=await env.REPORT_BUCKET.get(row.object_key);if(!object)return json({error:"storage_unavailable"},503);return new Response(object.body,{headers:{...security,"Content-Type":row.mime_type,"Cache-Control":"private, no-store"}})}
 if(req.method==="DELETE"){if(!imageId)return json({error:"invalid_request"},400);if(!env.REPORT_BUCKET)return json({error:"storage_unavailable"},503);const row=await env.DB.prepare("SELECT object_key FROM report_images WHERE id=? AND report_id=? AND user_id=?").bind(imageId,reportId,uid).first();if(!row)return json({error:"not_found"},404);try{await env.REPORT_BUCKET.delete(row.object_key)}catch{return json({error:"storage_unavailable"},503)}await env.DB.prepare("DELETE FROM report_images WHERE id=? AND report_id=? AND user_id=?").bind(imageId,reportId,uid).run();return json({ok:true})}
  if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"GET, POST, DELETE"});if(!access.cloud_images||!env.REPORT_BUCKET)return json({error:"cloud_images_not_enabled"},403);const type=(req.headers.get("Content-Type")||"").split(";")[0].toLowerCase(),length=Number(req.headers.get("Content-Length")||0);if(!["image/jpeg","image/png","image/webp"].includes(type)||length>5*1024*1024)return json({error:"invalid_file"},400);const bytes=await req.arrayBuffer();if(bytes.byteLength===0||bytes.byteLength>5*1024*1024)return json({error:"invalid_file"},400);const ext=imageInfo(type,bytes);if(!ext)return json({error:"invalid_file"},400);const id=crypto.randomUUID(),key=uid+"/images/"+reportId+"/"+id+"."+ext;let reserved=false;try{reserved=await withStorageLock(env,uid,async()=>{const limitBytes=Number(access.storage_limit_bytes||0),used=await storageUsage(env,uid),usedBytes=used.reportBytes+used.versionBytes+used.imageBytes+used.backupBytes;if(limitBytes>0&&usedBytes+bytes.byteLength>limitBytes)return false;await env.REPORT_BUCKET.put(key,bytes,{httpMetadata:{contentType:type}});await env.DB.prepare("INSERT INTO report_images(id,user_id,report_id,object_key,mime_type,byte_size) VALUES(?,?,?,?,?,?)").bind(id,uid,reportId,key,type,bytes.byteLength).run();return true})}catch(error){try{await env.REPORT_BUCKET.delete(key)}catch{}if(error?.message==="storage_busy")return json({error:"storage_busy"},503);return json({error:"storage_unavailable"},503)}if(!reserved)return json({error:"storage_limit"},409);return json({id,mime_type:type,byte_size:bytes.byteLength},201);
}
async function productApi(env,req,path){
 const method=req.method;
 if(method!=="GET"&&req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
 const user=authReady(env)?await current(env,req):null;
 if(path==="/api/entitlements"){if(method!=="GET")return json({error:"method_not_allowed"},405);return json(await entitlementV2(env,user))}
 if(!user)return json({error:"authentication_required"},401);
 const uid=user.user_id;
 if(path==="/api/profile"){
  if(method==="GET"){const r=await env.DB.prepare("SELECT settings_json FROM profiles WHERE user_id=? AND id=?").bind(uid,"profile-"+uid).first();const c=await env.DB.prepare("SELECT display_name,email FROM auth_credentials WHERE user_id=?").bind(uid).first();return json({profile:{display_name:c?.display_name||"",email:c?.email||user.email,language:"ar",school:"",teacher:"",stage:"",...(r?JSON.parse(r.settings_json):{})}})}
  if(method!=="PUT")return json({error:"method_not_allowed"},405);
  const v=await body(req);const old=await env.DB.prepare("SELECT settings_json FROM profiles WHERE user_id=? AND id=?").bind(uid,"profile-"+uid).first();let previous=old?JSON.parse(old.settings_json):{};for(const k of ["school","teacher","stage"]){if(v[k]!==undefined&&!bounded(v[k],120))return json({error:"invalid_request"},400);if(v[k]!==undefined)previous[k]=v[k].trim()}if(v.language!==undefined&&!['ar','en'].includes(v.language))return json({error:"invalid_request"},400);if(v.language!==undefined)previous.language=v.language;if(v.display_name!==undefined&&!bounded(v.display_name,100)||v.display_name!==undefined&&!v.display_name.trim())return json({error:"invalid_request"},400);const display=v.display_name===undefined?null:v.display_name.trim();const p={language:"ar",school:"",teacher:"",stage:"",...previous};const statements=[env.DB.prepare("INSERT INTO profiles(id,user_id,name,settings_json) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET settings_json=excluded.settings_json,updated_at=CURRENT_TIMESTAMP WHERE profiles.user_id=excluded.user_id").bind("profile-"+uid,uid,"default",JSON.stringify(p))];if(display!==null)statements.push(env.DB.prepare("UPDATE auth_credentials SET display_name=? WHERE user_id=?").bind(display,uid));await env.DB.batch(statements);return json({profile:{...p,display_name:display===null?undefined:display,email:user.email}})
  }
  if(path==="/api/sessions")return sessions(env,req,user);
  if(path==="/api/account/export"){if(method!=="GET")return json({error:"method_not_allowed"},405,{Allow:"GET"});return exportAccount(env,user)}
  if(path==="/api/account/delete")return deleteAccount(env,req,user);
  if(path==="/api/support"){
   if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,subject,message,status,priority,admin_note,created_at,updated_at FROM support_tickets WHERE user_id=? ORDER BY updated_at DESC LIMIT 50").bind(uid).all();return json({tickets:results})}
   if(method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"GET, POST"});const v=await body(req,64*1024);if(!bounded(v.subject,120)||!v.subject.trim()||!bounded(v.message,4000)||!v.message.trim())return json({error:"invalid_request"},400);const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO support_tickets(id,user_id,subject,message) VALUES(?,?,?,?)").bind(id,uid,v.subject.trim(),v.message.trim()).run();await env.DB.prepare("INSERT INTO system_logs(id,level,event,path,detail,user_id) VALUES(?,?,?,?,?,?)").bind(crypto.randomUUID(),"info","support_ticket_created",path,JSON.stringify({ticket:id}),uid).run();return json({ok:true,id},201);
  }
  if(path==="/api/templates"&&method==="GET"){const {results}=await env.DB.prepare("SELECT id,name,content_json,user_id FROM report_templates WHERE user_id IS NULL OR user_id=? ORDER BY name LIMIT 100").bind(uid).all();return json({templates:results.map(x=>({id:x.id,name:x.name,content:JSON.parse(x.content_json),owned:x.user_id===uid}))})}
  if(path==="/api/templates"&&method==="POST"){const v=await body(req,256*1024);if(!bounded(v.name,120)||!v.name.trim()||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||enc.encode(JSON.stringify(v.content)).byteLength>256*1024)return json({error:"invalid_request"},400);const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO report_templates(id,user_id,name,content_json) VALUES(?,?,?,?)").bind(id,uid,v.name.trim(),JSON.stringify(v.content)).run();return json({id,name:v.name.trim()},201)}
  const userTemplate=path.match(/^\/api\/templates\/([a-zA-Z0-9_-]+)$/);if(userTemplate&&method==="PUT"){const v=await body(req,256*1024);if(!bounded(v.name,120)||!v.name.trim()||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||enc.encode(JSON.stringify(v.content)).byteLength>256*1024)return json({error:"invalid_request"},400);const row=await env.DB.prepare("UPDATE report_templates SET name=?,content_json=? WHERE id=? AND user_id=? RETURNING id").bind(v.name.trim(),JSON.stringify(v.content),userTemplate[1],uid).first();return row?json({ok:true}):json({error:"not_found"},404)}if(userTemplate&&method==="DELETE"){const row=await env.DB.prepare("DELETE FROM report_templates WHERE id=? AND user_id=? RETURNING id").bind(userTemplate[1],uid).first();return row?json({ok:true}):json({error:"not_found"},404)}
 if(path==="/api/usage")return usage(env,uid);
 if(path==="/api/trash")return trash(env,req,uid);
 const access=await entitlementV2(env,user);if(!access.cloud_reports)return json({error:"cloud_reports_not_enabled"},403);
 if(path.match(/^\/api\/reports\/[^/]+\/images(?:\/[^/]+)?$/))return reportImages(env,req,path,uid,access);
 if(path.match(/^\/api\/reports\/[^/]+\/versions(?:\/\d+\/restore)?$/))return reportVersions(env,req,path,uid,access);
 if(path.match(/^\/api\/reports\/[^/]+\/(trash|restore)$/))return reportTrash(env,req,path,uid,access);
  if(path==="/api/backups"||path.startsWith("/api/backups/")){if(!access.cloud_backups)return json({error:"cloud_backups_not_enabled"},403);return backups(env,req,path,uid,access);}
 if(path==="/api/folders"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,name FROM report_folders WHERE user_id=? ORDER BY name LIMIT 100").bind(uid).all();return json({folders:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req);if(!bounded(v.name,80)||!v.name.trim())return json({error:"invalid_request"},400);
  const id=crypto.randomUUID();const n=await env.DB.prepare("INSERT OR IGNORE INTO report_folders(id,user_id,name) SELECT ?,?,? WHERE (SELECT COUNT(*) FROM report_folders WHERE user_id=?)<? RETURNING id").bind(id,uid,v.name.trim(),uid,access.folder_limit).first();return n?json({id,name:v.name.trim()},201):json({error:"duplicate_or_limit"},409);
 }
 const folderMatch=path.match(/^\/api\/folders\/([a-zA-Z0-9_-]+)$/);if(folderMatch&&method==="PUT"){const v=await body(req);if(!bounded(v.name,80)||!v.name.trim())return json({error:"invalid_request"},400);const row=await env.DB.prepare("UPDATE report_folders SET name=? WHERE id=? AND user_id=? RETURNING id,name").bind(v.name.trim(),folderMatch[1],uid).first();return row?json(row):json({error:"not_found"},404)}if(folderMatch&&method==="DELETE"){const row=await env.DB.prepare("SELECT id FROM report_folders WHERE id=? AND user_id=?").bind(folderMatch[1],uid).first();if(!row)return json({error:"not_found"},404);await env.DB.batch([env.DB.prepare("UPDATE reports SET folder_id=NULL WHERE folder_id=? AND user_id=?").bind(folderMatch[1],uid),env.DB.prepare("DELETE FROM report_folders WHERE id=? AND user_id=?").bind(folderMatch[1],uid)]);return json({ok:true})}
 if(path==="/api/reports"||path==="/api/reports/import"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,title,revision,folder_id,updated_at FROM reports WHERE user_id=? AND deleted_at IS NULL ORDER BY updated_at DESC LIMIT 1000").bind(uid).all();return json({reports:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req,8*1024*1024);if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||v.source_local_id!==undefined&&!safeId(v.source_local_id)||v.folder_id!==undefined&&!safeId(v.folder_id))return json({error:"invalid_request"},400);
  if(v.folder_id&&!await env.DB.prepare("SELECT id FROM report_folders WHERE id=? AND user_id=?").bind(v.folder_id,uid).first())return json({error:"folder_not_found"},404);
   if(v.source_local_id){const prior=await env.DB.prepare("SELECT id,title,revision FROM reports WHERE user_id=? AND source_local_id=?").bind(uid,v.source_local_id).first();if(prior)return json({...prior,imported:true},200)}
   if(JSON.stringify(v.content).includes("data:image/")&&!access.cloud_images)return json({error:"cloud_images_not_enabled"},403);
   const id=crypto.randomUUID();
   try{return await withStorageLock(env,uid,async()=>{
    const prior=v.source_local_id?await env.DB.prepare("SELECT id,title,revision FROM reports WHERE user_id=? AND source_local_id=?").bind(uid,v.source_local_id).first():null;if(prior)return json({...prior,imported:true},200);
    const store=await reportStorage(env,uid,id,v.content);if(!store)return json({error:"image_storage_not_configured"},503);
    const storageLimit=Number(access.storage_limit_bytes||0);if(storageLimit>0){const used=await storageUsage(env,uid),usedBytes=used.reportBytes+used.versionBytes+used.imageBytes+used.backupBytes;if(usedBytes+store.size>storageLimit){await dropAsset(env,store.key);return json({error:"storage_limit"},409)}}
    const packed=JSON.stringify({format:"taqariri-sync-v1",content:JSON.parse(store.data),object_key:store.key});
    try{const r=await env.DB.prepare("INSERT INTO reports(id,user_id,title,content_json,schema_version,source_local_id,folder_id,storage_bytes) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM reports WHERE user_id=? AND deleted_at IS NULL)<? RETURNING id,revision").bind(id,uid,v.title.trim(),packed,2,v.source_local_id||null,v.folder_id||null,store.size,uid,access.report_limit).first();if(!r)await dropAsset(env,store.key);if(r&&v.source_local_id)await env.DB.prepare("INSERT OR IGNORE INTO sync_imports(id,user_id,source_local_id,report_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),uid,v.source_local_id,id).run();return r?json(r,201):json({error:"report_limit"},409)}catch(error){await dropAsset(env,store.key);if(v.source_local_id){const duplicate=await env.DB.prepare("SELECT id,title,revision FROM reports WHERE user_id=? AND source_local_id=?").bind(uid,v.source_local_id).first();if(duplicate)return json({...duplicate,imported:true},200)}console.error("sync_reconciliation_required");throw error}
   })}catch(error){if(error?.message==="storage_busy")return json({error:"storage_busy"},503);throw error}
 }
 const match=path.match(/^\/api\/reports\/([^/]+)$/);if(!match||!safeId(match[1]))return json({error:"not_found"},404);const id=match[1];
 if(method==="GET"){const r=await env.DB.prepare("SELECT id,title,content_json,schema_version,revision,folder_id,updated_at FROM reports WHERE id=? AND user_id=? AND deleted_at IS NULL").bind(id,uid).first();if(!r)return json({error:"not_found"},404);
  const packed=JSON.parse(r.content_json);let content=packed;
  if(r.schema_version===2){content=packed.content;if(packed.object_key){if(!env.REPORT_BUCKET||!packed.object_key.startsWith(uid+"/sync/"+id+"/"))return json({error:"storage_unavailable"},503);const o=await env.REPORT_BUCKET.get(packed.object_key);if(!o)return json({error:"storage_unavailable"},503);content=JSON.parse(await new Response(o.body).text())}}
  return json({id:r.id,title:r.title,revision:r.revision,folder_id:r.folder_id,updated_at:r.updated_at,content});
 }
 if(method==="PUT"){
  const v=await body(req,8*1024*1024);if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||!Number.isInteger(v.revision)||v.revision<1||v.folder_id!==undefined&&v.folder_id!==null&&!safeId(v.folder_id))return json({error:"invalid_request"},400);
   if(v.folder_id&&!await env.DB.prepare("SELECT id FROM report_folders WHERE id=? AND user_id=?").bind(v.folder_id,uid).first())return json({error:"folder_not_found"},404);
    if(JSON.stringify(v.content).includes("data:image/")&&!access.cloud_images)return json({error:"cloud_images_not_enabled"},403);
   try{return await withStorageLock(env,uid,async()=>{
    const previous=await env.DB.prepare("SELECT id,title,content_json,schema_version,revision,folder_id,storage_bytes FROM reports WHERE id=? AND user_id=? AND revision=? AND deleted_at IS NULL").bind(id,uid,v.revision).first();if(!previous)return json({error:"not_found_or_conflict"},409);
    const store=await reportStorage(env,uid,id,v.content);if(!store)return json({error:"image_storage_not_configured"},503);
    const storageLimit=Number(access.storage_limit_bytes||0);if(storageLimit>0){const used=await storageUsage(env,uid),usedBytes=used.reportBytes+used.versionBytes+used.imageBytes+used.backupBytes;if(usedBytes+store.size>storageLimit){await dropAsset(env,store.key);return json({error:"storage_limit"},409)}}
    const packed=JSON.stringify({format:"taqariri-sync-v1",content:JSON.parse(store.data),object_key:store.key});
    let r;try{await env.DB.batch([env.DB.prepare("INSERT INTO report_versions(id,report_id,user_id,revision,title,content_json,schema_version,reason) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(report_id,revision) DO NOTHING").bind(crypto.randomUUID(),id,uid,previous.revision,previous.title,previous.content_json,previous.schema_version,"autosave"),env.DB.prepare("UPDATE reports SET title=?,content_json=?,schema_version=2,folder_id=?,storage_bytes=?,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND revision=? AND deleted_at IS NULL").bind(v.title.trim(),packed,v.folder_id===undefined?previous.folder_id:v.folder_id,store.size,id,uid,v.revision)]);r=await env.DB.prepare("SELECT id,revision FROM reports WHERE id=? AND user_id=?").bind(id,uid).first()}catch(error){await dropAsset(env,store.key);console.error("sync_reconciliation_required");throw error}
    if(!r||Number(r.revision)!==Number(v.revision)+1){await dropAsset(env,store.key);return json({error:"not_found_or_conflict"},409)}
    return json(r);
   })}catch(error){if(error?.message==="storage_busy")return json({error:"storage_busy"},503);throw error}
 }
 // Avoid irreversible deletion until UI and archive policy are ready.
 return json({error:"method_not_allowed"},405,{Allow:"GET, PUT"})
}

// Sandbox only; separate test receipts and opt-in sandbox entitlements. No real invoices or paid entitlements.
const sandboxReady=e=>authReady(e)&&e.MOYASAR_TEST_ENABLED==="1"&&typeof e.MOYASAR_TEST_SECRET==="string"&&e.MOYASAR_TEST_SECRET.startsWith("sk_test_");
const providerHeaders=e=>({Authorization:"Basic "+btoa(e.MOYASAR_TEST_SECRET+":"),"Content-Type":"application/json"});
async function providerInvoice(env,order){
 if(!safeId(order.provider_invoice))return null;
 const r=await fetch("https://api.moyasar.com/v1/invoices/"+encodeURIComponent(order.provider_invoice),{headers:providerHeaders(env),redirect:"error"});if(!r.ok)return null;
 const inv=await r.json();return inv.id===order.provider_invoice&&inv.amount===order.amount_halalas&&inv.currency==="SAR"&&inv.description==="Taqariri sandbox "+order.id?inv:null;
}
function matchingPayment(inv,order,id){
 const p=(Array.isArray(inv.payments)?inv.payments:[]).filter(p=>safeId(p.id)&&(!id||p.id===id)&&p.invoice_id===inv.id&&p.currency==="SAR"&&p.amount===order.amount_halalas&&Number.isInteger(p.refunded)&&p.refunded>=0&&p.refunded<=order.amount_halalas&&["paid","captured","refunded"].includes(p.status)&&(p.status!=="captured"||p.captured===order.amount_halalas));
 return p.length===1?p[0]:null;
}
async function recordRefund(env,order){
 await env.DB.batch([env.DB.prepare("UPDATE sandbox_receipts SET status='refunded',refunded_at=COALESCE(refunded_at,CURRENT_TIMESTAMP) WHERE order_id=? AND user_id=?").bind(order.id,order.user_id),env.DB.prepare("UPDATE test_payment_orders SET status='refunded' WHERE id=? AND user_id=?").bind(order.id,order.user_id)]);
}
async function reconcileTest(env,order){
 const inv=await providerInvoice(env,order);if(!inv)return json({error:"payment_mismatch"},409);
 const status=["initiated","paid","failed","refunded","canceled","on_hold","expired","voided"].includes(inv.status)?inv.status:"unknown";
 let receipt=await env.DB.prepare("SELECT * FROM sandbox_receipts WHERE order_id=? AND user_id=?").bind(order.id,order.user_id).first();
 if(!receipt&&env.TEST_ENTITLEMENTS_ENABLED==="1"&&status==="paid"){
  const p=matchingPayment(inv,order);
  if(!p||p.refunded!==0||!["paid","captured"].includes(p.status))return json({error:"payment_mismatch"},409);
  // Serialize renewal and receipt in one INSERT; duplicate verification cannot extend again.
  const duration=order.plan_id==="yearly"?"+365 days":"+30 days";
  await env.DB.prepare("INSERT OR IGNORE INTO sandbox_receipts(order_id,user_id,provider_payment,plan_id,number,amount_halalas,currency,status,starts_at,ends_at) SELECT ?,?,?,?,?,?,'SAR','paid',base,datetime(base,?) FROM (SELECT MAX(CURRENT_TIMESTAMP,COALESCE((SELECT MAX(ends_at) FROM sandbox_receipts WHERE user_id=? AND status='paid'),CURRENT_TIMESTAMP)) AS base)").bind(order.id,order.user_id,p.id,order.plan_id,"TEST-"+order.id,order.amount_halalas,duration,order.user_id).run();
  receipt=await env.DB.prepare("SELECT * FROM sandbox_receipts WHERE order_id=? AND user_id=?").bind(order.id,order.user_id).first();
  if(!receipt)return json({error:"payment_mismatch"},409);
 }
 if(receipt&&receipt.status!=="refunded"){
  const p=matchingPayment(inv,order,receipt.provider_payment);
  if(p&&p.refunded===order.amount_halalas){await recordRefund(env,order);receipt.status="refunded"}
  else if(!p||p.refunded>0||status!=="paid"){await env.DB.prepare("UPDATE sandbox_receipts SET status='review' WHERE order_id=? AND status='paid'").bind(order.id).run();if(receipt.status==="paid")receipt.status="review"}
 }
 const effective=receipt?.status==="refunded"?"refunded":status;
 await env.DB.prepare("UPDATE test_payment_orders SET status=? WHERE id=? AND user_id=? AND status<>'refunded'").bind(effective,order.id,order.user_id).run();
 return json({status:effective,test:true,subscription_activated:false,sandbox_entitlement:receipt?.status==="paid",receipt:receipt?{number:receipt.number,status:receipt.status,starts_at:receipt.starts_at,ends_at:receipt.ends_at}:null});
}
async function moyasarWebhook(env,req){
 if(!sandboxReady(env)||typeof env.MOYASAR_TEST_WEBHOOK_SECRET!=="string"||env.MOYASAR_TEST_WEBHOOK_SECRET.length<16)return json({error:"webhook_not_configured"},503);
 if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});
 const v=await body(req,64*1024),provided=String(v.secret_token||req.headers.get("X-Moyasar-Webhook-Secret")||"");
 if(!await equal(await sha(provided),await sha(env.MOYASAR_TEST_WEBHOOK_SECRET)))return json({error:"invalid_webhook_secret"},401);
 if(!safeId(v.id)||typeof v.type!=="string"||v.type.length>80||!v.data||typeof v.data!=="object")return json({error:"invalid_request"},400);
 const seen=await env.DB.prepare("SELECT event_id FROM payment_events WHERE provider=? AND event_id=?").bind("moyasar-test",v.id).first();if(seen)return json({ok:true,duplicate:true});
 if(v.type==="webhook_verification"){await env.DB.prepare("INSERT OR IGNORE INTO payment_events(provider,event_id,event_type) VALUES(?,?,?)").bind("moyasar-test",v.id,v.type).run();return json({ok:true,verification_code:v.data.verification_code||null})}
 if(!["payment_paid","payment_captured","payment_failed","payment_refunded","payment_voided"].includes(v.type))return json({ok:true,ignored:true});
 const d=v.data,invoiceId=typeof d.invoice_id==="string"?d.invoice_id:"",order=invoiceId?await env.DB.prepare("SELECT * FROM test_payment_orders WHERE provider_invoice=?").bind(invoiceId).first():null;
 if(!order)return json({error:"order_not_found"},404);
 if(d.currency!==undefined&&d.currency!=="SAR")return json({error:"payment_mismatch"},409);
 if(d.amount!==undefined&&d.amount!==order.amount_halalas)return json({error:"payment_mismatch"},409);
 if(d.id!==undefined&&!safeId(d.id))return json({error:"invalid_request"},400);
 let result={status:v.type.replace("payment_","")};
 if(v.type==="payment_paid"||v.type==="payment_captured"){
  if(env.TEST_ENTITLEMENTS_ENABLED!=="1")return json({error:"entitlements_not_enabled"},503);
  const settled=await reconcileTest(env,order);if(settled.status>=400)return settled;result=await settled.json();
 }else if(v.type==="payment_refunded"){
  const receipt=await env.DB.prepare("SELECT provider_payment FROM sandbox_receipts WHERE order_id=? AND user_id=?").bind(order.id,order.user_id).first();if(!receipt||receipt.provider_payment!==d.id||d.refunded!==undefined&&d.refunded!==order.amount_halalas)return json({error:"payment_mismatch"},409);await recordRefund(env,order);result={status:"refunded"};
 }else{
  const receipt=await env.DB.prepare("SELECT status FROM sandbox_receipts WHERE order_id=? AND user_id=?").bind(order.id,order.user_id).first();if(receipt?.status==="paid")return json({error:"payment_mismatch"},409);await env.DB.prepare("UPDATE test_payment_orders SET status=? WHERE id=? AND user_id=? AND status<>'refunded'").bind(v.type==="payment_failed"?"failed":"voided",order.id,order.user_id).run();
 }
 await env.DB.prepare("INSERT OR IGNORE INTO payment_events(provider,event_id,event_type) VALUES(?,?,?)").bind("moyasar-test",v.id,v.type).run();return json({ok:true,event_id:v.id,...result});
}
async function testInvoice(env,req,path){
 if(!sandboxReady(env))return json({error:"checkout_not_enabled"},503);
 if(req.method!=="POST")return json({error:"method_not_allowed"},405);
 if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
 const user=await current(env,req);if(!user)return json({error:"authentication_required"},401);if(!await limit(env,req,user.user_id,"test_payment"))return json({error:"too_many_requests"},429);
 if(path!=="/api/checkout")return legacyTestInvoice(env,req,path);
 const v=await body(req);if(!["monthly","yearly"].includes(v.plan))return json({error:"invalid_request"},400);
 const plan=await env.DB.prepare("SELECT id,price_halalas FROM plans WHERE id=? AND active=1 AND currency='SAR' AND price_halalas>=100").bind(v.plan).first();if(!plan)return json({error:"invalid_request"},400);
 const idem=(req.headers.get("Idempotency-Key")||"").trim();if(idem&&!safeId(idem))return json({error:"invalid_request"},400);
 let order=null;
 if(idem){order=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE user_id=? AND idempotency_key=?").bind(user.user_id,idem).first();if(order&&order.plan_id!==plan.id)return json({error:"idempotency_key_reused"},409);if(order?.provider_invoice){const prior=await providerInvoice(env,order);if(prior?.url)return json({checkout_url:prior.url,order:order.id,test:true,reused:true});if(order.status==="initiated")return json({error:"payment_pending",order:order.id},409)}if(order&&["pending","review","creating"].includes(order.status))return json({error:order.status==="review"?"payment_needs_reconciliation":"payment_pending",order:order.id},409)}
 const id=order?.id||crypto.randomUUID();
 if(!order){try{await env.DB.prepare("INSERT INTO test_payment_orders(id,user_id,plan_id,amount_halalas,idempotency_key,status) VALUES(?,?,?,?,?,'pending')").bind(id,user.user_id,plan.id,plan.price_halalas,idem||null).run();order={id,user_id:user.user_id,plan_id:plan.id,amount_halalas:plan.price_halalas,status:"pending"}}catch{if(!idem)throw Error("order_create_failed");order=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE user_id=? AND idempotency_key=?").bind(user.user_id,idem).first();if(!order)return json({error:"payment_order_unavailable"},503);if(order.plan_id!==plan.id)return json({error:"idempotency_key_reused"},409);if(order.provider_invoice||order.status!=="failed")return json({error:order.provider_invoice?"payment_pending":"payment_pending",order:order.id},409)}}else if(order.status==="failed")await env.DB.prepare("UPDATE test_payment_orders SET status='pending' WHERE id=? AND user_id=?").bind(order.id,user.user_id).run();
 const success=originOf(env)+"/saas.html?view=checkout&plan="+plan.id+"&order="+id;let response;
 try{response=await fetch("https://api.moyasar.com/v1/invoices",{method:"POST",headers:providerHeaders(env),redirect:"error",body:JSON.stringify({amount:plan.price_halalas,currency:"SAR",description:"Taqariri sandbox "+id,success_url:success,back_url:success,expired_at:new Date(Date.now()+30*60*1000).toISOString()})})}catch{await env.DB.prepare("UPDATE test_payment_orders SET status='review' WHERE id=? AND user_id=?").bind(id,user.user_id).run();return json({error:"payment_needs_reconciliation",order:id},503)}
 if(!response.ok){await env.DB.prepare("UPDATE test_payment_orders SET status='failed' WHERE id=? AND user_id=?").bind(id,user.user_id).run();return json({error:"payment_provider_unavailable",order:id,retryable:true},502)}
 let invoice;try{invoice=await response.json()}catch{invoice=null}let url;try{url=new URL(invoice?.url)}catch{url=null}
 if(!safeId(invoice?.id)||invoice.amount!==plan.price_halalas||invoice.currency!=="SAR"||!url||url.protocol!=="https:"||url.hostname!=="checkout.moyasar.com"||url.username||url.password){await env.DB.prepare("UPDATE test_payment_orders SET status='failed' WHERE id=? AND user_id=?").bind(id,user.user_id).run();return json({error:"payment_provider_unavailable",order:id,retryable:true},502)}
 await env.DB.prepare("UPDATE test_payment_orders SET provider_invoice=?,status='initiated' WHERE id=? AND user_id=?").bind(invoice.id,id,user.user_id).run();return json({checkout_url:url.href,order:id,test:true,reused:Boolean(order)},order?200:201);
}
async function legacyTestInvoice(env,req,path){
 if(!sandboxReady(env))return json({error:"checkout_not_enabled"},503);
 if(req.method!=="POST")return json({error:"method_not_allowed"},405);
  if(req.headers.get("Origin")!==originOf(env))return json({error:"invalid_request"},403);
 const user=await current(env,req);if(!user)return json({error:"authentication_required"},401);
 if(!await limit(env,req,user.user_id,"test_payment"))return json({error:"too_many_requests"},429);
 const v=await body(req),headers={Authorization:"Basic "+btoa(env.MOYASAR_TEST_SECRET+":"),"Content-Type":"application/json"};
 if(path==="/api/checkout"){
  if(!["monthly","yearly"].includes(v.plan))return json({error:"invalid_request"},400);
  const plan=await env.DB.prepare("SELECT id,price_halalas FROM plans WHERE id=? AND active=1 AND currency='SAR' AND price_halalas>=100").bind(v.plan).first();if(!plan)return json({error:"invalid_request"},400);
  const idem=(req.headers.get("Idempotency-Key")||"").trim();if(idem&&!safeId(idem))return json({error:"invalid_request"},400);if(idem){const prior=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE user_id=? AND idempotency_key=?").bind(user.user_id,idem).first();if(prior?.provider_invoice){const priorInvoice=await providerInvoice(env,prior);if(priorInvoice?.url)return json({checkout_url:priorInvoice.url,order:prior.id,test:true,reused:true})}}
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO test_payment_orders(id,user_id,plan_id,amount_halalas,idempotency_key) VALUES(?,?,?,?,?)").bind(id,user.user_id,plan.id,plan.price_halalas,idem||null).run();
  const success=originOf(env)+"/saas.html?view=checkout&plan="+plan.id+"&order="+id;
  const r=await fetch("https://api.moyasar.com/v1/invoices",{method:"POST",headers,redirect:"error",body:JSON.stringify({amount:plan.price_halalas,currency:"SAR",description:"Taqariri sandbox "+id,success_url:success,back_url:success,expired_at:new Date(Date.now()+30*60*1000).toISOString()})});
  if(!r.ok)return json({error:"payment_provider_unavailable"},502);
  const inv=await r.json();let url;try{url=new URL(inv.url)}catch{return json({error:"payment_provider_unavailable"},502)}
  if(!safeId(inv.id)||inv.amount!==plan.price_halalas||inv.currency!=="SAR"||url.protocol!=="https:"||url.hostname!=="checkout.moyasar.com"||url.username||url.password)return json({error:"payment_provider_unavailable"},502);
  await env.DB.prepare("UPDATE test_payment_orders SET provider_invoice=?,status='initiated' WHERE id=? AND user_id=?").bind(inv.id,id,user.user_id).run();
  return json({checkout_url:url.href,order:id,test:true},201);
 }
 if(!safeId(v.order))return json({error:"invalid_request"},400);
 const order=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE id=? AND user_id=?").bind(v.order,user.user_id).first();if(!order?.provider_invoice)return json({error:"not_found"},404);
 return reconcileTest(env,order);
}
async function api(env,req,path){const sensitive=req.method!=="GET"&&req.method!=="HEAD"||path.startsWith("/api/auth/")||path.startsWith("/api/admin/")||path==="/api/webhooks/moyasar"||path==="/api/checkout"||path==="/api/checkout/verify";if(sensitive&&!await apiLimit(env,req,path))return json({error:"too_many_requests"},429,{"Retry-After":"60"});if(path.startsWith("/api/admin/"))return adminApi(env,req,path);if(path==="/api/webhooks/moyasar")return moyasarWebhook(env,req);if(path.startsWith("/api/account/export/file/")){const user=await current(env,req);if(!user)return json({error:"authentication_required"},401);return exportAccountFile(env,req,user,path)}if(["/api/entitlements","/api/usage","/api/trash","/api/profile","/api/templates","/api/support","/api/folders","/api/reports","/api/sessions","/api/account/export","/api/account/delete"].includes(path)||path.startsWith("/api/reports/")||path.startsWith("/api/templates/")||path.startsWith("/api/folders/")||path==="/api/backups"||path.startsWith("/api/backups/"))return productApi(env,req,path);if(path.startsWith("/api/auth/"))return auth(env,req,path.slice(10));if(path==="/api/checkout"||path==="/api/checkout/verify")return testInvoice(env,req,path);if(!["/api/status","/api/health","/api/plans","/api/account"].includes(path))return json({error:"not_found"},404);if(req.method!=="GET")return json({error:"method_not_allowed"},405,{Allow:"GET"});if(path==="/api/status")return json({auth_enabled:authReady(env),checkout_enabled:false,test_checkout_enabled:sandboxReady(env),api_rate_limit_enabled:env.API_RATE_LIMIT_ENABLED==="1"||env.AUTH_ENABLED==="1"&&env.API_RATE_LIMIT_ENABLED!=="0"});if(path==="/api/health"){const row=await env.DB.prepare("SELECT 1 AS ok").first();return json({status:row?.ok===1?"ok":"unavailable"},row?.ok===1?200:503)}if(path==="/api/account"){if(!authReady(env))return json({authenticated:false});return accountV2(env,req)}const {results}=await env.DB.prepare("SELECT id,name,price_halalas,currency,billing_period,report_limit,folder_limit,storage_limit_bytes,cloud_reports,cloud_backups,cloud_images FROM plans WHERE active=1 ORDER BY price_halalas").all();return json({plans:results,checkout_enabled:false})}
async function entitlementV2(env,user){
 const active=user&&await activePlan(env,user.user_id);
 const free=await env.DB.prepare("SELECT id,name,report_limit,folder_limit,storage_limit_bytes,cloud_reports,cloud_backups,cloud_images FROM plans WHERE id='free' AND active=1").first();
 const expired=user&&!active?await env.DB.prepare("SELECT p.id,p.name,s.ends_at FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=? AND s.status='expired' ORDER BY datetime(s.ends_at) DESC LIMIT 1").bind(user.user_id).first():null;
 const selected=active||free;
 return {plan:selected?.name||"\u0645\u062c\u0627\u0646\u064a\u0629",plan_id:selected?.id||"free",source:active?.source||"free",status:active?.status||(expired?"expired":"free"),ends_at:active?.ends_at||expired?.ends_at||null,expired:Boolean(expired&&!active),expired_plan_id:expired?.id||null,expired_plan_name:expired?.name||null,local_reports:true,cloud_reports:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&selected.cloud_reports),cloud_backups:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET&&selected.cloud_backups),cloud_images:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET&&selected.cloud_images),report_limit:selected?.report_limit||0,folder_limit:selected?.folder_limit||0,storage_limit_bytes:selected?.storage_limit_bytes||0};
}
async function accountV2(env,req){const user=await current(env,req);if(!user)return json({authenticated:false});const active=await activePlan(env,user.user_id);const expired=!active?await env.DB.prepare("SELECT p.name,s.ends_at FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=? AND s.status='expired' ORDER BY datetime(s.ends_at) DESC LIMIT 1").bind(user.user_id).first():null;const {results:invoices}=await env.DB.prepare("SELECT number,issued_at,amount_halalas,status FROM invoices WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();const {results:test_receipts}=await env.DB.prepare("SELECT number,order_id,plan_id,amount_halalas,currency,status,starts_at,ends_at,issued_at,refunded_at FROM sandbox_receipts WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();const admin=await isAdmin(env,user.user_id);return json({authenticated:true,user:{id:user.user_id,name:user.display_name,email:user.email},role:admin?"owner":"client",admin,subscription:active||expired?{name:(active||expired).name,status:active?.status||"expired",ends_at:(active||expired).ends_at||null,source:active?.source||"expired"}:{name:"\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0645\u062c\u0627\u0646\u064a\u0629",status:"free",ends_at:null,source:"free"},invoices,test_receipts})}
export default {async fetch(req,env){const path=new URL(req.url).pathname;try{if(path==="/api"||path.startsWith("/api/"))return await api(env,req,path);if(!["GET","HEAD"].includes(req.method))return json({error:"method_not_allowed"},405,{Allow:"GET, HEAD"});const assetURL=new URL(req.url);if(path==="/"&&["new","report","sync","cloud","template"].some(k=>assetURL.searchParams.has(k)))assetURL.pathname="/editor.html";else if(path==="/"||!path.includes(".")||["/pricing","/login","/register","/forgot","/app","/app/reports","/app/billing","/app/settings","/admin"].includes(path.replace(/\/$/, "")))assetURL.pathname="/index.html";if(path==="/saas"||path==="/saas/")assetURL.pathname="/saas.html";const asset=await env.ASSETS.fetch(new Request(assetURL,req));const h=new Headers(asset.headers);for(const [k,v] of Object.entries(security))h.set(k,v);return new Response(asset.body,{status:asset.status,statusText:asset.statusText,headers:h})}catch(e){if(e.message==="invalid_request")return json({error:"invalid_request"},400);try{await env.DB.prepare("INSERT INTO system_logs(id,level,event,path,detail,user_id) VALUES(?,?,?,?,?,NULL)").bind(crypto.randomUUID(),"error","request_failed",path,JSON.stringify({name:e?.name||"Error"})).run()}catch{}console.error(JSON.stringify({event:"request_failed"}));return json({error:"service_unavailable"},503)}}};
