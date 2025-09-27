import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

// Database user มี 

// User คนที่ 1 
// milet password 1234
// User คนที่ 2 
// Lee password 1234
// User คนที่ 3 
// fanta password 1234

// กำหนดโทนสีใหม่ (Mint-Orange)
const PRIMARY_ORANGE = '#FF7F50'; // สีส้ม Coral 
const LIGHT_MINT = '#C1F0E6'; // สีเขียวมิ้นต์อ่อนๆ
const DARK_TEXT = '#343a40'; // สีเทาดำสำหรับข้อความหลัก

function Login() {
    // ** ส่วน State และ Logic ** 
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3001/login', { username, password })
            localStorage.setItem('token', response.data.token)
            setMessage(response.data.message)

            navigate('/dashboard')

        } catch(error) {
            setMessage(error.response.data.message)
        }
    }

    return (
        
        <div className='d-flex justify-content-center align-items-center vh-100' style={{ backgroundColor:  '#f7fcfc' }}>
            
            <div 
                className="card border-0 shadow-lg rounded-4 overflow-hidden" 
                style={{ maxWidth: '800px', width: '90%', minHeight: '400px' }}
            >
                <div className="row g-0 h-100">
                    
                    <div 
                        className="col-md-6 d-flex flex-column justify-content-center p-5 bg-white" 
                    >
                        <h2 className='fw-bold mb-3 text-center' style={{ color: '#343a40' }}>Login Account</h2>
                        <p className='text-muted mb-4 text-center'>Sign in to access your hotspot</p>
                        
                        <form onSubmit={handleSubmit} className='w-100 px-md-3'>
                            
                            <div className="mb-3">
                                <label htmlFor='username' className='form-label text-muted'>Username</label>
                                <input
                                    type="text"
                                    className='form-control form-control-lg rounded-pill border-0 shadow-sm'
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    placeholder="Enter your username"
                                    style={{ backgroundColor: '#f0f2f5' }}
                                />
                            </div>
                            
                            <div className="mb-4">
                                <label htmlFor='password' className='form-label text-muted'>Password</label> 
                                <input
                                    type="password"
                                    className='form-control form-control-lg rounded-pill border-0 shadow-sm'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="Enter your password"
                                    style={{ backgroundColor: '#f0f2f5' }}
                                />
                            </div>
                            
                            <button 
                                type='submit' 
                                className='btn btn-lg w-100 mt-4 rounded-pill shadow-lg border-0 transition-all duration-300' 
                                style={{ 
                                    backgroundColor: PRIMARY_ORANGE, // ใช้สีส้มหลัก
                                    color: 'white',
                                    fontWeight: 'bold',
                                    transition: 'background-color 0.3s ease',
                                }}
                            >
                                Sign In
                            </button>
                        </form>
                        
                        {/* ส่วนข้อความ/ลิงก์ */}
                        {message && <p className={`mt-3 text-center fw-bold ${message.includes('success') ? 'text-success' : 'text-danger'}`}>{message}</p>}

                        {/* อันนี้ไม่ได้ใช้งาน แต่ทำเพื่อในการสร้างไปหน้าสมัคร 
                        <p className='mt-4 text-center text-muted'>
                            Don't have an account <Link to='/register' className='fw-bold text-decoration-none' style={{ color: PRIMARY_ORANGE }}>Sign up</Link>
                        </p>
                         */}
                    </div>

                    <div 
                        className="col-md-6 d-flex flex-column justify-content-center align-items-center text-center p-5 text-white" 
                        style={{ 
                            // Gradient สีส้ม-มิ้นต์
                            background: `linear-gradient(135deg, ${PRIMARY_ORANGE} 0%, ${LIGHT_MINT} 100%)`, 
                            borderTopRightRadius: '1rem', 
                            borderBottomRightRadius: '1rem',
                            minHeight: '400px'
                        }} 
                    >
                        
                        <div className="mb-3">
                            <i className="bi bi-person-fill-lock" style={{ fontSize: '4rem', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i> 
                        </div>
                        <h2 className='fw-bold mb-3' style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }} >Get Started With Our Wi-Fi</h2>
                        <p className='lead' style={{ fontSize: '1.1rem', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
                            Start your journey with us.
                            <br/>Trusted Partner. True Protection.
                        </p>
                        {/* อาจเพิ่มปุ่มหรือลิงก์อื่น ๆ ที่นี่ได้ */}
                        {/* <Link to="/about" className="btn btn-outline-light mt-4 rounded-pill">Learn More</Link> */}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login