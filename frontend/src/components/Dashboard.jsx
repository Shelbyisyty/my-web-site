import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

// Mock Data 
const mockTasks = [
    {
        id: 1,
        title: "La Vie en rose WEBSITE",
        country: "Thailand",
        specimen: "“HR-Build”",
        appNo: "1745200845",
        openDate: "Aug 23, 2025",
        sender: "Ethan Cooper",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },
    {
        id: 2,
        title: "Project PHP",
        country: "Thailand",
        specimen: "B2B2B2B",
        appNo: "1201078706",
        openDate: "Aug 23, 2025",
        sender: "Olivia Bennett",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },
    {
        id: 3,
        title: "Project HTML",
        country: "Thailand",
        specimen: "Good NigthZZZ",
        appNo: "5093817426",
        openDate: "Aug 23, 2025",
        sender: "Olivia Bennett",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },
    {
        id: 4,
        title: "Project JAVA",
        country: "Thailand",
        specimen: "AMORFUNK",
        appNo: "8357160294",
        openDate: "Aug 23, 2025",
        sender: "Ethan Cooper",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },
    {
        id: 5,
        title: "Project JAVA B",
        country: "Thailand",
        specimen: "AMORFUNK",
        appNo: "9634028175",
        openDate: "Aug 23, 2025",
        sender: "Olivia Bennett",
        receiver: "Ethan Cooper",
        ipType: "PAT",
    },
    {
        id: 6,
        title: "Project JAVA A",
        country: "Thailand",
        specimen: "AMORFUNK",
        appNo: "1354160284",
        openDate: "Aug 23, 2025",
        sender: "Olivia Bennett",
        receiver: "Ethan Cooper",
        ipType: "PAT",
    },
    {
        id: 7,
        title: "Project JAVA C",
        country: "Thailand",
        specimen: "AMORFUNK",
        appNo: "2358160214",
        openDate: "Aug 23, 2025",
        sender: "Ethan Cooper",
        receiver: "Ethan Cooper",
        ipType: "PAT",
    },
    {
        id: 8,
        title: "Project Aurora",
        country: "Thailand",
        specimen: "Good NigthZZZ",
        appNo: "6528739104",
        openDate: "Aug 23, 2025",
        sender: "Ava Thompson",
        receiver: "Ava Thompson",
        ipType: "PAT",
    },
    {
        id: 9,
        title: "Project PHP",
        country: "Thailand",
        specimen: "“HR-Build”",
        appNo: "5728132109",
        openDate: "Aug 24, 2025",
        sender: "Mason Harrison",
        receiver: "Mason Harrison",
        ipType: "PAT",
    },
    {
        id: 10,
        title: "Project Citadel",
        country: "Thailand",
        specimen: "Good NigthZZZ",
        appNo: "3149572860",
        openDate: "Aug 24, 2025",
        sender: "Ava Thompson",
        receiver: "Mason Harrison",
        ipType: "PAT",
    },
    {
        id: 11,
        title: "Initiative Zenith",
        country: "Thailand",
        specimen: "“HR-Build”",
        appNo: "4248542860",
        openDate: "Aug 24, 2025",
        sender: "Ava Thompson",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },
    {
        id: 12,
        title: "Project PHP 8.3",
        country: "Thailand",
        specimen: "B2B2B2B",
        appNo: "1706493582",
        openDate: "Aug 24, 2025",
        sender: "Mason Harrison",
        receiver: "Ava Thompson",
        ipType: "PAT",
    },
    {
        id: 13,
        title: "Masked Build ",
        country: "Thailand",
        specimen: "B2B2B2B",
        appNo: "2201078707",
        openDate: "Aug 24, 2025",
        sender: "Mason Harrison",
        receiver: "Olivia Bennett",
        ipType: "PAT",
    },

];

