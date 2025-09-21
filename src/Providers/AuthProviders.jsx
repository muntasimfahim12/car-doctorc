/* eslint-disable react-refresh/only-export-components */
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import app from "../firebase/firebase.config";

export const AuthContext = createContext();
const auth = getAuth(app)

    


const AuthProviders = ({children}) => {

    const [users, setUsers] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    useEffect(() =>{
       const unSubscribe =  onAuthStateChanged(auth, currentUser =>{
            setUsers(currentUser);
            console.log('current user', currentUser);
            setLoading(false);
        });
        return () =>{
            return unSubscribe();
        }
    }, [])

    const authInfo = {
        users,
        loading,
        createUser


    }


    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProviders;