// menu
$('.header_inner a.menu').click(function () {
    $('header nav').fadeIn()    
    $('.header_inner').fadeOut()
})
$('header nav .btn').click(function(){
    $('header nav').fadeOut()  
    $('.header_inner').fadeIn()  
})

$('.mobile_menu_gnb ul li').click(function(){   
    $('header nav').fadeOut()
    let href = $(this).find('a').attr('href')    
    $('.header_inner').fadeIn()  
    $('section').find().removeClass('on')
    $(href).addClass('on')
})

// pcversion
$('.slidebar ul.pc_menu li').click(function(){
    let href = $(this).find('a').attr('href')     

    $('.slidebar ul.pc_menu li').removeClass('on')
    $(this).addClass('on')

    let idx = $(this).find('a').attr('href')
    let st = $(idx).offset().top
    $('html').animate({'scrollTop':st})
    
})

// scroll

  const sections = $('section');
  const menuItems = $('ul.pc_menu li');

  $(window).on('scroll', function () {
    requestAnimationFrame(function () {
      let srctop = $(this).scrollTop();

      sections.each(function (i) {
        let sectop = $(this).offset().top;

        if (srctop >= sectop) {
          sections.removeClass('on');
          sections.eq(i).addClass('on');
          menuItems.removeClass('on');
          menuItems.eq(i).addClass('on');
        }
      });
    });
  });


// section1
document.addEventListener('DOMContentLoaded', function() {
    let x = 0;
    setInterval(function() {
        if (x < 2) {
            x++;
        } else {
            x = 0;
        }
        const sec1Desclist = document.querySelector('.sec1_desclist');
        sec1Desclist.style.transition = 'top 0.2s ease-in-out';
        sec1Desclist.style.top = -82 * x + 'px';
    }, 2500);
});


// iframe
$(".iframe").colorbox({ iframe: true, width: "100%", height: "100%" });
$(document).ready(function() {
    $('.iframe1').colorbox({rel:'iframe1', transtition:"none", width:"55%", height:"55%"})
})