// คอมโพเนนต์หลักสำหรับตารางงาน (Open Tasks)
const OpenTasksTable = ({ message }) => {
    
    // ** New Colors: Orange & Mint **
    const PRIMARY_ORANGE = '#FF7F50';
    const LIGHT_ORANGE = '#fff3e0'; // ส้มอ่อนมากๆ
    const MINT_GREEN = '#4CAF50';  // ใช้ text-success แทนได้
    
    const totalEntries = 135; 
    const currentEntries = mockTasks.length;

    const renderSpecimen = (item) => {
        if (item.specimen === "B2B2B2B") {
           
            return <span className="fw-semibold text-danger">B2B2B2B</span>;
        }
        if (item.specimen === "AMORFUNK") {
            
            return <span className="fw-semibold text-success">AMORFUNK</span>;
        }
        if (item.specimen === "“HR-Build”") {
            
            return <span className="fw-semibold" style={{ color: PRIMARY_ORANGE }}>HR-Build</span>;
        }
        if (item.specimen === "Good NigthZZZ") {
             
             return <span className="fw-semibold text-primary">Good NigthZZZ</span>;
        }
        return <i className="bi bi-image text-muted"></i>;
    };

    return (
        <div className="card border-0 shadow-sm" style={{ minHeight: '80vh' }}>
            <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                <h4 className="card-title fw-bold mb-0">Open Tasks <span className="text-secondary fw-normal ms-2">(135)</span></h4>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary dropdown-toggle btn-sm">
                        Choose Columns
                    </button>
                    <button className="btn btn-outline-secondary dropdown-toggle btn-sm">
                        Default template
                    </button>
                    
                    <button className="btn btn-light border btn-sm" style={{ backgroundColor: LIGHT_ORANGE, borderColor: PRIMARY_ORANGE, color: PRIMARY_ORANGE }}> 
                        <i className="bi bi-box-fill"></i>
                    </button>
                    <button className="btn btn-light border btn-sm">
                        <i className="bi bi-grid"></i>
                    </button>
                    
                    <button className="btn btn-primary btn-sm" style={{ backgroundColor: PRIMARY_ORANGE, border: 'none' }}>
                        Export
                    </button>
                </div>
            </div>

            <div className="card-body p-0"> 
                {/* 1. Filter Row */}
                <div className="d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: '#FF7F50' /* ส้มอ่อนมาก */ }}>
                    <div className="me-2 text-center" style={{ width: '40px' }}>
                        <i className="bi bi-arrow-down-up text-muted"></i>
                    </div>
                    {/* ใช้ Grid เพื่อจัดเรียงช่องกรองให้ตรงกับ Header */}
                    <div className="flex-grow-1 row row-cols-9 g-2"> 
                        <div className="col"><input type="text" className="form-control form-control-sm" placeholder="" /></div>
                        <div className="col"><select className="form-select form-select-sm"><option>Select options</option></select></div>
                        <div className="col"><input type="text" className="form-control form-control-sm" placeholder="" /></div>
                        <div className="col"><input type="text" className="form-control form-control-sm" placeholder="" /></div>
                        <div className="col d-flex position-relative align-items-center">
                            <input type="text" className="form-control form-control-sm" placeholder="Select a date range" />
                            <i className="bi bi-calendar-date text-muted position-absolute end-0 me-2" style={{pointerEvents: 'none'}}></i>
                        </div>
                        <div className="col"><select className="form-select form-select-sm"><option>Select options</option></select></div>
                        <div className="col"><select className="form-select form-select-sm"><option>Select options</option></select></div>
                        <div className="col"><select className="form-select form-select-sm"><option>Select options</option></select></div>
                        <div className="col" style={{ maxWidth: '80px' }}></div> 
                    </div>
                </div>

                {/* 2. Table Body */}
                <div className="table-responsive">
                    <table className="table table-hover table-borderless table-vertical-align-middle mb-0">
                        <thead className="bg-white border-bottom shadow-sm" style={{position: 'sticky', top: 0, zIndex: 1}}>
                            <tr>
                                <th style={{ width: '40px' }} className="text-center">#</th>
                                <th>Mark/Application Title <i className="bi bi-sort-alpha-down text-muted ms-1"></i></th>
                                <th style={{ width: '10%' }}>Country <i className="bi bi-sort-alpha-down text-muted ms-1"></i></th>
                                <th style={{ width: '10%' }}>Specimen</th>
                                <th style={{ width: '10%' }}>Application No.</th>
                                <th style={{ width: '10%' }}>Task Open Date <i className="bi bi-sort-down text-muted ms-1"></i></th>
                                <th style={{ width: '12%' }}>Sender Contact</th>
                                <th style={{ width: '12%' }}>Receiver Contact</th>
                                <th style={{ width: '5%' }}>IP Type</th>
                                <th style={{ width: '5%' }}></th> {/* Actions */}
                            </tr>
                        </thead>
                        <tbody>
                            {mockTasks.map((task, index) => (
                                <tr key={task.id}>
                                    <td className="text-center fw-bold text-muted">{index + 1}</td>
                                    <td className='fw-semibold'>{task.title}</td>
                                    <td>{task.country}</td>
                                    <td>{renderSpecimen(task)}</td>
                                    <td>{task.appNo}</td>
                                    <td>{task.openDate}</td>
                                    <td>{task.sender}</td>
                                    <td>{task.receiver}</td>
                                    <td>
                                        <span className="badge" style={{ backgroundColor: LIGHT_ORANGE, color: PRIMARY_ORANGE, fontWeight: 600 }}>{task.ipType}</span>
                                    </td>
                                    <td>
                                        <div className="d-flex flex-column gap-1 float-end text-end">
                                            <i className="bi bi-eye-fill cursor-pointer" style={{ color: PRIMARY_ORANGE }} title="View Details"></i>
                                            <i className="bi bi-pencil-square text-secondary cursor-pointer" title="Edit Task"></i>
                                            <i className="bi bi-journal-text cursor-pointer text-success" title="Patent Details"></i> 
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. Footer/Pagination */}
            <div className="card-footer bg-white border-top p-3 d-flex justify-content-between align-items-center">
                <small className="text-muted">Showing 1 to {currentEntries} of {totalEntries} entries</small>
                <nav>
                    <ul className="pagination pagination-sm mb-0">
                        <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                        <li className="page-item active" style={{ backgroundColor: PRIMARY_ORANGE, borderColor: PRIMARY_ORANGE }}><a className="page-link" href="#" style={{ backgroundColor: PRIMARY_ORANGE, borderColor: PRIMARY_ORANGE, color: 'white' }}>1</a></li>
                        <li className="page-item"><a className="page-link" href="#" style={{ color: PRIMARY_ORANGE }}>2</a></li>
                        <li className="page-item"><a className="page-link" href="#" style={{ color: PRIMARY_ORANGE }}>3</a></li>
                        <li className="page-item"><a className="page-link" href="#" style={{ color: PRIMARY_ORANGE }}>4</a></li>
                        <li className="page-item disabled"><span className="page-link">...</span></li>
                        <li className="page-item"><a className="page-link" href="#" style={{ color: PRIMARY_ORANGE }}>14</a></li>
                        <li className="page-item"><a className="page-link" href="#">Next</a></li>
                    </ul>
                </nav>
            </div>
            
           
            <div className="p-4" style={{display: 'none'}}>
                <h3 className='card-title fw-semibold mb-4 text-primary'>{message}</h3>
            </div>
        </div>
    );
};


function Dashboard() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

    const [activeMenuItem, setActiveMenuItem] = useState('Dashboard') 
    
    const PRIMARY_ORANGE = '#FF7F50';
    const LIGHT_ORANGE = '#f67738ff';

    const handleMenuClick = (menuName) => {
       
        setActiveMenuItem(menuName)
        
        if (!isSidebarOpen) {
            setIsSidebarOpen(true)
        }
    }


    // ** ส่วน Logic **
    const navigate = useNavigate()
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        const fetchDashboardData = async () => {
            const token = localStorage.getItem('token')

            if (!token) {
                navigate('/login')
                return
            }

            try {
                const response = await axios.get('http://localhost:3001/api/dashboard', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                setMessage(response.data.message)

            } catch(error) {
                console.error("Authentication Error", error)
                handleLogout()
            }
        }

        fetchDashboardData()
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }
   
    // ใช้สีส้มหลักและส้มอ่อน
    const activeStyle = {
        backgroundColor: PRIMARY_ORANGE, 
        color: 'white',
        fontWeight: '600',
        borderRadius: '0.375rem', 
    };
    const inactiveStyle = {
        color: '#495057', // สีเทาเข้ม
        borderRadius: '0.375rem',
    };

    const getMenuStyle = (menuName) => {
        return menuName === activeMenuItem ? activeStyle : inactiveStyle;
    };

    // ส่วน Render หลัก 
   
    const renderMainContent = () => {
        // แสดงตาราง Open Tasks เมื่ออยู่หน้า Dashboard
        if (activeMenuItem === 'Dashboard') {
            return <OpenTasksTable message={message} />;
        }
        
        // สำหรับเมนูอื่นๆ (Filing, Billing, etc.)
        return (
            <div className="card border-0 shadow-sm" style={{ minHeight: '80vh' }}>
                <div className="card-body p-4"> 
                    {/* ใช้สีส้มอ่อนและสีส้มหลัก */}
                    <div className='text-center py-5' style={{ backgroundColor: LIGHT_ORANGE, borderRadius: '0.5rem' }}>
                        <p className="lead mb-4" style={{ color: PRIMARY_ORANGE, fontWeight: 600 }}>
                            This is the content area for the **{activeMenuItem}** page. 
                        </p>
                        <p className='text-muted'>
                            (ส่วนนี้คือพื้นที่ที่ข้อมูลของ {activeMenuItem} ควรจะแสดงอยู่)
                        </p>

                        {/* ไม่ได้ใช้งานแล้ว
                        <button onClick={handleLogout} className='btn mt-4' style={{ backgroundColor: PRIMARY_ORANGE, color: 'white' }}>
                            Force Logout
                        </button>
                        */}

                    </div>
                </div>
            </div>
        );
    };


    return (
        <div className='d-flex vh-100'> 

            <div 
                className={`d-flex flex-column p-3 border-end shadow-sm ${isSidebarOpen ? '' : 'closed'}`} 
                style={{ 
                    width: isSidebarOpen ? '280px' : '75px', 
                    backgroundColor: '#ffffff', // พื้นหลังขาว
                    flexShrink: 0,
                    transition: 'width 0.3s ease-in-out', 
                }}
            >
                <div className="d-flex justify-content-between align-items-center mb-4 pt-2" style={{ minHeight: '40px' }}>
                    
                    {isSidebarOpen ? (
                        <h5 className="fw-bolder text-uppercase mb-0" style={{ color: PRIMARY_ORANGE }}>
                            IP HUB
                        </h5>
                    ) : (
                        <i className="bi bi-box-fill mx-auto" style={{ fontSize: '1.5rem', color: PRIMARY_ORANGE }}></i>
                    )}

                    <button 
                        onClick={toggleSidebar} 
                        className={`btn btn-sm shadow-sm`} 
                        style={{ 
                            width: '30px', 
                            height: '30px', 
                            padding: 0, 
                            borderRadius: '50%',
                            transition: 'all 0.3s ease-in-out', 
                            backgroundColor: isSidebarOpen ? LIGHT_ORANGE : PRIMARY_ORANGE, 
                            color: isSidebarOpen ? PRIMARY_ORANGE : 'white', 
                            border: '1px solid ' + PRIMARY_ORANGE
                        }}
                    >
                        <i className={`bi ${isSidebarOpen ? 'bi-chevron-left' : 'bi-chevron-right'}`}></i>
                    </button>
                </div>
                
                {/* Menu Items */}
                <div className={`mb-3 ps-2 text-uppercase fw-semibold text-secondary ${isSidebarOpen ? '' : 'd-none'}`} style={{ fontSize: '0.8rem' }}>
                    Navigation
                </div>
                <ul className="nav nav-pills flex-column mb-auto">
                    
                    {/* MENU ITEM 1: Dashboard */}
                    <li className="nav-item mb-1">
                        <a 
                            href="#" 
                            className="nav-link" 
                            onClick={() => handleMenuClick('Dashboard')}
                            style={getMenuStyle('Dashboard')}
                        >
                            <i className="bi bi-grid-1x2-fill me-2"></i> {isSidebarOpen && "Dashboard"}
                        </a>
                    </li>
                    
                    {/* MENU ITEM 2: Filing */}
                    <li className="nav-item mb-1">
                        <a 
                            href="#" 
                            className="nav-link" 
                            onClick={() => handleMenuClick('Filing')}
                            style={getMenuStyle('Filing')}
                        >
                            <i className="bi bi-file-earmark-text-fill me-2"></i> {isSidebarOpen && "Filing"}
                        </a>
                    </li>
                    
                    {/* ... เมนูอื่นๆ ... */}
                    <li className="nav-item mb-1">
                        <a href="#" className="nav-link" onClick={() => handleMenuClick('Billing')} style={getMenuStyle('Billing')}>
                            <i className="bi bi-wallet-fill me-2"></i> {isSidebarOpen && "Billing"}
                        </a>
                    </li>
                    <li className="nav-item mb-1">
                        <a href="#" className="nav-link" onClick={() => handleMenuClick('Help Centre')} style={getMenuStyle('Help Centre')}>
                            <i className="bi bi-headset me-2"></i> {isSidebarOpen && "Help Centre"}
                        </a>
                    </li>
                    <li className="nav-item mb-1">
                        <a href="#" className="nav-link" onClick={() => handleMenuClick('Legal')} style={getMenuStyle('Legal')}>
                            <i className="bi bi-patch-check-fill me-2"></i> {isSidebarOpen && "Legal"}
                        </a>
                    </li>
                    <li className="nav-item mb-1">
                        <a href="#" className="nav-link" onClick={() => handleMenuClick('About')} style={getMenuStyle('About')}>
                            <i className="bi bi-info-circle-fill me-2"></i> {isSidebarOpen && "About"}
                        </a>
                    </li>
                </ul>
                
                <div className={`mt-auto border-top pt-3 ${isSidebarOpen ? '' : 'text-center'}`}>
                    <button onClick={handleLogout} className={`btn ${isSidebarOpen ? 'btn-outline-danger w-100' : 'btn-danger w-100'}`}>
                        <i className="bi bi-box-arrow-right me-2"></i> {isSidebarOpen ? "Logout" : ""}
                    </button>
                </div>
            </div>

            <div className='flex-grow-1 p-4 overflow-auto' style={{ backgroundColor: '#fff3e0' /* สีพื้นหลังเทาอ่อนนวล */ }}>
                
                <header className="d-flex justify-content-between align-items-center pb-3 border-bottom mb-4 bg-white p-3 shadow-sm rounded">
                    
                    <h1 className="h4 fw-bold mb-0" style={{ color: PRIMARY_ORANGE }}>{activeMenuItem === 'Dashboard' ? 'Dashboard Overview' : activeMenuItem}</h1> 
                    
                    <button className="btn shadow-sm" style={{ backgroundColor: PRIMARY_ORANGE, border: 'none', color: 'white' }}>
                        <i className="bi bi-plus me-1"></i> New application(s)
                    </button>
                </header>

                {renderMainContent()}

            </div>
        </div>
    )
}

export default Dashboard