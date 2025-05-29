import { decode } from 'base64-arraybuffer';
global.atob = (data: string) => decode(data).toString();

// import { initializeApp, getApp, getApps } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  uploadBytes,
  getDownloadURL,
  // listAll,
} from "firebase/storage";
import { storage } from "@/lib/firebase";

// export const uploadToFirebase = async (uri: string, name: string) => {
//   console.log("upload started");
//   const fetchResponse = await fetch(uri);
//   const theBlob = await fetchResponse.blob();
//   console.log("the blob", theBlob);

//   const storageRef = ref(getStorage(), `images/${name}`);
//   console.log("uploading image");

//   return await uploadBytesResumable(storageRef, theBlob).then(
//     async () => {
//         // bytes.close();
//       return await getDownloadURL(storageRef);
//     }
//   );
// };


export const uploadToFirebase = async (uri: string, name: string): Promise<string> => {
  try {
    console.log("Upload started");

    const response = await fetch(uri);
    const blob = await response.blob();
    console.log("Blob fetched:", blob);

    const storage = getStorage(); // ensure firebase is initialized
    const storageRef = ref(storage, `images/${name}`);
    console.log("Uploading image...");

    const uploadTask = uploadBytesResumable(storageRef, blob);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        null,
        (error) => {
          console.error("Upload failed:", error);
          reject(error);
        },
        async () => {
          const downloadURL = await getDownloadURL(storageRef);
          console.log("Upload successful, URL:", downloadURL);
          resolve(downloadURL);
        }
      );
    });
  } catch (error) {
    console.error("Error in uploadToFirebase:", error);
    throw error;
  }
};


// Convert image URI to blob
const uploadImageAsync = async (uri: string) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();

    const filename = uri.substring(uri.lastIndexOf("/") + 1);
    const storageRef = ref(storage, `uploads/${filename}`);

    const snapshot = await uploadBytes(storageRef, blob);
    const downloadURL = await getDownloadURL(snapshot.ref);

    console.log("Uploaded image URL:", downloadURL);

    // Optionally save downloadURL to Firestore here

    return downloadURL;
  } catch (error) {
    console.error("Upload failed:", error);
  }
}; 

// const uploadTask = uploadBytesResumable(storageRef, theBlob);

// // Listen for state changes, errors, and completion of the upload.
// uploadTask.on('state_changed',(snapshot) => {
//     // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
//     const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
//     console.log('Upload is ' + progress + '% done');
//     switch (snapshot.state) {
//         case 'paused':
//             console.log('Upload is paused');
//         break;
//         case 'running':
//             console.log('Upload is running');
//         break;
//     }
// },
// (error) => {
//     // A full list of error codes is available at
//     // https://firebase.google.com/docs/storage/web/handle-errors
//     switch (error.code) {
//         case 'storage/unauthorized':
//             console.log("User doesn't have permission to access the object");
//         break;
//         case 'storage/canceled':
//             console.log("User canceled the upload");
//         break;
//         case 'storage/unknown':
//             console.log("Unknown error occurred, inspect error.serverResponse");
//         break;
//     }
// },
// () => {
//     // Upload completed successfully, now we can get the download URL
//     getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
//         console.log('File available at', downloadURL);
//         //perform your task
//         return downloadURL
//     });
// });

// };
