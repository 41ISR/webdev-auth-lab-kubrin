import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/useUserStore.js'

const Logout = () => {
    const { clearSession } = useUserStore()
    const navigate = useNavigate()

    useEffect(() => {
        clearSession()
        navigate('/')
    }, [clearSession, navigate])

    return <></>
}

export default Logout