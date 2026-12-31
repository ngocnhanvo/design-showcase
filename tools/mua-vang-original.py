"""Create a read-only visual preview from the customer-authorized public homepage."""
import concurrent.futures, hashlib, json, os, posixpath, re, shutil, urllib.parse, urllib.request, urllib.error
from pathlib import Path
from lxml import html, etree
from PIL import Image
import io
BASE='https://muavang.com/'
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'mua-vang-goc'; OUT.mkdir(exist_ok=True)
ASSET=OUT/'assets'; ASSET.mkdir(exist_ok=True)
NOTFOUND='assets/notfound.svg'
(OUT/NOTFOUND).write_text('''<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440"><rect width="640" height="440" fill="#eee"/><rect x="230" y="125" width="180" height="125" rx="12" fill="none" stroke="#a8aeaa" stroke-width="7"/><path d="M250 230l48-52 35 31 25-27 32 48" fill="none" stroke="#a8aeaa" stroke-width="7"/><circle cx="360" cy="155" r="11" fill="#a8aeaa"/><text x="320" y="300" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" fill="#666">Ảnh không tìm thấy</text></svg>''',encoding='utf-8')
def fetch(url,timeout=25):
 req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36'})
 with urllib.request.urlopen(req,timeout=timeout) as r:
  data=r.read(18*1024*1024+1)
  if len(data)>18*1024*1024:raise ValueError('too large')
  return data,r.headers.get_content_type()
def url_for(raw,base=BASE):return urllib.parse.urljoin(base,raw.strip())
def path_for(u):
 p=urllib.parse.urlsplit(u); ext=Path(p.path).suffix.lower(); name=urllib.parse.unquote(p.path).rsplit('/',1)[-1]; name=re.sub(r'[^\w.\-]+','_',name).lstrip('.') or 'asset'; return 'assets/'+hashlib.sha256(u.encode()).hexdigest()[:10]+'-'+name
source_bytes,_=fetch(BASE);root=html.document_fromstring(source_bytes)
# Record original AJAX-rendered category cards as observed from the live browser.
CATS=[('page_danhmuc6',[('hat-giong-ngo-nep','HẠT GIỐNG BẮP NẾP LAI','.jpg1900_275x220.jpeg'),('hat-giong-bap-my','HẠT GIỐNG BẮP NGỌT LAI','.jpg9981_275x220.jpeg'),('hat-giong-rau-cu','HẠT GIỐNG RAU LAI F1','.jpg3247_275x220.jpeg'),('hat-giong-lua','HẠT GIỐNG LÚA','.jpg2043_275x220.jpeg'),('hat-giong-hoa','HẠT GIỐNG HOA CAO CẤP','.jpg8159_275x220.jpeg'),('hat-giong-co','HẠT GIỐNG CỎ CHO GIA SÚC','.jpg7123_275x220.jpeg')]),('page_danhmuc7',[('phan-bon','PHÂN BÓN CAO CẤP','.jpg5783_275x220.jpeg'),('thuoc-tru-sau','THUỐC BẢO VỆ THỰC VẬT','.jpg5725_275x220.jpeg'),('may-cong-nghiep','NÔNG SẢN HỮU CƠ','.jpg7562_275x220.jpeg')])]
for cls,items in CATS:
 mount=root.xpath(f'//*[contains(@class,"{cls}")]')[0]; ul=html.Element('ul');mount.append(ul)
 for slug,title,img in items:
  ul.append(html.fragment_fromstring(f'<div class="item clearfix"><div class="sp_img"><a href="{slug}"><img src="upload/sanpham/{img}" alt="{title}"></a></div><div class="w-bottom des_dv"><h3 class="sp_name"><a href="{slug}">{title}</a></h3></div><div class="box_sp"><div class="des_t"><div class="name_tt"><a href="{slug}">{title}</a></div><div class="des_tt catchuoi3"></div><a class="xem_dv" href="{slug}">Xem thêm</a></div></div></div>'))
