import { Injectable, signal } from "@angular/core";
import { Auth, createUserWithEmailAndPassword, getAuth,
    UserCredential, signInWithEmailAndPassword, User, onAuthStateChanged,
    signOut } from "firebase/auth";
import { Firestore, getFirestore, doc, getDoc } from "firebase/firestore";

@Injectable({
    providedIn: 'root'
})

export class AuthService{
    private auth: Auth = getAuth();
    private db: Firestore = getFirestore();
    readonly currentUser = signal<User | null>(null);

    constructor(){
        onAuthStateChanged(this.auth, (user) => {
            this.currentUser.set(user);
        });
    }

    register(email:string, password:string): Promise<UserCredential>{
        return createUserWithEmailAndPassword(
            this.auth, email, password
        );
    }

    login(email:string, password:string): Promise<UserCredential>{
        return signInWithEmailAndPassword(
            this.auth, email, password
        );
    }

    logout(): Promise<void>{
        return signOut(this.auth);
    }

    async isAdmin(): Promise<boolean>{
        await this.auth.authStateReady();

        const user = this.auth.currentUser;

        if(!user){
            return false;
        }

        const roleDocument = await getDoc(
            doc(this.db, 'users', user.uid)
        );

        return (
            roleDocument.exists() && roleDocument.data()['role'] === 'admin'
        );
    }
}