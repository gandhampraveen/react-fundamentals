import { useState } from 'react';

export const LoginCard = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(prev => !prev);
    };

    return (
        <button onClick={handleLogin}>{isLoggedIn ? "Logout" : "Login"}</button>
    );
};