# Remove all original executable page scripts, analytics, verification metadata, forms' endpoints, and external embeds.
for x in root.xpath('//script|//base|//meta[@name="google-site-verification"]|//meta[translate(@name,"ROBOTS","robots")="robots"]|//meta[starts-with(@property,"og:")]|//meta[starts-with(@name,"twitter:")]|//link[@rel="canonical"]|//input[contains(@name,"recaptcha")]|//*[contains(@class,"grecaptcha-badge")]'):
 x.getparent().remove(x)
head=root.find('head'); title=head.find('title');title.text='Mùa Vàng – Mockup website gốc (bản duyệt)'
head.append(html.Element('meta',name='robots',content='noindex,nofollow,noarchive'))
head.append(html.Element('meta',name='referrer',content='no-referrer'))
for el in root.xpath('//*[@*]'):
 for a in list(el.attrib):
  if a.lower().startswith('on'): del el.attrib[a]
for el in root.xpath('//form'):
 el.set('action','#');el.set('method','get');el.attrib.pop('enctype',None)
for el in root.xpath('//input[@type="button" and contains(@class,"click_ajax")]'):
 el.set('type','submit')
for el in root.xpath('//iframe'):
 src=el.get('src','');video=re.search(r'youtube\.com/embed/([\w-]+)',src)
 if video:
  vid=video.group(1);link=html.Element('a',href='https://www.youtube.com/watch?v='+vid,target='_blank',rel='noopener noreferrer',id='preview-video',title=el.get('title','Video'))
  poster=html.Element('img',src='https://img.youtube.com/vi/'+vid+'/0.jpg',alt=el.get('title','Video'));link.append(poster);link.append(html.fragment_fromstring('<span class="preview-play" aria-hidden="true">▶</span>'));el.getparent().replace(el,link)
 else:el.set('src','about:blank')
for el in root.xpath('//a[@href]'):
 val=el.get('href','').strip()
 if val in ('','index.html','./','https://muavang.com/','https://muavang.com'):
  el.set('href','./')
 elif val.startswith(('#','tel:','mailto:')):pass
 elif val.startswith('javascript:'):el.set('href','#')
 else:
  el.set('href',url_for(val));el.set('target','_blank');el.set('rel','noopener noreferrer')
# Remove the obsolete test social link; preserve official social icons and ministry badge.
for el in root.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," mxh_top ")]/a[@href="https://muavang.com/test"]'):
 el.getparent().remove(el)
# Explicit local resources; all currently broken image URLs get a single local placeholder.
refs={};css_list=[];inline_css=[];img_refs=[];CSS_URL=re.compile(r'url\(\s*([\"\']?)(.*?)\1\s*\)',re.I)
def register(raw,kind,base=BASE):
 if not raw or raw.startswith(('data:','#','about:')):return None
 u=url_for(raw,base);p=urllib.parse.urlsplit(u)
 if p.scheme not in ('https','http'):return None
 refs.setdefault(u,kind);return u
for el in root.xpath('//img'):
 raw=el.get('data-lazy') or el.get('data-src') or el.get('src') or ''
 for k in ['data-lazy','data-src','data-srcset','data-sizes','srcset','sizes']:el.attrib.pop(k,None)
 el.attrib.pop('loading',None);u=register(raw,'image');img_refs.append((el,u))
for el in root.xpath('//link[@href]'):
 href=el.get('href');rel=el.get('rel','').lower();kind='css' if 'stylesheet' in rel else 'image'
 u=register(href,kind)
 if kind=='css' and u:css_list.append((el,u))
 elif u:img_refs.append((el,u))
for el in root.xpath('//style|//*[@style]'):
 is_style=el.tag=='style';value=el.text or '' if is_style else el.get('style','');inline_css.append((el,is_style,value))
 for m in CSS_URL.finditer(value):register(m.group(2),'image')
