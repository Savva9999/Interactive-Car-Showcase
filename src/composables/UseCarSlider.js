import { ref } from 'vue'

export function useCarSlider(cars) {
  const current = ref(0)
  const isAnimating = ref(false)

  const nextCar = () => {
    if (isAnimating.value) return

    isAnimating.value = true

    const car = document.querySelector('.redcar')
    const card = document.querySelector('.infoContainer')

    car.classList.add('carExit')
    card.classList.add('cardFlip')

    setTimeout(() => {
        current.value = (current.value + 1) % cars.length

        car.classList.remove('carExit')
        car.classList.add('carEnter')

        card.classList.remove('cardFlip')
        card.classList.add('cardShow')

        setTimeout(() => {
            car.classList.remove('carEnter')
            card.classList.remove('cardShow')

            isAnimating.value = false
        }, 1200)
    }, 700)}

    return {
        current,
        nextCar
    }
}