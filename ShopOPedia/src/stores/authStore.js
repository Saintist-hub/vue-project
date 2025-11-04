import { defineStore } from 'pinia';
import { ref, reactive, computed } from 'vue';
import { db, auth } from '../utility/firebaseConfig'
import { collection, addDoc, getDoc, getDocs, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword, 
        signInWithEmailAndPassword,
        signOut,
        onAuthStateChanged 
    } from 'firebase/auth';
import { ROLE_ADMIN, ROLE_USER } from '@/constants/appConstants';
//import { FirebaseError } from 'firebase/app';

export const useAuthStore = defineStore("authStore", ()=>{
    const user = ref(null);
    const isLoading = ref(false);
    const error = ref(null);
    const role = ref(null);

    const initialized = ref(false);   
    const isAuthenticated = computed(() => user.value!=null)
    const isAdmin = computed(()=> role.value === ROLE_ADMIN)

    const clearUser =() => {
        user.value = null;
        role.value = null;
    }

    const initializeAuth = async() =>{
        console.log("initializeAuth")
        
        return new Promise((resolve) => {
            onAuthStateChanged(auth, async(FirebaseUser)=>{
                if(FirebaseUser){
                    user.value = FirebaseUser;
                    await fetchUserRole(FirebaseUser.uid);
                    //console.log(await fetchUserRole(FirebaseUser.uid));
                    initialized.value = true;
                }
                else{
                    clearUser();
                }
                resolve()
            });
        })
    }

    const signUpUser = async(email, password) => {
        isLoading.value = true;
        try{
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);

            await setDoc(doc(db,'users', userCredentials.user.uid),{
                email:userCredentials.user.email,
                role: ROLE_USER,
                createdAt: new Date(),
            })
            user.role = null;
            user.value = null;
            error.value = null;
        }
        catch(err){
            error.value = err.message; 
            console.log("ERROR:", error)       
            throw err
        }

        finally{
            isLoading.value = false;
        }
    }

    const signInUser = async(email, password) => {
        isLoading.value = true;
        try{
            const userCredentials = await signInWithEmailAndPassword(auth, email, password);    
            user.value = userCredentials.user;
            error.value = null;
        }
        catch(err){
            error.value = err.message; 
            console.log("ERROR:", error)       
            throw err
        }
        finally{
            isLoading.value = false;
        }
    }

    const signOutUser = async(email, password) => {
        isLoading.value = true;
        try{
            await signOut(auth);
            clearUser();
            error.value = null;
        }
        catch(err){
            error.value = err.message; 
            console.log("ERROR:", error)       
            throw err
        }
        finally{
            isLoading.value = false;
        }
    }

    const fetchUserRole = async(uid) =>{
        const userDocRef = doc(db, 'users', uid);
        const userDoc = await getDoc(userDocRef);
        role.value = userDoc.exists() ? userDoc.data().role : "";
        //console.log("ROLE:", role)
        return role;
    }

    return{
        //state
        user,
        role,
        error,
        isLoading,
        initialized,

        //getters
        isAdmin,
        isAuthenticated,

        //action
        signUpUser,
        signInUser,
        signOutUser,
        initializeAuth
    }
});