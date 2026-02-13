
import { initializeApp } from "firebase/app";
import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut } from "firebase/auth";
import { getFirestore,addDoc,collection } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBayvmCJHfmdNUHcEJt0qJLefYEmhnvxqU",
  authDomain: "netflix-clone-fd4d5.firebaseapp.com",
  projectId: "netflix-clone-fd4d5",
  storageBucket: "netflix-clone-fd4d5.firebasestorage.app",
  messagingSenderId: "479059765036",
  appId: "1:479059765036:web:7113e478139b803c4e6e89"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const db=getFirestore(app)
const signup=async (name,email,password) => {
    try {
        const response=await createUserWithEmailAndPassword(auth,email,password)
        const user=response.user
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            email,
            authProvider:"local",
        })
    } catch (error) {
        console.error(error)     
    }   
}
const login=async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password)
        console.log('user logged In')
        
    } catch (error) {
        console.error(error)       
    }
}
const logout=async  ()=>{
    try {
        await signOut(auth)
        console.log('User has been sign  out')
        
    } catch (error) {
        console.error(error)       
    }    
}
export {auth,db,signup,login,logout}
