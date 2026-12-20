document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slider .slide')
  const dots = document.querySelectorAll('.hero-slider .dot')
  let currentSlide = 0
  let slideInterval

  if(!slides.length) return

  function showSlide(index){
    if(index >= slides.length){
      currentSlide = 0
    }
    else if(index < 0){
      currentSlide = slides.length - 1
    }
    else{
      currentSlide = index
    }

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i == currentSlide)
    })

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i == currentSlide)
    })
  }
  
  function startTimer(){
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1)
    }, 6000)
  }

  function resetTimer(){
    clearInterval(slideInterval)
    startTimer()
  }

  dots.forEach((dot) =>{
    dot.addEventListener('click', () => {
      const index = Number(dot.getAttribute('data-index'))

      if(Number.isNaN(index)) return
      
      showSlide(index)
      resetTimer()
    })
  })

  showSlide(0)
  startTimer()
})