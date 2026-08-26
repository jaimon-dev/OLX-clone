import { createContext, useEffect } from 'react';
import { Firebase } from '../Firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { useState } from 'react';
import { auth } from '../Firebase/config';
export const FirebaseContext = createContext(null);

export const FirebaseProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unSubscrinbe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        })

        return () => unSubscrinbe()
    }, [])

    return (
        <FirebaseContext.Provider value={{user,loading}}>
            {children}
        </FirebaseContext.Provider >
    )
} 