import axios from 'axios'
import { useUserStore } from '../store/useUserStore.js'

// создали аксиос с настройками, базовый юрл пишет сам вроде как
const apiInstance = axios.create({
    baseURL: 'https://api2.divefoojewi.kitek-pg.ru/api/',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
})

// проверка наличия токена и добавление к запросу что то типо на авторизацию
apiInstance.interceptors.request.use((config) => {
    const { session } = useUserStore.getState()

    if (session?.token) {
        config.headers.Authorization = `Bearer ${session.token}`
    }

    return config
})

// забаррал товары
const getItems = async () => {
    const res = await apiInstance.get('/items')
    return res.data
}

const getStats = async () => {
    const res = await apiInstance.get('/stats')
    return res.data
}

const getItem = async (id) => {
    const res = await apiInstance.get(`/items/${id}`)
    return res.data
}

const getItemBids = async (id) => {
    const res = await apiInstance.get(`/items/${id}/bids`)
    return res.data
}

const getMyBids = async () => {
    const res = await apiInstance.get('/bids/my')
    return res.data
}

// отправка товаров
const sendItems = async (item) => {
    const res = await apiInstance.post('/items', item)
    return res.data
}

// удаление товаров
const deleteItems = async (id) => {
    const res = await apiInstance.delete(`/items/${id}`)
    return res.data
}

// создание ставик
const createBid = async ({ id, amount }) => {
    const res = await apiInstance.post(`/items/${id}/bids`, { amount })
    return res.data
}

// регистер юзера
const registerUser = async (user) => {
    const res = await apiInstance.post('/auth/register', user)
    return res.data
}

// логин юзера
const loginUser = async (user) => {
    const res = await apiInstance.post('/auth/login', user)
    return res.data
}

// все функции в один обьект
export const api = {
    registerUser,
    loginUser,
    getItems,
    getStats,
    getItem,
    sendItems,
    deleteItems,
    createBid,
    getItemBids,
    getMyBids
}