const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
    autoplay: {
        delay:2500,
        disableOnMouseEnter: true
    },
  pagination: {
    el: '.swiper-pagination'
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});