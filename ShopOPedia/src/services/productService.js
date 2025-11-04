import { db } from "../utility/firebaseConfig";
import { collection, addDoc, getDoc, getDocs, doc, updateDoc, deleteDoc  } from 'firebase/firestore';


const productCollection = collection(db, 'products');

export default {
    async createProduct(productData){
        const docRef = await addDoc(productCollection, productData);
        console.log(productData);
        //console.log({'id': docRef.id}, ...productData);
        console.log('Final productData before Firestore:', JSON.stringify(productData, null, 2));
        return {id: docRef.id, ...productData};
    },
    async getProducts(){
        const snaphost = await getDocs(productCollection);
        return snaphost.docs.map((doc) => ({id:doc.id, ...doc.data()}));
    },
    async getProductById(productId){
        const docRef = doc(db, 'products',productId);
        const snapshot = await getDoc(docRef);
        return {
            id: snapshot.id,
            ...snapshot.data()
        }
    },
    async updateProduct(productID, productData){
        const docRef = doc(db, 'products', productID);
        const snapshot = await updateDoc(docRef, productData);   
        return {productID, ...productData}
    },
    async deleteProduct(productId){
        const docRef = doc(db,'products', productId);
        await deleteDoc(docRef);
    }
}