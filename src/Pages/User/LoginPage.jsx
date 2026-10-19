import React, { useState } from 'react'
import Breadcrum from '../../Components/Breadcrum'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage() {
    let [data, setData] = useState({
        username: "",
        password: "",
    })
    let [errorMessage, setErrorMessage] = useState("")
    let [show, setShow] = useState(false)

    let navigate = useNavigate()

    function getInputData(e) {
        let { name, value } = e.target
        setData({ ...data, [name]: value })
        setShow(false)
    }

    async function postData(e) {
        e.preventDefault()
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`, {
            method: "GET",
            headers: {
                "content-type": "application/json"
            }
        })
        response = await response.json()
        let item = response.find(x => x.username?.toLocaleLowerCase() === data.username?.toLocaleLowerCase() || x.email?.toLocaleLowerCase() === data.username?.toLocaleLowerCase())
        if (item) {
            if (item.status === false) {
                setShow(true)
                setErrorMessage("Your Account is Blocked Temperary Please Contact Us to Unblock Your Account")
            }
            else {
                localStorage.setItem("login", true)
                localStorage.setItem("name", item.name)
                localStorage.setItem("userid", item.id)
                localStorage.setItem("role", item.role)
                if (item.role === "User")
                    navigate("/profile")
                else
                    navigate("/admin")
            }
        }
        else {
            setShow(true)
            setErrorMessage("Invalid Username or Password")
        }
    }
    return (
        <>
            <Breadcrum title="Create Your Account" />

            <div className="container my-3">
                <div className="row">
                    <div className="col-xl-6 col-lg-7 col-md-8 col-sm-10  m-auto">
                        <h5 className='bg-primary text-center p-2 text-light'>Login To Your Account</h5>
                        <form onSubmit={postData}>
                            <div className="row">

                                <div className="col-12 mb-3">
                                    <label>Username*</label>
                                    <input type="text" name="username" onChange={getInputData} placeholder='Username or Email Address' className={`form-control ${show ? 'border-danger' : 'border-dark'}`} />
                                    {show ? <p className='text-danger'>{errorMessage}</p> : null}
                                </div>


                                <div className="col-12 mb-3">
                                    <label>Password*</label>
                                    <input type="password" name="password" onChange={getInputData} placeholder='Password' className={`form-control ${show ? 'border-danger' : 'border-dark'}`} />
                                </div>

                                <div className="col-12">
                                    <button type="submit" className='btn btn-primary w-100'>Login</button>
                                </div>
                            </div>
                        </form>
                        <div className='d-flex justify-content-between'>
                            <Link to="#">Forget Password</Link>
                            <Link to="/signup">Doesn't Have an Account?Create</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}