JS=['js/jquery.min.js','js/slick.min.js','js/jssor.js','js/jssor.slider.js','js/js_jssor_slider_caption_full.js']
for j in JS:register(j,'js')
results={};bad=[];css_source={}
def download(u,kind):
 try:
  try: data,mime=fetch(u,15)
  except Exception:
   if kind not in ('css','js','font'):raise
   data,mime=fetch(u,25)
  if kind=='image':
   if not mime.startswith('image/') and not u.lower().endswith('.svg'):raise ValueError('not image '+mime)
   if not u.lower().endswith('.svg'):
    with Image.open(io.BytesIO(data)) as im: im.verify()
    # Retain the original visible framing; avoid huge camera-file payloads in the preview.
    if len(data)>1500000 and u.lower().endswith(('.jpg','.jpeg')):
     with Image.open(io.BytesIO(data)) as im:
      from PIL import ImageOps
      im=ImageOps.exif_transpose(im).convert('RGB');im.thumbnail((2200,2200),Image.Resampling.LANCZOS);buf=io.BytesIO();im.save(buf,format='JPEG',quality=94,subsampling=0,optimize=True);data=buf.getvalue()
  elif kind=='font':
   if data[:4] not in (b'wOFF',b'wOF2',b'\x00\x01\x00\x00',b'OTTO',b'ttcf') and not u.endswith('.eot'):raise ValueError('not font')
  elif kind=='css' and 'css' not in mime:raise ValueError('not CSS')
  elif kind=='js' and not ('javascript' in mime or 'text/plain' in mime):raise ValueError('not JS')
  path=path_for(u); (OUT/path).write_bytes(data);return u,path,None,data if kind=='css' else None
 except Exception as ex:return u,None,str(ex),None
def run_batch(batch):
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
  for u,path,err,data in executor.map(lambda item:download(*item),batch):
   if err:bad.append({'url':u,'type':refs[u],'reason':err});results[u]=None
   else:results[u]=path
   if data is not None:css_source[u]=data.decode('utf-8-sig',errors='replace')
run_batch(list(refs.items()))
for u,css in css_source.items():
 for m in CSS_URL.finditer(css):
  val=m.group(2);kind='font' if re.search(r'\.(ttf|otf|woff2?|eot)(?:[?#]|$)',val,re.I) else 'image';register(val,kind,u)
run_batch([(u,k) for u,k in refs.items() if u not in results])
def local(u,for_css=False,kind='image'):
 val=results.get(u) or (NOTFOUND if kind=='image' else None)
 return posixpath.relpath(val,'assets') if val and for_css else val
def rewrite_css(s,base=BASE,for_css=False):
 def f(m):
  val=m.group(2)
  if val.startswith(('data:','#')):return m.group(0)
  u=url_for(val,base);kind=refs.get(u,'image');p=local(u,for_css,kind)
  return 'url("'+p+'")' if p else 'url("data:,")'
 return CSS_URL.sub(f,s)
for u,css in css_source.items():
 (OUT/results[u]).write_text(rewrite_css(css,u,True),encoding='utf-8')
for el,u in css_list:
 if results.get(u):el.set('href',results[u])
 else:raise RuntimeError('Missing essential stylesheet '+u)
for el,u in img_refs:
 attr='src' if el.tag=='img' else 'href';el.set(attr,local(u) or NOTFOUND)
 if not results.get(u):el.set('data-notfound','true')
for el,is_style,value in inline_css:
 value=rewrite_css(value)
 if is_style:el.text=value
 else:el.set('style',value)
for j in JS:
 u=url_for(j)
 if not results.get(u):raise RuntimeError('Missing slider library '+j)
 script=html.Element('script',src=results[u]);script.text=' ';root.find('body').append(script)
