document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.navigation');
    const navToggle = document.querySelector('.nav-toggle');
    const dropdownItems = Array.from(document.querySelectorAll('.has-dropdown'));

    const setDropdownState = (item, isOpen, closedByEscape = false) => {
        const toggle = item.querySelector('.nav-dropdown-toggle');
        item.classList.toggle('is-open', isOpen);
        item.classList.toggle('is-closed-by-esc', !isOpen && closedByEscape);
        toggle?.setAttribute('aria-expanded', String(isOpen));
    };

    const closeAllDropdowns = (exceptItem = null) => {
        dropdownItems.forEach((item) => {
            if (item !== exceptItem) {
                setDropdownState(item, false);
            }
        });
    };

    const setMobileMenuState = (isOpen) => {
        if (!nav || !navToggle) return;
        nav.classList.toggle('is-menu-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Zamknij menu' : 'Otwórz menu');

        if (!isOpen) {
            closeAllDropdowns();
        }
    };

    navToggle?.addEventListener('click', () => {
        const isOpen = nav?.classList.contains('is-menu-open') ?? false;
        setMobileMenuState(!isOpen);
    });

    dropdownItems.forEach((item) => {
        const toggle = item.querySelector('.nav-dropdown-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const willOpen = !item.classList.contains('is-open');
            closeAllDropdowns(item);
            setDropdownState(item, willOpen, false);
        });

        item.addEventListener('focusout', (e) => {
            const nextFocused = e.relatedTarget;
            if (!(nextFocused instanceof Node) || !item.contains(nextFocused)) {
                item.classList.remove('is-closed-by-esc');
                if (!item.matches(':hover')) {
                    setDropdownState(item, false, false);
                }
            }
        });
    });

    nav?.querySelectorAll('.nav-link:not(.nav-dropdown-toggle), .nav-dropdown-link').forEach((link) => {
        link.addEventListener('click', () => {
            setMobileMenuState(false);
        });
    });

    document.addEventListener('click', (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;

        dropdownItems.forEach((item) => {
            if (!item.contains(target)) {
                setDropdownState(item, false, false);
            }
        });

        if (nav && !nav.contains(target)) {
            setMobileMenuState(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;

        let closedDropdown = false;
        dropdownItems.forEach((item) => {
            const toggle = item.querySelector('.nav-dropdown-toggle');
            const hadFocusInside = item.contains(document.activeElement);
            const isOpen = item.classList.contains('is-open') || hadFocusInside;

            if (!isOpen) return;

            setDropdownState(item, false, true);
            closedDropdown = true;

            if (hadFocusInside && toggle instanceof HTMLElement) {
                toggle.focus();
            }
        });

        if (!closedDropdown && nav?.classList.contains('is-menu-open')) {
            setMobileMenuState(false);
            navToggle?.focus();
        }
    });

    window.matchMedia('(min-width: 1025px)').addEventListener('change', (e) => {
        if (e.matches) {
            setMobileMenuState(false);
        }
    });
});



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



