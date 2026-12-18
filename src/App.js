import HeaderNav from './components/HeaderNav'
import Footer from './components/Footer'
import SiteRoutes from './components/SiteRoutes'
import { ToastContainer } from 'react-toastify'
import { createContext, useEffect, useState } from 'react'
import axios from './api/axios'

const dataContext = createContext(null)

function App() {
    const [authLoading, setAuthLoading] = useState(true)
    const [udata, setudata] = useState(null)

    useEffect(() => {
        checkLogin()
    }, [])

    async function checkLogin() {
       // const savedUser=sessionStorage.getItem("userdata")
       // if (!savedUser) {
          // console.log("User is not logged in...")

           //setudata(null)
          // setAuthLoading(false)
          // return;
        //}
        try {
            console.log("Checking existing login...")

            const response = await axios.post(
                "https://projbackend-1-yuvq.onrender.com/api/refresh-token",
                {},
                {
                    withCredentials: true
                }
            )

            console.log("Refresh response:", response.data)

            if (response.data.success === 1) {
                console.log("User session restored successfully")

                setudata(response.data.userdata)

                sessionStorage.setItem(
                    "userdata",
                    JSON.stringify(response.data.userdata)
                )
            }
            else {
                console.log("Refresh failed")

                setudata(null)
                sessionStorage.removeItem("userdata")
            }
        }
        catch (error) {
            console.log("Authentication check failed:", error.response?.data || error.message)

            setudata(null)
            sessionStorage.removeItem("userdata")
        }
        finally {
            setAuthLoading(false)
        }
    }

    if (authLoading) {
        return <div>Checking login...</div>
    }

    return (
        <>
            <ToastContainer theme="colored" />

            <dataContext.Provider value={{ udata, setudata }}>
                <HeaderNav />
                <SiteRoutes />
                <Footer />
            </dataContext.Provider>
        </>
    )
}

export default App
export { dataContext }