# New local-only interaction code, no form submission or remote data requests.
preview_js=r'''
(function($){'use strict';$(function(){
 $('body').append('<div id="toptop" title="Lên đầu trang"><i class="fas fa-arrow-circle-right"></i></div>');
 var $menu=$('.menu_mobi_add');$menu.append('<span class="close_menu">X</span><ul>'+$('.wap_menu .menu>ul').html()+'</ul>');
 $menu.find('li').each(function(){if($(this).children('ul').children('li').length)$(this).children('a').append('<i class="fas fa-chevron-right" aria-label="Mở menu con"></i>');});
 $menu.on('click','li>a>i',function(e){e.preventDefault();e.stopPropagation();$(this).parent().toggleClass('active2').siblings('ul').slideToggle(250);});
 $('.icon_menu_mobi,.close_menu,.menu_baophu').on('click',function(e){e.preventDefault();$menu.toggleClass('menu_mobi_active');$('.menu_baophu').toggle($menu.hasClass('menu_mobi_active'));});
 $('.menu ul li').hover(function(){$(this).children('ul').css({visibility:'visible',display:'none'}).stop(true,true).show(300);$(this).children('a').addClass('active2');},function(){$(this).children('ul').css({visibility:'hidden'});$(this).children('a').removeClass('active2');});
 function scrollstate(){var y=$(window).scrollTop(),h=$('.header').height()+$('.wap_thongtin').height();$('.wap_menu').toggleClass('menu-fix',y>=h);$('#toptop').toggle(y>100);}$(window).on('scroll',scrollstate);scrollstate();
 $('#toptop').on('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
 const responsive=[{breakpoint:961,settings:{slidesToShow:3,slidesToScroll:1,variableWidth:false,vertical:false,arrows:false}},{breakpoint:461,settings:{slidesToShow:2,slidesToScroll:1,variableWidth:false,vertical:false,arrows:false}}];
 const shared={infinite:true,accessibility:true,slidesToScroll:1,autoplay:true,autoplaySpeed:3000,speed:1000,arrows:false,dots:false,draggable:true};
 $('.chay_tin').slick({...shared,vertical:true,slidesToShow:4,responsive});$('.chay-dv').slick({...shared,vertical:false,slidesToShow:4,responsive});$('.video_p').slick({...shared,vertical:true,slidesToShow:3});
 $('.video_p').on('click','img',function(){var id=$(this).data('url');if(!id)return;var $poster=$(this).parent().find('.img_video');$('#preview-video').attr('href','https://www.youtube.com/watch?v='+id).find('img').attr({src:$poster.attr('src'),alt:$poster.attr('alt')});});
 $('.js-facebook-messenger-box').on('click',function(){$('.js-facebook-messenger-box,.js-facebook-messenger-container').toggleClass('open');});
 $('.keyword').on('focus',function(){if(this.value==='Nhập từ khóa tìm kiếm...')this.value='';}).on('blur',function(){if(!this.value)this.value='Nhập từ khóa tìm kiếm...';}).on('keydown',function(e){if(e.key==='Enter'){e.preventDefault();alert('Bản mockup giao diện – chưa kết nối chức năng tìm kiếm.');}});
 $('.search i,.frm').on('click',function(e){if($(this).is('i')){e.preventDefault();alert('Bản mockup giao diện – chưa kết nối chức năng tìm kiếm.');}});
 $('.frm').on('submit',function(e){e.preventDefault();alert('Bản mockup giao diện – thông tin chưa được gửi.');});
 $('img').on('error',function(){if(!this.src.endsWith('/notfound.svg')){this.src='assets/notfound.svg';this.dataset.notfound='true';}});
});})(jQuery);
'''
(ASSET/'preview.js').write_text(preview_js,encoding='utf-8');script=html.Element('script',src='assets/preview.js');script.text=' ';root.find('body').append(script)
style=html.Element('style');style.text='''#preview-video{display:block;position:relative;width:100%;max-width:420px;height:374px;background:#111;overflow:hidden}#preview-video img{height:100%;width:100%;object-fit:cover}#preview-video .preview-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#e21a1a;color:white;padding:10px 23px;border-radius:12px;font-size:22px;line-height:1.4}.mxh_top img[data-notfound]{object-fit:contain;width:40px;height:40px}''';head.append(style)
(OUT/'index.html').write_bytes(etree.tostring(root,encoding='utf-8',method='html',doctype='<!doctype html>'))
report={'source':BASE,'source_sha256':hashlib.sha256(source_bytes).hexdigest(),'images':len(img_refs),'resources':len(refs),'available':sum(p is not None for p in results.values()),'failed':bad,'categories':sum(len(c[1]) for c in CATS),'banner_count':len(root.xpath('//div[@u="slides"]/div')),'scope':'Homepage visual-only; links open original, form/search disabled; no tracking or reCAPTCHA; video thumbnail links to original YouTube video.'}
(OUT/'asset-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps({k:v for k,v in report.items() if k!='failed'},ensure_ascii=False), 'missing',len(bad))