document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.category-showcase')
  if(!section) return

  const categories = {  
    sofy: {
      label: 'SOFY',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE SOFY',
      ctaHref: '#sofy',
      mainPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
    },

    fotele: {
      label: 'FOTELE',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE FOTELE',
      ctaHref: '#fotele',
      mainPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
    },

    lozka: {
      label: 'ŁÓŻKA',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE ŁÓŻKA',
      ctaHref: '#lozka',
      mainPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
    },

    stoly: {
      label: 'STOŁY',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE STOŁY',
      ctaHref: '#stoly',
      mainPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
    },

    stoliki: {
      label: 'STOLIKI',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE STOLIKI',
      ctaHref: '#stoliki',
      mainPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
    },

    krzesla: {
      label: 'KRZESŁA',
      description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugiat. Facere quisquam velit modi veritatis quas eveniet odit totam enim quam? Ex repellat facere explicabo pariatur aspernatur sunt, ipsum ratione? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit odio quis ea quos? Ducimus, et laudantium?',
      ctaText: 'ODKRYJ WSZYSTKIE KRZESŁA',
      ctaHref: '#krzesla',
      mainPicture: {
        src: 'https://picsum.photos/id/1006/1920/1080',
        alt: 'item photo'
      },
      topPicture: {
        src: 'https://picsum.photos/id/1018/1920/1080',
        alt: 'item photo'
      },
      bottomPicture: {
        src: 'https://picsum.photos/id/1019/1920/1080',
        alt: 'item photo'
      },
    },
  }

  const tabs = Array.from(section.querySelectorAll('.category-tabs .tab'))
  const descriptionText = section.querySelector('.category-description p')
  const ctaLink = section.querySelector('.category-description .cta-button-secondary')
  const mainImage = section.querySelector('.category-main img')
  const topImage = section.querySelector('.category-picture-top img')
  const bottomImage = section.querySelector('.category-picture-bottom img')

  function setCategory(key){
    const data = categories[key]
    if(!data) return

    tabs.forEach((tab) => {
      const isActive = tab.dataset.category === key
      tab.classList.toggle('is-active', isActive)
      tab.setAttribute('aria-pressed', String(isActive))
    })

    if(descriptionText){
      descriptionText.textContent = data.description
    }

    if(ctaLink){
      ctaLink.textContent = data.ctaText
      ctaLink.href = data.ctaHref
    }

    if(mainImage){
      mainImage.src = data.mainPicture.src
      mainImage.alt = data.mainPicture.alt
    }

    if(topImage){
      topImage.src = data.topPicture.src
      topImage.alt = data.topPicture.alt
    }

    if(bottomImage){
      bottomImage.src = data.bottomPicture.src
      bottomImage.alt = data.bottomPicture.alt
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCategory(tab.dataset.category)
    })
  })

  const initalTab = tabs.find((tab) => tab.classList.contains('is-active'))
  setCategory(initalTab?.dataset.category || 'sofas')
})



document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('#productSlider');
    if (!slider) return;

    const track = slider.querySelector('.products-container');
    const prevBtn = slider.querySelector('.slider-previous');
    const nextBtn = slider.querySelector('.slider-next');
    const firstCard = track?.querySelector('.product');
    if (!track || !prevBtn || !nextBtn || !firstCard) return;

    function getStep(cardsCount = 1) {
        const gap = parseFloat(getComputedStyle(track).gap) || 18;
        const cardWidth = firstCard.getBoundingClientRect().width;
        return (cardWidth + gap) * cardsCount;
    }

    function updateButtons() {
        const maxScroll = track.scrollWidth - track.clientWidth - 1;
        prevBtn.disabled = track.scrollLeft <= 1;
        nextBtn.disabled = track.scrollLeft >= maxScroll;
    }

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ 
          left: -getStep(), 
          behavior: 'smooth' 
        });
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ 
          left: getStep(), 
          behavior: 'smooth' 
        });
    });

    track.addEventListener('scroll', updateButtons, {passive: true});
    window.addEventListener('resize', updateButtons);

    updateButtons();
});



document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('#spacesSection');
    if (!section) return;

    const track = section.querySelector('.spaces-track');
    const cards = Array.from(section.querySelectorAll('.space-card'));
    const prevBtn = section.querySelector('.spaces-prev');
    const nextBtn = section.querySelector('.spaces-next');
    if (!track || cards.length === 0) return;

    let centerIndex = cards.findIndex((card) => card.classList.contains('is-center'));
    if (centerIndex === -1) centerIndex = 0;

    function render() {
        const total = cards.length;
        const leftIndex = (centerIndex - 1 + total) % total;
        const rightIndex = (centerIndex + 1) % total;

        cards.forEach((card) => {
            card.classList.remove('is-visible', 'is-center');
        });

        const ordered = total >= 3
            ? [cards[leftIndex], cards[centerIndex], cards[rightIndex]]
            : cards;

        ordered.forEach((card, idx) => {
            card.classList.add('is-visible');
            if (card === cards[centerIndex]) {
                card.classList.add('is-center');
            }
            track.appendChild(card);
        });
    }

    prevBtn?.addEventListener('click', () => {
        centerIndex = (centerIndex - 1 + cards.length) % cards.length;
        render();
    });

    nextBtn?.addEventListener('click', () => {
        centerIndex = (centerIndex + 1) % cards.length;
        render();
    });

    render();
});