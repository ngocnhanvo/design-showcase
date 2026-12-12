/* DAT® Precision Laptop Store — standalone interactions, no backend */
(function () {
  'use strict';
  var ROOT = './assets/laptop.svg';
  var PRODUCTS = [
    {id:1,brand:'Apple',name:'MacBook Pro M3 14” 8GB/512GB',price:32990000,old:35990000,cpu:'Apple M3 (8 nhân)',ram:8,ssd:'512GB',screen:'14.2” Liquid Retina XDR',gpu:'Apple GPU',weight:'1.55 kg',use:['creator','office'],tone:'violet',badge:'Đặc biệt',desc:'Màn hình chất lượng, sức mạnh Apple Silicon cho công việc sáng tạo.'},
    {id:2,brand:'Dell',name:'Dell XPS 13 9320 i7/16GB/512GB',price:25990000,old:28990000,cpu:'Intel Core i7-1360P',ram:16,ssd:'512GB',screen:'13.4” FHD+',gpu:'Intel Iris Xe',weight:'1.17 kg',use:['office','creator'],tone:'rose',badge:'Bán chạy',desc:'Dòng laptop cao cấp tối ưu tính di động và hiệu suất làm việc.'},
    {id:3,brand:'ASUS',name:'ASUS ZenBook 14 OLED i5/16GB/512GB',price:18990000,old:20990000,cpu:'Intel Core i5-13500H',ram:16,ssd:'512GB',screen:'14” OLED',gpu:'Intel Iris Xe',weight:'1.39 kg',use:['office','student','creator'],tone:'blue',badge:'Deal tốt',desc:'Màn hình OLED sống động, gọn nhẹ cho học tập và làm việc.'},
    {id:4,brand:'Lenovo',name:'Lenovo ThinkPad E16 i5/16GB/512GB',price:16990000,old:18990000,cpu:'Intel Core i5-13420H',ram:16,ssd:'512GB',screen:'16” FHD',gpu:'Intel UHD',weight:'1.77 kg',use:['office','student'],tone:'dark',badge:'Bán chạy',desc:'Bàn phím thoải mái và trải nghiệm làm việc bền bỉ.'},
    {id:5,brand:'HP',name:'HP Pavilion 15 i5/16GB/512GB',price:14990000,old:17990000,cpu:'Intel Core i5-1240P',ram:16,ssd:'512GB',screen:'15.6” FHD',gpu:'Intel Iris Xe',weight:'1.75 kg',use:['student','office'],tone:'rose',badge:'Giá tốt',desc:'Phù hợp học tập, văn phòng và những tác vụ hằng ngày.'},
    {id:6,brand:'Acer',name:'Acer Aspire 5 i5/8GB/512GB',price:12990000,old:15990000,cpu:'Intel Core i5-1235U',ram:8,ssd:'512GB',screen:'15.6” FHD',gpu:'Intel Iris Xe',weight:'1.70 kg',use:['student','office'],tone:'blue',badge:'Giá tốt',desc:'Lựa chọn tiết kiệm cho sinh viên và nhân viên văn phòng.'},
    {id:7,brand:'Apple',name:'MacBook Air M2 13” 8GB/256GB',price:21990000,old:26990000,cpu:'Apple M2',ram:8,ssd:'256GB',screen:'13.6” Liquid Retina',gpu:'Apple GPU',weight:'1.24 kg',use:['student','office','creator'],tone:'violet',badge:'Tiết kiệm 18%',desc:'Thiết kế mỏng nhẹ, pin bền và hiệu năng đủ cho ngày dài.'},
    {id:8,brand:'MSI',name:'MSI Gaming Katana 15 i7/16GB/1TB/RTX 4050',price:23990000,old:26990000,cpu:'Intel Core i7-13620H',ram:16,ssd:'1TB',screen:'15.6” 144Hz',gpu:'RTX 4050',weight:'2.25 kg',use:['gaming','creator'],tone:'dark',badge:'Gaming',desc:'Trải nghiệm gaming mượt mà và khả năng xử lý đồ hoạ mạnh.'},
    {id:9,brand:'Dell',name:'Dell Inspiron 14 i5/16GB/512GB',price:13490000,old:15990000,cpu:'Intel Core i5-1335U',ram:16,ssd:'512GB',screen:'14” FHD',gpu:'Intel Iris Xe',weight:'1.54 kg',use:['student','office'],tone:'blue',badge:'Mới',desc:'Cân bằng chi phí và trải nghiệm cho công việc hàng ngày.'},
    {id:10,brand:'ASUS',name:'ASUS TUF Gaming F15 i5/16GB/512GB',price:19490000,old:22990000,cpu:'Intel Core i5-12500H',ram:16,ssd:'512GB',screen:'15.6” 144Hz',gpu:'RTX 3050',weight:'2.20 kg',use:['gaming','creator'],tone:'dark',badge:'Gaming',desc:'Laptop gaming linh hoạt, mạnh mẽ và dễ nâng cấp.'},
    {id:11,brand:'Lenovo',name:'Lenovo IdeaPad Slim 5 i5/16GB/512GB',price:14890000,old:16990000,cpu:'Intel Core i5-13420H',ram:16,ssd:'512GB',screen:'14” WUXGA',gpu:'Intel UHD',weight:'1.46 kg',use:['office','student'],tone:'rose',badge:'Mỏng nhẹ',desc:'Thiết kế tinh gọn, thuận tiện cho môi trường học tập và làm việc.'},
    {id:12,brand:'HP',name:'HP Victus 16 Ryzen 7/16GB/512GB',price:25490000,old:28990000,cpu:'AMD Ryzen 7 7840HS',ram:16,ssd:'512GB',screen:'16.1” 144Hz',gpu:'RTX 4050',weight:'2.30 kg',use:['gaming','creator'],tone:'violet',badge:'Hiệu năng',desc:'Cấu hình đa năng cho gaming và sáng tạo nội dung.'}
  ];
  var slides = [
    {title:'Laptop chuẩn gu.',accent:'Hiệu năng đúng chất.',desc:'Từ học tập, công việc đến sáng tạo — tìm chiếc laptop thực sự phù hợp với bạn, không phải chiếc đắt nhất.',tag:'MacBook Pro M3'},
    {title:'Mỏng nhẹ mỗi ngày.',accent:'Sáng tạo không giới hạn.',desc:'Đưa cảm hứng đi khắp nơi với những lựa chọn laptop thanh lịch, linh hoạt và giàu năng lượng.',tag:'ASUS Zenbook 14 OLED'},
    {title:'Chơi hết đam mê.',accent:'Bứt phá mọi giới hạn.',desc:'Khám phá laptop gaming với đồ họa ấn tượng, màn hình mượt và hiệu năng sẵn sàng cho thử thách.',tag:'MSI Katana 15'}
  ];
  var testimonials = [
    {name:'Tình huống: nhân viên văn phòng',quote:'Mình cần laptop gọn nhẹ để đi làm, nhưng vẫn phải chạy nhiều ứng dụng cùng lúc. Tính năng lọc nhanh giúp mình khoanh vùng những máy phù hợp hơn.',initials:'VP'},
    {name:'Tình huống: sinh viên',quote:'Chỉ cần nói mức ngân sách và nhu cầu học tập, mình đã có thể xem những lựa chọn máy phù hợp để so sánh cấu hình.',initials:'SV'},
    {name:'Tình huống: người làm sáng tạo',quote:'Màn hình, RAM và sức mạnh đồ họa quan trọng với mình. Bảng so sánh đặt các tiêu chí cạnh nhau rất dễ theo dõi.',initials:'ST'}
  ];
  var articleCopy = {
    mac:{title:'MacBook M2 hay M3: Đâu là chiếc máy hợp với bạn?',text:'Nếu bạn chủ yếu soạn thảo, họp trực tuyến hoặc học tập, chip M2 vẫn mang đến trải nghiệm mượt mà. Với các công việc sáng tạo đòi hỏi hiệu suất cao hơn, hãy so sánh nhu cầu GPU, bộ nhớ và ngân sách trước khi cân nhắc M3. Đây là nội dung tóm tắt minh họa.'},
    windows:{title:'6 mẹo giúp laptop Windows luôn mượt mà',text:'Dọn ứng dụng tự khởi động; cập nhật hệ điều hành đúng cách; giữ đủ dung lượng ổ đĩa; kiểm tra tản nhiệt; sử dụng chế độ pin phù hợp; và sao lưu dữ liệu thường xuyên. Đây là nội dung tóm tắt minh họa.'},
    gaming:{title:'Chọn laptop gaming: GPU, màn hình hay tản nhiệt?',text:'Đừng chỉ so GPU: hãy xem công suất GPU thực tế, khả năng tản nhiệt, RAM, độ phủ màu và tần số quét màn hình. Một hệ thống cân bằng thường mang lại trải nghiệm tốt hơn một chỉ số đơn lẻ. Đây là nội dung tóm tắt minh họa.'}
  };
  function $(selector, context) { return (context || document).querySelector(selector); }
  function $all(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }
  function icon(name) { return '<svg class="i" aria-hidden="true"><use href="#ic-' + name + '"></use></svg>'; }
  function money(value) { return Number(value).toLocaleString('vi-VN') + 'đ'; }
  function scrub(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function ascii(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase(); }
  function readStore(key, fallback) { try { var v=localStorage.getItem('dat-concept-'+key);return v?JSON.parse(v):fallback; } catch (e) { return fallback; } }
  function writeStore(key, v) { try { localStorage.setItem('dat-concept-'+key,JSON.stringify(v)); } catch(e) {} }
  function validId(id) { return Number.isInteger(Number(id)) && PRODUCTS.some(function(p){return p.id===Number(id);}); }
  function product(id) { return PRODUCTS.find(function(p){return p.id===Number(id);}); }
  var savedCart=readStore('cart',{});
  if(!savedCart||typeof savedCart!=='object'||Array.isArray(savedCart)) savedCart={};
  var state={
    brand:'all', brands:[], usage:'all',search:'',maxPrice:40000000,cpu:[],ram:[],
    sort:'featured',visible:6,slide:0,cart:savedCart,
    liked:readStore('liked',[]),compare:readStore('compare',[7,2,3])
  };
  if(!Array.isArray(state.liked))state.liked=[];
  state.liked=state.liked.filter(validId);
  if(!Array.isArray(state.compare))state.compare=[7,2,3];
  state.compare=state.compare.filter(validId).slice(0,4);
  Object.keys(state.cart).forEach(function(k){if(!validId(k)||!Number.isInteger(Number(state.cart[k]))||state.cart[k]<1)delete state.cart[k];});
  var toastTimer,slideTimer,revealObserver,previousFocus,aiStarted=false,testimonialIndex=0,dealDeadline=Date.now()+8*3600000;
  function message(text) {
    var el=$('#toast');el.textContent=text;el.classList.add('visible');clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){el.classList.remove('visible');},3200);
  }
  function productBadge(p) {
    var extra=p.badge==='Mới'?' new':p.badge==='Gaming'?' hot':'';
    return '<span class="product-badge'+extra+'">'+scrub(p.badge)+'</span>';
  }
  function actionIcons(p) {
    var isLiked=state.liked.indexOf(p.id)>=0;
    return '<div class="card-top-actions"><button type="button" data-action="like" data-id="'+p.id+'" class="'+(isLiked?'active':'')+'" aria-label="'+(isLiked?'Bỏ yêu thích ':'Yêu thích ')+scrub(p.name)+'" aria-pressed="'+isLiked+'">'+icon('heart')+'</button><button type="button" data-action="quick" data-id="'+p.id+'" aria-label="Xem nhanh '+scrub(p.name)+'">'+icon('search')+'</button></div>';
  }
  function dealCard(p) {
    var sale=Math.max(0,Math.round((p.old-p.price)/p.old*100));
    return '<article class="deal-card reveal is-visible"><div class="deal-visual tone-'+p.tone+'"><span class="deal-discount">Tiết kiệm '+sale+'%</span>'+actionIcons(p)+'<img src="'+ROOT+'" alt="Minh họa '+scrub(p.name)+'" width="960" height="630" loading="lazy"></div><div class="deal-body"><div class="deal-name">'+scrub(p.name)+'</div><div class="price-row"><strong class="price-now">'+money(p.price)+'</strong><span class="price-old">'+money(p.old)+'</span></div><div class="deal-foot"><span>Giá minh hoạ</span><button type="button" class="mini-cart" data-action="cart" data-id="'+p.id+'" aria-label="Thêm '+scrub(p.name)+' vào giỏ">'+icon('bag')+'</button></div></div></article>';
  }
  function gridCard(p) {
    var selected=state.compare.indexOf(p.id)>=0;
    return '<article class="product-card"><div class="product-thumb tone-'+p.tone+'">'+productBadge(p)+actionIcons(p)+'<img src="'+ROOT+'" alt="Hình minh họa '+scrub(p.name)+'" loading="lazy" width="960" height="630"></div><div class="product-detail"><div class="product-brand">'+scrub(p.brand)+'</div><h3 class="product-name">'+scrub(p.name)+'</h3><div class="spec-list"><span>'+icon('cpu')+scrub(p.cpu)+'</span><span>'+icon('laptop')+' RAM '+p.ram+'GB · SSD '+scrub(p.ssd)+'</span><span>'+icon('check')+scrub(p.screen)+'</span></div><div class="product-footer"><span class="product-price">'+money(p.price)+'<small>'+money(p.old)+'</small></span><div class="product-foot-actions"><button type="button" class="quick-view" data-action="quick" data-id="'+p.id+'" aria-label="Xem thông tin '+scrub(p.name)+'">'+icon('search')+'</button><button type="button" class="add-cart" data-action="cart" data-id="'+p.id+'" aria-label="Thêm '+scrub(p.name)+' vào giỏ">'+icon('bag')+'</button></div></div><button type="button" class="compare-control '+(selected?'active':'')+'" data-action="compare" data-id="'+p.id+'" aria-pressed="'+selected+'">'+icon('compare')+' '+(selected?'Đã chọn so sánh':'Thêm vào so sánh')+'</button></div></article>';
  }
  function getFiltered() {
    var q=ascii(state.search.trim());
    var a=PRODUCTS.filter(function(p){
      var brandOk=(state.brand==='all'||p.brand===state.brand)&&(state.brands.length===0||state.brands.indexOf(p.brand)>=0);
      var usageOk=state.usage==='all'||p.use.indexOf(state.usage)>=0;
      var priceOk=p.price<=state.maxPrice;
      var cpuOk=!state.cpu.length||state.cpu.some(function(c){return p.cpu.toLowerCase().indexOf(c.toLowerCase())>=0;});
      var ramOk=!state.ram.length||state.ram.indexOf(String(p.ram))>=0;
      var searchOk=!q||ascii([p.name,p.brand,p.cpu,p.screen,p.gpu,p.desc].join(' ')).indexOf(q)>=0;
      return brandOk&&usageOk&&priceOk&&cpuOk&&ramOk&&searchOk;
    });
    if(state.sort==='price-asc')a.sort(function(x,y){return x.price-y.price;});
    if(state.sort==='price-desc')a.sort(function(x,y){return y.price-x.price;});
    if(state.sort==='name')a.sort(function(x,y){return x.name.localeCompare(y.name,'vi');});
    return a;
  }
  function renderCatalog() {
    var all=getFiltered(),visible=all.slice(0,state.visible);
    $('#productGrid').innerHTML=visible.map(gridCard).join('');
    $('#productCount').textContent=String(all.length);
    $('#catalogEmpty').hidden=all.length!==0;
    $('#showMoreBtn').hidden=state.visible>=all.length;
    var active=[];
    if(state.search) active.push('Từ khoá: '+state.search);
    if(state.brand!=='all')active.push('Hãng: '+state.brand);
    if(state.usage!=='all')active.push('Nhu cầu: '+({student:'Học tập',office:'Văn phòng',creator:'Đồ họa',gaming:'Gaming'}[state.usage]||state.usage));
    if(state.brands.length)active.push('Hãng: '+state.brands.join(', '));
    $('#activeFilterText').textContent=active.length?active.join(' · '):'Đang hiển thị lựa chọn nổi bật';
    $all('.catalog-tab').forEach(function(button){button.classList.toggle('active',button.dataset.brand===state.brand);});
    $all('.brand-logo').forEach(function(button){button.classList.toggle('active',button.dataset.brand===state.brand);});
    attachSpotlight($('#productGrid'));
  }
  function renderDeals() { $('#dealGrid').innerHTML=[7,2,3,8].map(function(id){return dealCard(product(id));}).join('');attachSpotlight($('#dealGrid')); }
  function persistCart(){writeStore('cart',state.cart);renderCart();}
  function addCart(id) {
    var p=product(id);if(!p)return;
    state.cart[id]=Math.min(99,(Number(state.cart[id])||0)+1);
    persistCart();message('Đã thêm '+p.brand+' vào giỏ hàng (demo)');
    var badge=$('#cartCount');badge.animate&&badge.animate([{transform:'scale(1)'},{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:400});
  }
  function renderCart() {
    var list=Object.keys(state.cart).filter(function(id){return state.cart[id]>0&&product(id);});
    var quantity=list.reduce(function(n,id){return n+Number(state.cart[id]);},0);
    $('#cartCount').textContent=String(quantity);
    var total=list.reduce(function(sum,id){return sum+product(id).price*state.cart[id];},0);
    $('#cartTotal').textContent=money(total);
    if(!list.length) {
      $('#cartItems').innerHTML='<div class="cart-empty">'+icon('bag')+'<h3>Giỏ hàng đang trống</h3><p>Khám phá những chiếc laptop phù hợp và thêm vào đây nhé.</p></div>';
    } else {
      $('#cartItems').innerHTML=list.map(function(id){
        var p=product(id),q=state.cart[id];
        return '<div class="cart-item"><img src="'+ROOT+'" alt="Minh họa '+scrub(p.name)+'"><div><strong>'+scrub(p.name)+'</strong><span class="cart-item-price">'+money(p.price*q)+'</span><div class="cart-item-controls"><div class="quantity-buttons"><button type="button" data-action="qty-minus" data-id="'+p.id+'" aria-label="Giảm số lượng">'+icon('minus')+'</button><span>'+q+'</span><button type="button" data-action="qty-plus" data-id="'+p.id+'" aria-label="Tăng số lượng">'+icon('plus')+'</button></div><button class="cart-remove" type="button" data-action="remove" data-id="'+p.id+'">Xóa</button></div></div></div>';
      }).join('');
    }
  }
  function updateCartQuantity(id,delta) {
    if(!state.cart[id])return;
    var n=Number(state.cart[id])+delta;
    if(n<=0) delete state.cart[id];
    else state.cart[id]=Math.min(99,n);
    persistCart();
  }
  function toggleLike(id) {
    var idx=state.liked.indexOf(id);
    if(idx<0){state.liked.push(id);message('Đã thêm vào yêu thích');}else{state.liked.splice(idx,1);message('Đã bỏ yêu thích');}
    writeStore('liked',state.liked);renderDeals();renderCatalog();
  }
  function toggleCompare(id) {
    var idx=state.compare.indexOf(id);
    if(idx>=0){state.compare.splice(idx,1);message('Đã bỏ sản phẩm khỏi so sánh');}
    else if(state.compare.length>=4){message('Chỉ so sánh tối đa 4 laptop cùng lúc');return;}
    else {state.compare.push(id);message('Đã thêm laptop vào bảng so sánh');}
    writeStore('compare',state.compare);renderCompare();renderCatalog();
  }
  function renderCompare() {
    var items=state.compare.map(product).filter(Boolean);
    $('#compareCount').textContent=String(items.length);
    var target=$('#compareTable');
    if(!items.length){target.innerHTML='<div class="compare-empty">Chưa có sản phẩm trong bảng so sánh. Hãy bấm “Thêm vào so sánh” ở các thẻ laptop phía trên.</div>';return;}
    var rows=[
      {label:'Bộ xử lý',key:'cpu'},{label:'Bộ nhớ RAM',key:'ram'},{label:'Ổ cứng SSD',key:'ssd'},
      {label:'Màn hình',key:'screen'},{label:'Đồ họa',key:'gpu'},{label:'Khối lượng',key:'weight'}
    ];
    var out='<table class="compare-native"><thead><tr><th scope="col">So sánh '+items.length+' thiết bị</th>';
    items.forEach(function(p){out+='<th scope="col"><button class="compare-remove" type="button" data-action="compare" data-id="'+p.id+'" aria-label="Bỏ khỏi so sánh">'+icon('close')+'</button><img src="'+ROOT+'" alt=""><span>'+scrub(p.name)+'</span></th>';});
    out+='</tr></thead><tbody>';
    rows.forEach(function(row){out+='<tr><td>'+row.label+'</td>';items.forEach(function(p){out+='<td>'+scrub(String(p[row.key]))+(row.key==='ram'?' GB':'')+'</td>';});out+='</tr>';});
    out+='<tr><td>Giá tham khảo</td>';items.forEach(function(p){out+='<td class="compare-price">'+money(p.price)+'</td>';});out+='</tr><tr><td>Thông tin</td>';
    items.forEach(function(p){out+='<td><button class="compare-btn" type="button" data-action="quick" data-id="'+p.id+'">Xem chi tiết</button></td>';});
    out+='</tr></tbody></table>';target.innerHTML=out;
  }
  function showProduct(id) {
    var p=product(id);if(!p)return;
    closeDrawer();
    $('#dialogTitle')&&($('#dialogTitle').textContent=p.name);
    $('#productDialogBody').innerHTML='<div class="dialog-grid"><div class="dialog-art"><img src="'+ROOT+'" alt="Minh họa '+scrub(p.name)+'"></div><div class="dialog-content"><span class="section-kicker">'+scrub(p.brand)+' · PREMIUM SELECT</span><h2 id="dialogTitle">'+scrub(p.name)+'</h2><p>'+scrub(p.desc)+'</p><div class="dialog-specs"><span>CPU: '+scrub(p.cpu)+'</span><span>RAM: '+p.ram+' GB · SSD: '+scrub(p.ssd)+'</span><span>Màn hình: '+scrub(p.screen)+'</span><span>Đồ hoạ: '+scrub(p.gpu)+'</span><span>Khối lượng: '+scrub(p.weight)+'</span></div><div class="dialog-price">'+money(p.price)+'</div><p>Giá và cấu hình trong website demo mang tính minh hoạ.</p><div class="dialog-actions"><button type="button" class="button button-primary" data-action="cart" data-id="'+p.id+'">'+icon('bag')+' Thêm vào giỏ</button><button type="button" class="button button-outline-blue" data-action="compare" data-id="'+p.id+'">'+icon('compare')+' So sánh</button></div></div></div>';
    $('#productDialog').showModal();
  }
  function showInfo(title,body) {
    $('#infoTitle').textContent=title;$('#infoText').textContent=body;
    closeDrawer();$('#productDialog').open&&$('#productDialog').close();$('#infoDialog').showModal();
  }
  function openDrawer(which) {
    if($('#productDialog').open)$('#productDialog').close();
    if($('#infoDialog').open)$('#infoDialog').close();
    previousFocus=document.activeElement;
    var el=which==='ai'?$('#aiDrawer'):$('#cartDrawer');
    $('#cartDrawer').classList.remove('open');$('#aiDrawer').classList.remove('open');
    $('#cartDrawer').setAttribute('aria-hidden','true');$('#aiDrawer').setAttribute('aria-hidden','true');
    el.classList.add('open');el.setAttribute('aria-hidden','false');
    $('#overlay').hidden=false;document.body.classList.add('no-scroll');
    var close=el.querySelector('[data-close]');if(close)close.focus();
    if(which==='ai')initAI();
  }
  function closeDrawer() {
    var wasOpen=$all('.side-drawer.open').length>0;
    $all('.side-drawer').forEach(function(el){el.classList.remove('open');el.setAttribute('aria-hidden','true');});
    $('#overlay').hidden=true;document.body.classList.remove('no-scroll');
    if(wasOpen&&previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();
  }
  function addAIMessage(text,kind,recommendations) {
    var el=document.createElement('div');el.className='ai-msg '+kind;el.textContent=text;
    if(recommendations&&recommendations.length) {
      var list=document.createElement('div');list.className='ai-recommend-list';
      recommendations.forEach(function(p){
        var b=document.createElement('button');b.type='button';b.className='ai-recommend-item';b.setAttribute('data-action','quick');b.setAttribute('data-id',p.id);
        var im=document.createElement('img');im.src=ROOT;im.alt='';
        var label=document.createElement('span');label.textContent=p.name;
        var priceEl=document.createElement('strong');priceEl.textContent=money(p.price);label.appendChild(priceEl);
        b.appendChild(im);b.appendChild(label);list.appendChild(b);
      });
      el.appendChild(list);
    }
    $('#aiMessages').appendChild(el);
    $('#aiMessages').scrollTop=$('#aiMessages').scrollHeight;
  }
  function initAI() {
    if(aiStarted)return;aiStarted=true;
    addAIMessage('Xin chào! Mình là DAT Assistant ✨\nBạn muốn tìm laptop cho học tập, văn phòng, thiết kế hay gaming? Cho mình biết ngân sách nếu có nhé.','bot');
  }
  function parseBudget(text) {
    var a=ascii(text),m=a.match(/(?:duoi|tam|khoang|toi da|ngan sach|trong khoang|gia|den|co)\s*(?:la|muc)?\s*(\d{1,2})\s*(?:trieu|tr\b)/);
    if(!m)m=a.match(/(\d{1,2})\s*(?:trieu|tr\b)/);
    return m?Number(m[1])*1000000:0;
  }
  function replyAI(text) {
    var normalized=ascii(text),budget=parseBudget(text),intent='all';
    if(/game|gaming|rtx|choi game/.test(normalized))intent='gaming';
    else if(/do hoa|thiet ke|design|render|video|photoshop|sang tao/.test(normalized))intent='creator';
    else if(/hoc|sinh vien|student|hoc tap/.test(normalized))intent='student';
    else if(/van phong|office|di lam|hop|kinh doanh/.test(normalized))intent='office';
    var typeNames={student:'học tập',office:'văn phòng',creator:'đồ hoạ',gaming:'gaming',all:'sử dụng đa năng'};
    var candidates=PRODUCTS.filter(function(p){return intent==='all'||p.use.indexOf(intent)>=0;});
    if(budget){var within=candidates.filter(function(p){return p.price<=budget;});if(within.length)candidates=within;}
    candidates.sort(function(a,b){return Math.abs(a.price-(budget||19000000))-Math.abs(b.price-(budget||19000000));});
    var top=candidates.slice(0,3);
    var warning=budget&&!top.some(function(p){return p.price<=budget;})?'Hiện không có máy đúng mức ngân sách này trong dữ liệu demo, nên mình đưa lựa chọn gần nhất. ':'';
    var line='Mình hiểu bạn đang cần laptop cho '+typeNames[intent]+(budget?' trong khoảng '+money(budget):'')+'.\n'+warning+'Đây là 3 gợi ý đáng xem để bạn so sánh CPU, RAM và màn hình:';
    addAIMessage(line,'bot',top);
    addAIMessage('Bạn có thể chọn từng máy để xem cấu hình, hoặc thử hỏi “dưới 20 triệu”, “gaming RTX”, “máy nhẹ đi làm”.','bot');
  }
  function updatePriceLabel(){$('#priceLabel').textContent=state.maxPrice>=40000000?'Đến 40 triệu':'Đến '+Math.round(state.maxPrice/1000000)+' triệu';}
  function clearFilters() {
    state.brand='all';state.brands=[];state.usage='all';state.search='';state.maxPrice=40000000;state.cpu=[];state.ram=[];state.sort='featured';state.visible=6;
    $('#siteSearch').value='';$('#priceMax').value='40000000';$('#sortSelect').value='featured';
    $all('#filterPanel input[type=checkbox]').forEach(function(el){el.checked=false;});
    $('input[name=usage][value=all]').checked=true;
    updatePriceLabel();renderCatalog();$('#searchSuggestions').hidden=true;
  }
  function setBrand(brand) {
    if(brand!=='all'&&!PRODUCTS.some(function(p){return p.brand===brand;}))return;
    state.brand=brand;state.brands=[];
    $all('#filterBrandList input[type=checkbox]').forEach(function(el){el.checked=false;});
    state.visible=6;renderCatalog();
    $('#megaMenu').hidden=true;$('#categoryTrigger').setAttribute('aria-expanded','false');
    $('#catalog').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function setUsage(usage){
    if(['all','student','office','creator','gaming'].indexOf(usage)<0)return;
    state.usage=usage;state.visible=6;
    var checkbox=$('input[name=usage][value='+usage+']');if(checkbox)checkbox.checked=true;
    renderCatalog();$('#megaMenu').hidden=true;$('#categoryTrigger').setAttribute('aria-expanded','false');
    $('#catalog').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderSuggestions(text) {
    var el=$('#searchSuggestions'),value=ascii(text.trim());if(value.length<2){el.hidden=true;return;}
    var hits=PRODUCTS.filter(function(p){return ascii(p.name+' '+p.brand).includes(value);}).slice(0,5);
    if(!hits.length){el.hidden=true;return;}
    el.innerHTML=hits.map(function(p){return '<button type="button" data-suggest="'+p.id+'"><span>'+scrub(p.name)+'</span><small>'+money(p.price)+'</small></button>';}).join('');
    el.hidden=false;
  }
  function updateHero(n) {
    state.slide=(n+slides.length)%slides.length;var slide=slides[state.slide];
    var title=$('#heroTitle'),accent=$('#heroAccent'),desc=$('#heroDesc');
    title.textContent=slide.title;accent.textContent=slide.accent;desc.textContent=slide.desc;
    var tag=$('.spec-top strong');if(tag)tag.textContent=slide.tag;
    $('.hero').setAttribute('data-current-slide',String(state.slide));
    $all('[data-slide]').forEach(function(dot){var on=Number(dot.dataset.slide)===state.slide;dot.classList.toggle('active',on);if(on)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
  }
  function startSlides() {
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    clearInterval(slideTimer);
    slideTimer=setInterval(function(){if(!document.hidden&&!$('.hero').matches(':hover'))updateHero(state.slide+1);},6500);
  }
  function countdown() {
    var ms=Math.max(0,dealDeadline-Date.now());
    if(!ms){dealDeadline=Date.now()+8*3600000;ms=8*3600000;}
    var hours=Math.floor(ms/3600000),mins=Math.floor((ms%3600000)/60000),secs=Math.floor((ms%60000)/1000);
    $('#dealCountdown').textContent=[hours,mins,secs].map(function(v){return String(v).padStart(2,'0');}).join(':');
  }
  function attachSpotlight(target) {
    if(!target)return;
    $all('.deal-card,.product-card',target).forEach(function(card){
      card.addEventListener('pointermove',function(e){var rect=card.getBoundingClientRect();card.style.setProperty('--mx',(e.clientX-rect.left)+'px');card.style.setProperty('--my',(e.clientY-rect.top)+'px');},{passive:true});
    });
  }
  function initReveal() {
    if(!('IntersectionObserver' in window)){ $all('.reveal').forEach(function(el){el.classList.add('is-visible');});return;}
    revealObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}});
    },{threshold:.08,rootMargin:'0px 0px 40px 0px'});
    $all('.reveal').forEach(function(el){revealObserver.observe(el);});
  }
  function updateScroll() {
    var max=document.documentElement.scrollHeight-window.innerHeight;$('#progressLine').style.width=(max>0?Math.max(0,window.scrollY)/max*100:0)+'%';
    $('#backToTop').classList.toggle('visible',window.scrollY>720);
  }
  function changeTestimonial(n) {
    testimonialIndex=(testimonialIndex+n+testimonials.length)%testimonials.length;var t=testimonials[testimonialIndex];
    $('#testimonialQuote').textContent=t.quote;$('#testimonialName').textContent=t.name;
    $('.avatar').textContent=t.initials;
  }
  function normalizeDialogClose(buttonId,dialogId){$(buttonId).addEventListener('click',function(){$(dialogId).close();});}
  function initEvents() {
    document.addEventListener('click',function(e){
      var action=e.target.closest('[data-action]');
      if(action) {
        var id=Number(action.dataset.id);
        if(action.dataset.action==='cart')addCart(id);
        else if(action.dataset.action==='quick')showProduct(id);
        else if(action.dataset.action==='like')toggleLike(id);
        else if(action.dataset.action==='compare')toggleCompare(id);
        else if(action.dataset.action==='qty-minus')updateCartQuantity(id,-1);
        else if(action.dataset.action==='qty-plus')updateCartQuantity(id,1);
        else if(action.dataset.action==='remove'){delete state.cart[id];persistCart();message('Đã xóa khỏi giỏ hàng');}
        return;
      }
      var brand=e.target.closest('[data-brand]');if(brand){e.preventDefault();setBrand(brand.dataset.brand);return;}
      var usage=e.target.closest('[data-use]');if(usage){e.preventDefault();setUsage(usage.dataset.use);return;}
      if(e.target.closest('[data-open-ai]')){openDrawer('ai');return;}
      if(e.target.closest('[data-close]')){closeDrawer();return;}
      var slide=e.target.closest('[data-slide]');if(slide){updateHero(Number(slide.dataset.slide));startSlides();return;}
      var direction=e.target.closest('[data-slide-dir]');if(direction){updateHero(state.slide+Number(direction.dataset.slideDir));startSlides();return;}
      var test=e.target.closest('[data-testimonial]');if(test){changeTestimonial(Number(test.dataset.testimonial));return;}
      var aiChoice=e.target.closest('[data-ai-prompt]');if(aiChoice){addAIMessage(aiChoice.dataset.aiPrompt,'user');replyAI(aiChoice.dataset.aiPrompt);return;}
      var suggest=e.target.closest('[data-suggest]');if(suggest){$('#searchSuggestions').hidden=true;showProduct(Number(suggest.dataset.suggest));return;}
      var account=e.target.closest('[data-demo-account]');
      if(account){showInfo('Tài khoản DAT®','Đây là bản demo giao diện tĩnh. Tính năng đăng nhập và hồ sơ khách hàng có thể kết nối vào hệ thống thật khi triển khai production.');return;}
      if(e.target.closest('[data-demo-installment]')){showInfo('Trả góp linh hoạt','Trang đang mô phỏng trải nghiệm bán hàng. Tính năng trả góp cần tích hợp nhà cung cấp tài chính, thông tin lãi suất và điều kiện thực tế trước khi sử dụng.');return;}
      var svc=e.target.closest('[data-demo-service]');
      if(svc){showInfo(svc.dataset.demoService,'Dịch vụ được giới thiệu để minh hoạ bố cục và hành trình mua sắm. Khi triển khai thật, mục này sẽ dẫn tới trang đặt lịch và bảng giá dịch vụ.');return;}
      var art=e.target.closest('[data-article]');
      if(art){var a=articleCopy[art.dataset.article];if(a)showInfo(a.title,a.text);return;}
      if(!e.target.closest('.nav-mega-wrap')&&!$('#megaMenu').hidden){$('#megaMenu').hidden=true;$('#categoryTrigger').setAttribute('aria-expanded','false');}
      if(!e.target.closest('.search-box'))$('#searchSuggestions').hidden=true;
    });
    $('#searchForm').addEventListener('submit',function(e){e.preventDefault();state.search=$('#siteSearch').value.trim();state.visible=12;renderCatalog();$('#searchSuggestions').hidden=true;$('#catalog').scrollIntoView({behavior:'smooth',block:'start'});});
    $('#siteSearch').addEventListener('input',function(e){state.search=e.target.value.trim();state.visible=12;renderSuggestions(e.target.value);renderCatalog();});
    $('#sortSelect').addEventListener('change',function(e){state.sort=e.target.value;renderCatalog();});
    $('#priceMax').addEventListener('input',function(e){state.maxPrice=Number(e.target.value);state.visible=12;updatePriceLabel();renderCatalog();});
    $('#filterBrandList').addEventListener('change',function(){state.brand='all';state.brands=$all('#filterBrandList input:checked').map(function(i){return i.value;});state.visible=12;renderCatalog();});
    $all('input[name=usage]').forEach(function(el){el.addEventListener('change',function(e){if(e.target.checked){state.usage=e.target.value;state.visible=12;renderCatalog();}});});
    $all('input[name=cpu],input[name=ram]').forEach(function(el){el.addEventListener('change',function(){state.cpu=$all('input[name=cpu]:checked').map(function(i){return i.value;});state.ram=$all('input[name=ram]:checked').map(function(i){return i.value;});state.visible=12;renderCatalog();});});
    $('#clearFilters').addEventListener('click',clearFilters);
    $('#emptyClear').addEventListener('click',clearFilters);
    $('#showMoreBtn').addEventListener('click',function(){state.visible+=6;renderCatalog();});
    $('#filterToggle').addEventListener('click',function(){var f=$('#filterPanel');f.classList.toggle('open');f.classList.contains('open')&&f.scrollIntoView({behavior:'smooth',block:'start'});});
    $('#categoryTrigger').addEventListener('click',function(){var m=$('#megaMenu');m.hidden=!m.hidden;$('#categoryTrigger').setAttribute('aria-expanded',String(!m.hidden));});
    $('#mobileMenuToggle').addEventListener('click',function(){var m=$('#mobileMenu');m.hidden=!m.hidden;$('#mobileMenuToggle').setAttribute('aria-expanded',String(!m.hidden));});
    $all('#mobileMenu a').forEach(function(a){a.addEventListener('click',function(){$('#mobileMenu').hidden=true;$('#mobileMenuToggle').setAttribute('aria-expanded','false');});});
    $('#cartOpen').addEventListener('click',function(){openDrawer('cart');});
    $('#compareOpen').addEventListener('click',function(){$('#compare').scrollIntoView({behavior:'smooth',block:'start'});message('Chọn tối đa 4 máy để so sánh');});
    $('#compareAddBtn').addEventListener('click',function(){$('#catalog').scrollIntoView({behavior:'smooth',block:'start'});message('Bấm “Thêm vào so sánh” dưới sản phẩm bạn quan tâm');});
    $('#overlay').addEventListener('click',closeDrawer);
    $('#checkoutDemo').addEventListener('click',function(){showInfo('Giỏ hàng demo','Đây là bản thiết kế để trải nghiệm giao diện và tương tác. Chưa kết nối thanh toán, xác nhận đơn hàng hoặc lưu dữ liệu lên máy chủ.');});
    normalizeDialogClose('#dialogClose','#productDialog');normalizeDialogClose('#infoClose','#infoDialog');normalizeDialogClose('#infoConfirm','#infoDialog');
    $('#newsletterForm').addEventListener('submit',function(e){e.preventDefault();var email=$('#newsletterEmail');if(!email.checkValidity()){email.reportValidity();return;}showInfo('Đăng ký bản tin (demo)','Form hoạt động để kiểm thử giao diện nhưng không gửi hoặc lưu email của bạn. Khi đưa vào kinh doanh thật có thể kết nối hệ thống quản lý người đăng ký.');email.value='';});
    $('#aiForm').addEventListener('submit',function(e){e.preventDefault();var input=$('#aiUserInput');var content=input.value.trim();if(!content)return;initAI();addAIMessage(content,'user');input.value='';replyAI(content);});
    $('#backToTop').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'){closeDrawer();$('#megaMenu').hidden=true;$('#categoryTrigger').setAttribute('aria-expanded','false');$('#searchSuggestions').hidden=true;$('#mobileMenu').hidden=true;$('#mobileMenuToggle').setAttribute('aria-expanded','false');}
      if(e.key==='Tab'){var drawer=$('.side-drawer.open');if(!drawer)return;var els=$all('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled])',drawer).filter(function(el){return el.offsetParent!==null;});if(!els.length)return;var first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
    });
    var scheduled=false;
    window.addEventListener('scroll',function(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){updateScroll();scheduled=false;});},{passive:true});
    window.addEventListener('resize',updateScroll,{passive:true});
    var showcase=$('#heroShowcase');
    if(showcase&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
      showcase.addEventListener('pointermove',function(e){var b=showcase.getBoundingClientRect(),x=((e.clientX-b.left)/b.width-.5)*9,y=((e.clientY-b.top)/b.height-.5)*7;showcase.style.translate=x+'px '+y+'px';},{passive:true});
      showcase.addEventListener('pointerleave',function(){showcase.style.translate='0 0';});
    }
  }
  function init() {
    updatePriceLabel();renderDeals();renderCatalog();renderCompare();renderCart();
    updateHero(0);startSlides();countdown();setInterval(countdown,1000);
    initReveal();initEvents();updateScroll();
    console.info('[DAT Design Concept] Initialized — '+PRODUCTS.length+' demo products; shopping/AI actions simulated locally.');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
