import React from 'react';
import './HeaderArea.css';
import{Link} from 'react-router-dom';
import f4 from "../assets/f4.jpg.jpeg";
import komal from "../assets/komal.jpg.jpeg";
import {AiOutlineSearch,AiFillHome,AiOutlineWallet} from 'react-icons/ai';
import{MdOndemandVideo} from 'react-icons/md';
import{FaRegFlag,FaUsers,FaPlusCircle,FaFacebookMessenger,FaBell} from 'react-icons/fa';
import MainArea from "../MainArea/MainArea.jsx";
function HeaderArea(){
    return(
        <div className='HomePage'>
            <div className="header">
                <div className="first-header">
                    <div className="logo">
                       <img src={f4}  alt="facebook logo" style={{padding:"1rem",height:"50px",position:"absolute",top:"0px",left:"0px"}}/>
                    </div>
                    <div className="Search">
                    <AiOutlineSearch style={{height:"4rem"}}/>
                        <input placeholder="Search Facebook" type="Search"/>
                    </div>
                </div>
                <div className="middle-header">
                    <div className="Icon">
                        <AiFillHome fontsize="2.5rem" color="#1877F2"/>

                    </div>
                    <div className="Icon">
                        <FaRegFlag fontsize="2.3rem" />

                    </div>
                    <div className="Icon">
                        <MdOndemandVideo fontsize="2.3rem" />

                    </div>
                    <div className="Icon">
                        < FaUsers fontsize="2.3rem" />

                    </div>
                    <div className="Icon">
                        <AiOutlineWallet fontsize="2.3rem" />

                    </div>
                </div>
                <div className="third-header">
                    <div className="Plus">
                      <FaPlusCircle fontsize="2.3rem"/>   
                    </div>
                     <div className="Plus">
                      < FaFacebookMessenger fontsize="2.3rem"/>   
                    </div>
                     <div className="Plus">
                      <FaBell fontsize="2.3rem"/>   
                    </div>
                    <div className="Pluss">
                        <img src={komal} style={{height:"40px"}}/>
                    </div>
                </div>

            </div>
            <MainArea/>
        </div>
    )
}
export default HeaderArea;