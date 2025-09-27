import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

// ทำการสร้าง user และ password เป้น database ในการเข้า login เท่านั้น

// User คนที่ 1 milet password 1234
// User คนที่ 2 Lee password 1234
// User คนที่ 3 fanta password 1234

// กำหนดโทนสีใหม่ (Mint-Orange)
const LIGHT_MINT = '#C1F0E6'; // สีเขียวมิ้นต์อ่อนๆ
const PRIMARY_ORANGE = '#FF7F50'; // สีส้ม Coral
const DARK_TEXT = '#343a40'; // สีเทาดำสำหรับข้อความหลัก


function Register() {
    // ** ส่วน State และ Logic **
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post('http://localhost:3001/register', { username, password })
            setMessage(response.data.message)

            navigate('/login')
        } catch(error) {
            setMessage(error.response.data.message)
        }
    }

    return (
       
        <div className='d-flex justify-content-center align-items-center vh-100' style={{ backgroundColor: '#f8f9fa' }}>
            
            <div 
                className="card border-0 shadow-lg rounded-4 overflow-hidden" 
                style={{ maxWidth: '800px', width: '90%', minHeight: '400px' }}
            >
                <div className="row g-0 h-100">
                    
                    <div 
                        className="col-md-6 d-flex flex-column justify-content-center p-5 bg-white" 
                    >
                        <h2 className='fw-bold mb-3 text-center' style={{ color: '#343a40' }}>Create Account</h2>
                        <p className='text-muted mb-4 text-center'>Only IT Support can create it.</p>
                        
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
                                    backgroundColor: LIGHT_MINT, // ใช้สีเขียวมิ้นต์อ่อนๆหลัก
                                    color: 'white',
                                    fontWeight: 'bold',
                                    transition: 'background-color 0.3s ease',
                                }}
                            >
                                Sign up
                            </button>
                        </form>
                        
                        {message && <p className='mt-3 text-center text-danger'>{message}</p>}
                        
                        {/* อันนี้ไม่ได้ใช้งาน แต่ทำเพื่อในการสร้างไปหน้า login 

                        <p className='mt-4 text-center text-muted'>
                            Already have an account? <Link to='/login' className='fw-bold text-decoration-none' style={{ color: LIGHT_MINT}}>Sign In</Link>
                        </p> */}
                    </div>

                    <div 
                        className="col-md-6 d-flex flex-column justify-content-center align-items-center text-center p-5 text-white" 
                        style={{ 
                            // Gradient สีส้ม-มิ้นต์
                            background: `linear-gradient(135deg, ${LIGHT_MINT} 0%, ${PRIMARY_ORANGE} 100%)`, 
                            borderTopRightRadius: '1rem', 
                            borderBottomRightRadius: '1rem',
                            minHeight: '400px'
                        }} 
                    >
                        <div className="mb-3">
                            <i className="bi bi-person-fill-add" style={{ fontSize: '4rem', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i>
                        </div>
                        <h2 className='fw-bold mb-3' style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}  >Get Started With Our Wi-Fi</h2>
                        <p className='lead' style={{ fontSize: '1.1rem', textShadow: '1px 1px 2px rgba(0,0,0,0.1)'}}>
                            IT Support can only be created.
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

export default Register