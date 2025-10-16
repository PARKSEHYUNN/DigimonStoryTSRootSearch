// src/App.jsx

// 모듈 선언
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';

export default function App() {
    return (
        <>
            <Navbar />
            <div className="flex h-screen w-screen items-center justify-center">
                <div className="h-[100vh] w-[80vw] text-center">
                    
                    <h1 className="text-2xl font-bold">페이지 제목</h1>
                    <p>테스트123test</p>
                </div>
            </div>
        </>
    );
}