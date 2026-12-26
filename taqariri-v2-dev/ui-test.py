from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,json
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).parent/'public'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
 def do_GET(self):
  if self.path.startswith('/api/'):
   data={'auth_enabled':False,'checkout_enabled':False} if self.path=='/api/status' else {'authenticated':False} if self.path=='/api/account' else {'plan':'مجانية','cloud_reports':False}
   self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(json.dumps(data).encode());return
  super().do_GET()
 def end_headers(self):
  self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; script-src-attr 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; form-action 'none'")
  super().end_headers()
server=ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=browser.new_page(); errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
 page.goto(url+'/saas.html?view=dashboard');page.locator('#profileSchool').fill('مدرسة اختبار');page.locator('#profileTeacher').fill('معلم اختبار');page.locator('#profileStage').fill('متوسط');page.locator('#profileForm button').click()
 # URL routes served by static handler: /?new=1 works.
 page.goto(url+'/?new=1&template=visit');page.wait_for_timeout(900)
 # dismiss the privacy dialog if visible, then verify generated data
 if page.get_by_role('button',name='حسنًا').count():page.get_by_role('button',name='حسنًا').click()
 page.wait_for_timeout(300)
 state=page.evaluate("JSON.parse(localStorage.getItem('taqariri-reports-index-v1')||'[]')")
 assert any(r['title']=='تقرير زيارة صفية' for r in state),state
 page.goto(url+'/saas.html?view=dashboard');page.get_by_text('تقرير زيارة صفية',exact=True).first.wait_for()
 links=page.locator('#reportArchive a').all();assert links
 assert any('report=' in l.get_attribute('href') for l in links)
 page.locator('#reportSearch').fill('زيارة');assert page.locator('#reportArchive .archive-row').count()==1
 assert not errors,errors
 print('PASS: profile, template creation, real archive entry, search, no runtime errors')
 browser.close()
server.shutdown()
