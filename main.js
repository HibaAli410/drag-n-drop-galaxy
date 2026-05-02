const container = document.querySelector('.container')
const targetDays = document.querySelectorAll('.targetday')
const items = document.querySelectorAll('.item')

const swapy = Swapy.createSwapy(container, {
  swapMode: 'drop',
  dragAxis: 'both'
})
