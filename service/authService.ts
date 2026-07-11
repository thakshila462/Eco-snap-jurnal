import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth"
import{auth,db} from "./firebase"
import { doc, setDoc } from "firebase/firestore"

export const register = async (
    fullname:string,
    email:string,
    password:string,
    role:string
) => {
    //auth service
    const userCred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(userCred.user, { displayName: fullname })
 
    //database service(firestore)

    const userId =userCred.user.uid
    const docRef =doc(db,"users",userId)
    setDoc(docRef,{
        name:fullname,
        email,
        role:role,
        createAt: new Date()
    })
    return userCred.user
}

export const login= async(email:string,password:string)=>{
        return await signInWithEmailAndPassword(auth,email,password)
    }

export const logOut=async()=>{
    return await signOut(auth)
}
