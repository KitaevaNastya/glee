window.addEventListener('DOMContentLoaded', () => {
    $(window).scroll(function(){
        if($(this).scrollTop() > 500) {
            $('.pageup').fadeIn();
        } else{
            $('.pageup').fadeOut();
        }
    })
    $("a").on('click', function(event) {
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
        window.location.hash = hash;
      });
    }
  });

    $('.btn-filter').on('click', function(){
        $('.shop__filter').toggleClass('shop__filter--active');
    })
    
    $('.shop__view-btn').on('click', function(){
        $('.shop__view-btn').removeClass('shop__view-btn--active');
        $(this).addClass('shop__view-btn--active');
    })

    $('.btn-grid').on('click', function(){
        $('.shop__item').addClass('shop__item--grid');
        $('.shop__items').addClass('shop__items--grid');
    })

    $('.btn-nogrid').on('click', function(){
        $('.shop__item').removeClass('shop__item--grid');
        $('.shop__items').removeClass('shop__items--grid');

    })

    $('.details-tabs__item').on('click', function(e){
        e.preventDefault();
        $('.details-tabs__item').removeClass('details-tabs__item--active');
        $(this).addClass('details-tabs__item--active');

        $('.details-tabs__content').removeClass('details-tabs__content--active');
        $($(this).attr('href')).addClass('details-tabs__content--active');
    });
    
    $('.details__slide-thumb').slick({
        asNavFor: '.details__slide-big',
        focusOnSelect: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        vertical: true,
        draggable: false
    });
    $('.details__slide-big').slick({
        asNavFor: '.details__slide-thumb',
        draggable: false,
        arrows: false,
        fade: true,
        responsive: [
            {
                breakpoint: 675,
                settings: {
                    draggable: true,
                }
            }
        ]
    });
    
    $('.btn__user').on('click', function(){
    $('.user-nav__pannel').toggleClass('user-nav__pannel--active');
    });

    $('.btn__main').on('click', function(){
    $('.menu__list').toggleClass('menu__list--active');
    });

    $('.top-slider__item').slick({
    dots: true,
    arrows: false
    });

    $('.select-style, .details__choice-input').styler();
    $('.selects-style').styler();
});

