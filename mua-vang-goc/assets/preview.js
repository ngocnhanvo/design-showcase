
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
