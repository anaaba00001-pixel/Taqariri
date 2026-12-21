const ORIGIN="https://taqariri-staging.anaaba00001.workers.dev", COOKIE="__Host-taqariri", ITERATIONS=600000, DAY=86400;
const security={"X-Robots-Tag":"noindex, nofollow","Strict-Transport-Security":"max-age=31536000","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()","Content-Security-Policy":"default-src 'self'; script-src 'self'; script-src-attr 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'self'; upgrade-insecure-requests"};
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
async function sendLink(env,email,purpose){const t=random(),expires=now()+1800;await env.DB.prepare("DELETE FROM auth_tokens WHERE expires_at < ?").bind(now()).run();await env.DB.prepare("INSERT INTO auth_tokens(token_hash,purpose,email,expires_at) VALUES(?,?,?,?)").bind(await sha(t),purpose,email,expires).run();const url=ORIGIN+"/saas.html?view="+(purpose==="signup"?"complete":"reset")+"#token="+t;const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.RESEND_FROM,to:[email],subject:purpose==="signup"?"تفعيل حساب تقاريري":"استعادة كلمة المرور | تقاريري",text:"افتح الرابط خلال 30 دقيقة: "+url+"\nإذا لم تطلب الرابط فتجاهل هذه الرسالة."})});if(!response.ok){await env.DB.prepare("DELETE FROM auth_tokens WHERE token_hash=?").bind(await sha(t)).run();console.error(JSON.stringify({event:"transactional_email_failed"}))}}
async function takeToken(env,token,purpose){if(!tokenOK(token))return null;return env.DB.prepare("UPDATE auth_tokens SET consumed_at=? WHERE token_hash=? AND purpose=? AND consumed_at IS NULL AND expires_at>? RETURNING email").bind(now(),await sha(token),purpose,now()).first()}
async function newSession(env,user){const t=random(),stamp=now();await env.DB.prepare("DELETE FROM auth_sessions WHERE expires_at < ?").bind(stamp).run();await env.DB.prepare("INSERT INTO auth_sessions(token_hash,user_id,expires_at,created_at) VALUES(?,?,?,?)").bind(await sha(t),user,stamp+7*DAY,stamp).run();return cookie(t,7*DAY)}
async function current(env,req){const t=sessionToken(req);if(!tokenOK(t))return null;return env.DB.prepare("SELECT c.user_id,c.email,c.display_name FROM auth_sessions s JOIN auth_credentials c ON c.user_id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(await sha(t),now()).first()}
async function account(env,req){const user=await current(env,req);if(!user)return json({authenticated:false});const active=await activePlan(env,user.user_id);const {results:invoices}=await env.DB.prepare("SELECT number,issued_at,amount_halalas,status FROM invoices WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();const {results:test_receipts}=await env.DB.prepare("SELECT number,order_id,plan_id,amount_halalas,currency,status,starts_at,ends_at,issued_at,refunded_at FROM sandbox_receipts WHERE user_id=? ORDER BY issued_at DESC LIMIT 100").bind(user.user_id).all();return json({authenticated:true,user:{id:user.user_id,name:user.display_name,email:user.email},admin:await isAdmin(env,user.user_id),subscription:active||{name:"الباقة المجانية",status:"free",ends_at:null},invoices,test_receipts})}
async function auth(env,req,action){if(!["signup","forgot","complete","login","reset","logout"].includes(action))return json({error:"not_found"},404);if(req.method!=="POST")return json({error:"method_not_allowed"},405,{Allow:"POST"});if(req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);if(!authReady(env))return json({error:"auth_not_configured"},503);const v=await body(req),email=emailOf(v.email);if(action==="logout"){const t=sessionToken(req);if(tokenOK(t))await env.DB.prepare("DELETE FROM auth_sessions WHERE token_hash=?").bind(await sha(t)).run();return json({ok:true},200,{"Set-Cookie":cookie("",0)})}
 if(["signup","forgot","login"].includes(action)&&!okEmail(email))return json({error:"invalid_request"},400);
 if(!await limit(env,req,email||"token",action))return json({error:"too_many_requests"},429);
 if(action==="signup"||action==="forgot"){const exists=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(email).first();if(action==="signup"?!exists:!!exists){try{await sendLink(env,email,action==="signup"?"signup":"reset")}catch{console.error(JSON.stringify({event:"email_request_failed"}))}}return json({ok:true})}
 if(action==="login"){if(!validPassword(v.password))return json({error:"invalid_credentials"},401);const u=await env.DB.prepare("SELECT user_id,password_hash,password_salt,password_iterations FROM auth_credentials WHERE email=?").bind(email).first();const hash=await hashPass(v.password,u?.password_salt||"0".repeat(32),u?.password_iterations||ITERATIONS);if(!u||!await equal(hash,u.password_hash))return json({error:"invalid_credentials"},401);return json({ok:true},200,{"Set-Cookie":await newSession(env,u.user_id)})}
 if(!validPassword(v.password)||!tokenOK(v.token))return json({error:"invalid_request"},400);
 if(action==="complete"&&(typeof v.name!=="string"||v.name.trim().length<1||v.name.trim().length>100||v.accepted!==true))return json({error:"invalid_request"},400);
 const rec=await takeToken(env,v.token,action==="complete"?"signup":"reset");if(!rec)return json({error:"invalid_token"},400);const salt=random(16),hash=await hashPass(v.password,salt);
 if(action==="complete"){const already=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(rec.email).first();if(already)return json({error:"invalid_token"},400);const id=crypto.randomUUID();await env.DB.batch([env.DB.prepare("INSERT INTO users(id,auth_provider,auth_subject,email) VALUES(?,'email',?,?)").bind(id,rec.email,rec.email),env.DB.prepare("INSERT INTO auth_credentials(user_id,email,display_name,password_hash,password_salt,password_iterations) VALUES(?,?,?,?,?,?)").bind(id,rec.email,v.name.trim(),hash,salt,ITERATIONS)]);return json({ok:true},200,{"Set-Cookie":await newSession(env,id)})}
 const old=await env.DB.prepare("SELECT user_id FROM auth_credentials WHERE email=?").bind(rec.email).first();if(!old)return json({error:"invalid_token"},400);await env.DB.batch([env.DB.prepare("UPDATE auth_credentials SET password_hash=?,password_salt=?,password_iterations=? WHERE user_id=?").bind(hash,salt,ITERATIONS,old.user_id),env.DB.prepare("DELETE FROM auth_sessions WHERE user_id=?").bind(old.user_id)]);return json({ok:true})
}
async function isAdmin(env,uid){return !!(await env.DB.prepare("SELECT user_id FROM platform_admins WHERE user_id=?").bind(uid).first())}
async function activePlan(env,uid){
 const p=await env.DB.prepare("SELECT p.id,p.name,s.status,s.ends_at FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=? AND s.status='active' AND p.active=1 AND p.price_halalas>0 AND (s.starts_at IS NULL OR datetime(s.starts_at)<=CURRENT_TIMESTAMP) AND datetime(s.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(s.ends_at) DESC LIMIT 1").bind(uid).first();
 if(p)return {...p,source:"paid"};
 if(sandboxReady(env)&&env.TEST_ENTITLEMENTS_ENABLED==="1"){const t=await env.DB.prepare("SELECT p.id,p.name,r.ends_at FROM sandbox_receipts r JOIN plans p ON p.id=r.plan_id WHERE r.user_id=? AND r.status='paid' AND p.active=1 AND datetime(r.starts_at)<=CURRENT_TIMESTAMP AND datetime(r.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(r.ends_at) DESC LIMIT 1").bind(uid).first();if(t)return {...t,status:"active",source:"sandbox"}}

 if(env.ADMIN_TRIALS_ENABLED==="1"){const t=await env.DB.prepare("SELECT p.id,p.name,t.ends_at FROM admin_trials t JOIN plans p ON p.id=t.plan_id WHERE t.user_id=? AND p.active=1 AND datetime(t.ends_at)>CURRENT_TIMESTAMP").bind(uid).first();if(t)return {...t,status:"active",source:"trial"}}
 return null;
}
async function entitlement(env,user){
 const active=user&&await activePlan(env,user.user_id);
 return {plan:active?.name||"مجانية",plan_id:active?.id||"free",source:active?.source||"free",ends_at:active?.ends_at||null,cloud_reports:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"),local_reports:true,cloud_backups:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET),cloud_images:Boolean(active&&env.CLOUD_REPORTS_ENABLED==="1"&&env.REPORT_BUCKET),report_limit:active?1000:0,folder_limit:active?100:0};
}
const safeId=s=>typeof s==="string"&&/^[a-zA-Z0-9_-]{1,80}$/.test(s);
const bounded=(s,max)=>typeof s==="string"&&s.trim().length<=max;
// Private immutable backups; no public object URL or client-provided R2 key.
async function backups(env,req,path,uid){
 if(!env.REPORT_BUCKET)return json({error:"storage_not_configured"},503);
 const method=req.method;
 if(path==="/api/backups"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,title,byte_size,created_at FROM report_backups WHERE user_id=? AND status='ready' ORDER BY created_at DESC LIMIT 100").bind(uid).all();return json({backups:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req,8*1024*1024);
  if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||!Array.isArray(v.content.images)||v.content.images.length!==6||!Array.isArray(v.content.marks)||v.content.marks.length!==4)return json({error:"invalid_request"},400);
  const payload=JSON.stringify(v.content),bytes=enc.encode(payload).byteLength,id=crypto.randomUUID(),key=uid+"/"+id+".json";
  const reserved=await env.DB.prepare("INSERT INTO report_backups(id,user_id,title,object_key,byte_size,status) SELECT ?,?,?,?,?,'pending' WHERE (SELECT COUNT(*) FROM report_backups WHERE user_id=?)<100 RETURNING id").bind(id,uid,v.title.trim(),key,bytes,uid).first();
  if(!reserved)return json({error:"backup_limit"},409);
  try{await env.REPORT_BUCKET.put(key,payload,{httpMetadata:{contentType:"application/json"}});await env.DB.prepare("UPDATE report_backups SET status='ready' WHERE id=? AND user_id=?").bind(id,uid).run()}
  catch{console.error("backup_reconciliation_required");return json({error:"storage_unavailable"},503)}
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
 if(path==="/api/admin/overview"&&req.method==="GET"){
  const counts=await env.DB.prepare("SELECT (SELECT COUNT(*) FROM users) AS users,(SELECT COUNT(DISTINCT user_id) FROM subscriptions WHERE status='active' AND datetime(ends_at)>CURRENT_TIMESTAMP) AS paid_subscribers,(SELECT COUNT(*) FROM reports) AS reports,(SELECT COUNT(*) FROM invoices WHERE status='paid') AS paid_invoices,(SELECT COALESCE(SUM(amount_halalas),0) FROM invoices WHERE status='paid') AS paid_halalas,(SELECT COUNT(*) FROM admin_trials WHERE datetime(ends_at)>CURRENT_TIMESTAMP) AS trials").first();
  return json({counts,trial_management:env.ADMIN_TRIALS_ENABLED==="1"});
 }
 if(path==="/api/admin/users"&&req.method==="GET"){
  const q=new URL(req.url).searchParams,offset=Number(q.get("offset")||0);if(!Number.isInteger(offset)||offset<0||offset>100000)return json({error:"invalid_request"},400);
  const {results}=await env.DB.prepare("SELECT u.id,u.email,c.display_name,u.created_at,(SELECT p.name FROM subscriptions s JOIN plans p ON p.id=s.plan_id WHERE s.user_id=u.id AND s.status='active' AND datetime(s.ends_at)>CURRENT_TIMESTAMP ORDER BY datetime(s.ends_at) DESC LIMIT 1) AS paid_plan,(SELECT MAX(s.ends_at) FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND datetime(s.ends_at)>CURRENT_TIMESTAMP) AS paid_until,t.plan_id AS trial_plan,t.ends_at AS trial_until FROM users u LEFT JOIN auth_credentials c ON c.user_id=u.id LEFT JOIN admin_trials t ON t.user_id=u.id ORDER BY u.created_at DESC,u.id LIMIT 50 OFFSET ?").bind(offset).all();
  return json({users:results,offset});
 }
 if(path==="/api/admin/billing"&&req.method==="GET"){
  const {results:invoices}=await env.DB.prepare("SELECT i.number,i.amount_halalas,i.status,i.issued_at,u.email FROM invoices i JOIN users u ON u.id=i.user_id ORDER BY i.issued_at DESC LIMIT 100").all();
  const {results:tests}=await env.DB.prepare("SELECT r.number,r.order_id,r.plan_id,r.amount_halalas,r.status,r.issued_at,r.ends_at,u.email FROM sandbox_receipts r JOIN users u ON u.id=r.user_id ORDER BY r.issued_at DESC LIMIT 100").all();
  return json({invoices,tests,test_refund_enabled:sandboxReady(env)&&env.TEST_ENTITLEMENTS_ENABLED==="1"});
 }
 if(path==="/api/admin/test-refund"&&req.method==="POST"){
  if(req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);
  if(!sandboxReady(env)||env.TEST_ENTITLEMENTS_ENABLED!=="1")return json({error:"checkout_not_enabled"},503);
  const v=await body(req);if(!safeId(v.order)||v.confirm!==true)return json({error:"invalid_request"},400);
  const order=await env.DB.prepare("SELECT o.*,r.provider_payment,r.status AS receipt_status FROM test_payment_orders o JOIN sandbox_receipts r ON r.order_id=o.id WHERE o.id=?").bind(v.order).first();
  if(!order)return json({error:"not_found"},404);
  if(order.receipt_status==="refunded")return json({status:"refunded",test:true});
  if(order.receipt_status!=="paid")return json({error:"refund_review_required"},409);
  const inv=await providerInvoice(env,order);if(!inv)return json({error:"payment_mismatch"},409);
  const p=matchingPayment(inv,order,order.provider_payment);if(!p)return json({error:"payment_mismatch"},409);
  if(p.refunded===order.amount_halalas){await recordRefund(env,order);return json({status:"refunded",test:true})}
  if(p.refunded!==0||!["paid","captured"].includes(p.status))return json({error:"refund_review_required"},409);
  // One durable attempt before external side effect. Ambiguous failures must be reconciled via GET, never double submitted.
  const reserved=await env.DB.prepare("UPDATE sandbox_receipts SET status='refund_pending' WHERE order_id=? AND status='paid' RETURNING order_id").bind(order.id).first();
  if(!reserved)return json({error:"refund_review_required"},409);
  await env.DB.prepare("INSERT INTO sandbox_refund_attempts(order_id,actor_id) VALUES(?,?)").bind(order.id,user.user_id).run();
  const r=await fetch("https://api.moyasar.com/v1/payments/"+encodeURIComponent(order.provider_payment)+"/refund",{method:"POST",headers:providerHeaders(env),redirect:"error",body:JSON.stringify({amount:order.amount_halalas})});
  if(!r.ok)return json({error:"refund_review_required"},409);
  const result=await r.json();
  if(result.id!==order.provider_payment||result.invoice_id!==order.provider_invoice||result.amount!==order.amount_halalas||result.currency!=="SAR"||result.refunded!==order.amount_halalas||result.status!=="refunded")return json({error:"refund_review_required"},409);
  await recordRefund(env,order);return json({status:"refunded",test:true});
 }
 if(path==="/api/admin/test-reconcile"&&req.method==="POST"){
  if(req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);
  if(!sandboxReady(env)||env.TEST_ENTITLEMENTS_ENABLED!=="1")return json({error:"checkout_not_enabled"},503);
  const v=await body(req);if(!safeId(v.order))return json({error:"invalid_request"},400);
  const order=await env.DB.prepare("SELECT * FROM test_payment_orders WHERE id=?").bind(v.order).first();if(!order)return json({error:"not_found"},404);
  return reconcileTest(env,order);
 }
 if(path==="/api/admin/audit"&&req.method==="GET"){const {results}=await env.DB.prepare("SELECT action,actor_id,target_id,detail,created_at FROM admin_audit ORDER BY created_at DESC,id DESC LIMIT 50").all();return json({events:results})}
 if(path==="/api/admin/trial"&&req.method==="POST"){
  if(req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);
  if(env.ADMIN_TRIALS_ENABLED!=="1")return json({error:"trial_management_disabled"},403);
  const v=await body(req);if(!safeId(v.user_id)||!["grant","revoke"].includes(v.action)||v.user_id===user.user_id)return json({error:"invalid_request"},400);
  if(!await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(v.user_id).first())return json({error:"not_found"},404);
  if(v.action==="grant"&&(!["monthly","yearly"].includes(v.plan_id)||!Number.isInteger(v.days)||v.days<1||v.days>90))return json({error:"invalid_request"},400);
  const expiry=v.action==="grant"?new Date(Date.now()+v.days*DAY*1000).toISOString():null;
  const change=v.action==="grant"?env.DB.prepare("INSERT INTO admin_trials(user_id,plan_id,ends_at,assigned_by) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET plan_id=excluded.plan_id,ends_at=excluded.ends_at,assigned_by=excluded.assigned_by,updated_at=CURRENT_TIMESTAMP").bind(v.user_id,v.plan_id,expiry,user.user_id):env.DB.prepare("DELETE FROM admin_trials WHERE user_id=?").bind(v.user_id);
  await env.DB.batch([change,env.DB.prepare("INSERT INTO admin_audit(id,actor_id,target_id,action,detail) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),user.user_id,v.user_id,v.action==="grant"?"trial_granted":"trial_revoked",JSON.stringify({plan:v.plan_id||null,ends_at:expiry}))]);
  return json({ok:true,ends_at:expiry});
 }
 return json({error:"not_found"},404);
}
// Stored report snapshots use D1 for text and private R2 for image-heavy payloads.
// Inline object references are generated server side; never dereference client supplied keys.
async function reportStorage(env,uid,id,content){
 const payload=JSON.stringify(content),size=enc.encode(payload).byteLength;
 const media=JSON.stringify(content).includes("data:image/");
 if(!media&&size<=65536)return {data:payload,key:null};
 if(!env.REPORT_BUCKET)return null;
 const key=uid+"/sync/"+id+"/"+crypto.randomUUID()+".json";
 await env.REPORT_BUCKET.put(key,payload,{httpMetadata:{contentType:"application/json"}});
 return {data:"{}",key};
}
async function dropAsset(env,key){if(key&&env.REPORT_BUCKET)try{await env.REPORT_BUCKET.delete(key)}catch{console.error("sync_cleanup_required")}}
async function productApi(env,req,path){
 const method=req.method;
 if(method!=="GET"&&req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);
 const user=authReady(env)?await current(env,req):null;
 if(path==="/api/entitlements"){if(method!=="GET")return json({error:"method_not_allowed"},405);return json(await entitlement(env,user))}
 if(!user)return json({error:"authentication_required"},401);
 const uid=user.user_id;
 if(path==="/api/profile"){
  if(method==="GET"){const r=await env.DB.prepare("SELECT settings_json FROM profiles WHERE user_id=? AND id=?").bind(uid,"profile-"+uid).first();return json({profile:r?JSON.parse(r.settings_json):{school:"",teacher:"",stage:""}})}
  if(method!=="PUT")return json({error:"method_not_allowed"},405);
  const v=await body(req);if(!["school","teacher","stage"].every(k=>bounded(v[k],120)))return json({error:"invalid_request"},400);
  const p={school:v.school.trim(),teacher:v.teacher.trim(),stage:v.stage.trim()};
  await env.DB.prepare("INSERT INTO profiles(id,user_id,name,settings_json) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET settings_json=excluded.settings_json,updated_at=CURRENT_TIMESTAMP WHERE profiles.user_id=excluded.user_id").bind("profile-"+uid,uid,"default",JSON.stringify(p)).run();return json({profile:p})
 }
 if(path==="/api/templates"&&method==="GET"){const {results}=await env.DB.prepare("SELECT id,name,content_json FROM report_templates WHERE user_id IS NULL OR user_id=? ORDER BY name LIMIT 100").bind(uid).all();return json({templates:results.map(x=>({id:x.id,name:x.name,content:JSON.parse(x.content_json)}))})}
 const access=await entitlement(env,user);if(!access.cloud_reports)return json({error:"cloud_reports_not_enabled"},403);
 if(path==="/api/backups"||path.startsWith("/api/backups/"))return backups(env,req,path,uid);
 if(path==="/api/folders"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,name FROM report_folders WHERE user_id=? ORDER BY name LIMIT 100").bind(uid).all();return json({folders:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req);if(!bounded(v.name,80)||!v.name.trim())return json({error:"invalid_request"},400);
  const id=crypto.randomUUID();const n=await env.DB.prepare("INSERT OR IGNORE INTO report_folders(id,user_id,name) SELECT ?,?,? WHERE (SELECT COUNT(*) FROM report_folders WHERE user_id=?)<100 RETURNING id").bind(id,uid,v.name.trim(),uid).first();return n?json({id,name:v.name.trim()},201):json({error:"duplicate_or_limit"},409);
 }
 if(path==="/api/reports"){
  if(method==="GET"){const {results}=await env.DB.prepare("SELECT id,title,revision,updated_at FROM reports WHERE user_id=? ORDER BY updated_at DESC LIMIT 1000").bind(uid).all();return json({reports:results})}
  if(method!=="POST")return json({error:"method_not_allowed"},405);
  const v=await body(req,8*1024*1024);if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content))return json({error:"invalid_request"},400);
  const id=crypto.randomUUID(),store=await reportStorage(env,uid,id,v.content);if(!store)return json({error:"image_storage_not_configured"},503);
  const packed=JSON.stringify({format:"taqariri-sync-v1",content:JSON.parse(store.data),object_key:store.key});
  try{const r=await env.DB.prepare("INSERT INTO reports(id,user_id,title,content_json,schema_version) SELECT ?,?,?,?,2 WHERE (SELECT COUNT(*) FROM reports WHERE user_id=?)<1000 RETURNING id,revision").bind(id,uid,v.title.trim(),packed,uid).first();if(!r)await dropAsset(env,store.key);return r?json(r,201):json({error:"report_limit"},409)}catch(e){console.error("sync_reconciliation_required");throw e}
 }
 const match=path.match(/^\/api\/reports\/([^/]+)$/);if(!match||!safeId(match[1]))return json({error:"not_found"},404);const id=match[1];
 if(method==="GET"){const r=await env.DB.prepare("SELECT id,title,content_json,schema_version,revision,updated_at FROM reports WHERE id=? AND user_id=?").bind(id,uid).first();if(!r)return json({error:"not_found"},404);
  const packed=JSON.parse(r.content_json);let content=packed;
  if(r.schema_version===2){content=packed.content;if(packed.object_key){if(!env.REPORT_BUCKET||!packed.object_key.startsWith(uid+"/sync/"+id+"/"))return json({error:"storage_unavailable"},503);const o=await env.REPORT_BUCKET.get(packed.object_key);if(!o)return json({error:"storage_unavailable"},503);content=JSON.parse(await new Response(o.body).text())}}
  return json({id:r.id,title:r.title,revision:r.revision,updated_at:r.updated_at,content});
 }
 if(method==="PUT"){
  const v=await body(req,8*1024*1024);if(!bounded(v.title,200)||!v.content||typeof v.content!=="object"||Array.isArray(v.content)||!Number.isInteger(v.revision)||v.revision<1)return json({error:"invalid_request"},400);
  const previous=await env.DB.prepare("SELECT content_json,schema_version FROM reports WHERE id=? AND user_id=? AND revision=?").bind(id,uid,v.revision).first();if(!previous)return json({error:"not_found_or_conflict"},409);
  const store=await reportStorage(env,uid,id,v.content);if(!store)return json({error:"image_storage_not_configured"},503);
  const packed=JSON.stringify({format:"taqariri-sync-v1",content:JSON.parse(store.data),object_key:store.key});
  let r;try{r=await env.DB.prepare("UPDATE reports SET title=?,content_json=?,schema_version=2,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND revision=? RETURNING id,revision").bind(v.title.trim(),packed,id,uid,v.revision).first()}catch(e){console.error("sync_reconciliation_required");throw e}
  if(!r){await dropAsset(env,store.key);return json({error:"not_found_or_conflict"},409)}
  const old=previous.schema_version===2?JSON.parse(previous.content_json).object_key:null;if(old&&old.startsWith(uid+"/sync/"+id+"/"))await dropAsset(env,old);return json(r);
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
async function testInvoice(env,req,path){
 if(!sandboxReady(env))return json({error:"checkout_not_enabled"},503);
 if(req.method!=="POST")return json({error:"method_not_allowed"},405);
 if(req.headers.get("Origin")!==ORIGIN)return json({error:"invalid_request"},403);
 const user=await current(env,req);if(!user)return json({error:"authentication_required"},401);
 if(!await limit(env,req,user.user_id,"test_payment"))return json({error:"too_many_requests"},429);
 const v=await body(req),headers={Authorization:"Basic "+btoa(env.MOYASAR_TEST_SECRET+":"),"Content-Type":"application/json"};
 if(path==="/api/checkout"){
  if(!["monthly","yearly"].includes(v.plan))return json({error:"invalid_request"},400);
  const plan=await env.DB.prepare("SELECT id,price_halalas FROM plans WHERE id=? AND active=1 AND currency='SAR' AND price_halalas>=100").bind(v.plan).first();if(!plan)return json({error:"invalid_request"},400);
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO test_payment_orders(id,user_id,plan_id,amount_halalas) VALUES(?,?,?,?)").bind(id,user.user_id,plan.id,plan.price_halalas).run();
  const success=ORIGIN+"/saas.html?view=checkout&plan="+plan.id+"&order="+id;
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
async function api(env,req,path){if(path.startsWith("/api/admin/"))return adminApi(env,req,path);if(["/api/entitlements","/api/profile","/api/templates","/api/folders","/api/reports"].includes(path)||path.startsWith("/api/reports/")||path==="/api/backups"||path.startsWith("/api/backups/"))return productApi(env,req,path);if(path.startsWith("/api/auth/"))return auth(env,req,path.slice(10));if(path==="/api/checkout"||path==="/api/checkout/verify")return testInvoice(env,req,path);if(!["/api/status","/api/health","/api/plans","/api/account"].includes(path))return json({error:"not_found"},404);if(req.method!=="GET")return json({error:"method_not_allowed"},405,{Allow:"GET"});if(path==="/api/status")return json({auth_enabled:authReady(env),checkout_enabled:false,test_checkout_enabled:sandboxReady(env)});if(path==="/api/health"){const row=await env.DB.prepare("SELECT 1 AS ok").first();return json({status:row?.ok===1?"ok":"unavailable"},row?.ok===1?200:503)}if(path==="/api/account"){if(!authReady(env))return json({authenticated:false});return account(env,req)}const {results}=await env.DB.prepare("SELECT id,name,price_halalas,currency,billing_period FROM plans WHERE active=1 ORDER BY price_halalas").all();return json({plans:results,checkout_enabled:false})}
export default {async fetch(req,env){const path=new URL(req.url).pathname;try{if(path==="/api"||path.startsWith("/api/"))return await api(env,req,path);if(!["GET","HEAD"].includes(req.method))return json({error:"method_not_allowed"},405,{Allow:"GET, HEAD"});const assetURL=new URL(req.url);if(path==="/")assetURL.pathname="/index.html";if(path==="/saas"||path==="/saas/")assetURL.pathname="/saas.html";const asset=await env.ASSETS.fetch(new Request(assetURL,req));const h=new Headers(asset.headers);for(const [k,v] of Object.entries(security))h.set(k,v);return new Response(asset.body,{status:asset.status,statusText:asset.statusText,headers:h})}catch(e){if(e.message==="invalid_request")return json({error:"invalid_request"},400);console.error(JSON.stringify({event:"request_failed"}));return json({error:"service_unavailable"},503)}}};
