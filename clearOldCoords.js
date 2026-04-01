import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";

// The project firebase config from lib/firebase.ts
const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY || "AIzaSyCXwQ_...",
    authDomain: "clean-madurai-app.firebaseapp.com",
    projectId: "clean-madurai-app",
    storageBucket: "clean-madurai-app.firebasestorage.app",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function clearOldData() {
    console.log("Clearing complaints...");
    const complaintsSnap = await getDocs(collection(db, "complaints"));
    for (const d of complaintsSnap.docs) {
        const data = d.data();
        if (data.location?.lat === 9.9252 && data.location?.lng === 78.1198) {
            console.log(`Deleting hardcoded complaint: ${d.id}`);
            await deleteDoc(doc(db, "complaints", d.id));
        }
    }

    console.log("Clearing dead animal complaints...");
    const deadAnimalsSnap = await getDocs(collection(db, "dead_animal_complaints"));
    for (const d of deadAnimalsSnap.docs) {
        const data = d.data();
        if (data.location?.lat === 9.9252 && data.location?.lng === 78.1198) {
            console.log(`Deleting hardcoded dead animal complaint: ${d.id}`);
            await deleteDoc(doc(db, "dead_animal_complaints", d.id));
        }
    }
    console.log("Done clearing old hardcoded coordinates!");
}

clearOldData().catch(console.error);
