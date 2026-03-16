import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const AppShell = ({ children, activePage, onNavigate }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ flex: 1, display: 'flex', position: 'relative' }}>
                <Sidebar activePage={activePage} onNavigate={onNavigate} />
                <main style={{
                    flex: 1,
                    marginLeft: '300px',
                    marginTop: '100px',
                    padding: '0 40px 40px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '40px',
                    maxWidth: '1200px',
                    zIndex: 1
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AppShell;
