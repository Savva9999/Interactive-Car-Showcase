import redcar from '../assets/redcar.png'
import bluecar from '../assets/bluecar.png'
import greencar from '../assets/greencar.png'

import chevrolet from '../assets/chevrolet.png'
import subaru from '../assets/Subaru.png'
import hyundai from '../assets/hyundai.png'

import usaFlag from '../assets/usa.png'
import japanFlag from '../assets/japan.png'
import koreaFlag from '../assets/korea.png'

export const cars = [
    {
        name: 'Camaro SS',
        image: redcar,
        logo: chevrolet,
        flag: usaFlag,
        bottom: '-4px',

        bodyBg: '#9B3A3A',
        bgTop1: '#FF7A7A',
        bgTop2: '#6A1F1F', 
        bgBottom1: '#3A0F0F', 
        bgBottom2: '#120606', 
        glow: 'rgba(255, 60, 60, 0.28)',

        specs: [
            'Привод: задний (FR).',
            'Двигатель: 6.2-литровый V8 (GM LT1).',
            'Максимальная мощность: 455 л. с.',
            'Максимальный крутящий момент: 615 Нм.',
            'Вес: 1695 кг.',
            'Максимальная скорость: 250 км/ч.',
            'Разгон до 100 км/ч: 4,2 с.'
        ],

        description:
            'Мощный американский маслкар, ярким дизайном и агрессивным звуком выхлопа. Отлично подходит для любителей динамичной езды и привлекает внимание на дороге.',
            price: '18000'
        },

    {
        name: 'Subaru BRZ',
        image: bluecar,
        logo: subaru,
        flag: japanFlag,
        bottom: '-4px',

        bodyBg: '#3F5F8A',
        bgTop1: '#A6D0FF',
        bgTop2: '#274A73',
        bgBottom1: '#12263D',
        bgBottom2: '#050A12',
        glow: 'rgba(80, 160, 255, 0.30)',

        specs: [
            'Привод: задний (FR).',
            'Двигатель: 2.0 Boxer.',
            'Максимальная мощность: 228 л. с.',
            'Максимальный крутящий момент: 250 Нм.',
            'Вес: 1277 кг.',
            'Максимальная скорость: 226 км/ч.',
            'Разгон до 100 км/ч: 6,3 с.'
        ],

      description:
        'Легкое и сбалансированное спортивное купе с отличной управляемостью и низким центром тяжести. Subaru BRZ дарит яркие эмоции от вождения, идеально подходит для дрифта и динамичной езды по извилистым дорогам.',

        price: '18000'
        },

    {
        name: 'Veloster',
        image: greencar,
        logo: hyundai,
        flag: koreaFlag,
        bottom: '-4px',

        bodyBg: '#4E7A3A',
        bgTop1: '#B8FF8A',
        bgTop2: '#2F5A24',
        bgBottom1: '#162D12',
        bgBottom2: '#050A04',
        glow: 'rgba(120, 255, 90, 0.25)',

        specs: [
            'Привод: передний (FWD).',
            'Двигатель: 2.0-литровый атмосферный I4 / 1.6 Turbo I4.',
            'Максимальная мощность: до 201 л. с.',
            'Максимальный крутящий момент: 264 Нм.',
            'Вес: ~1300 кг.',
            'Максимальная скорость: до 230 км/ч.',
            'Разгон до 100 км/ч: 8,4 с.'
        ],

        description:
            'Стильный городской хэтчбек с ярким и современным дизайном, который выделяется в потоке. Turbo-версия придаёт ему больше мощности и делает отклик на газ более резким и динамичным. Автомобиль остаётся удобным и манёвренным в городе, сохраняя спортивный характер.',

            price: '19000'
        }
  ]