const prev = document.getElementById('prev')
const next = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')
const number = document.querySelector('.numbers')
const container = document.querySelector('.container')

let active = 0
let timer

function update(index){
    items.forEach(i => i.classList.remove('active'))
    dots.forEach(d => d.classList.remove('active'))

    active = index
    if(active >= items.length) active = 0
    if(active < 0) active = items.length - 1

    items[active].classList.add('active')
    dots[active].classList.add('active')
    number.textContent = String(active + 1).padStart(2, '0')
}

function autoplay(){
    timer = setInterval(() => update(active + 1), 4500)
}

function stop(){
    clearInterval(timer)
}

prev.onclick = () => update(active - 1)
next.onclick = () => update(active + 1)

dots.forEach((dot, index) => {
    dot.onclick = () => update(index)
})

container.addEventListener('mouseenter', stop)
container.addEventListener('mouseleave', autoplay)

document.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') update(active + 1)
    if(e.key === 'ArrowLeft') update(active - 1)
})

autoplay()
