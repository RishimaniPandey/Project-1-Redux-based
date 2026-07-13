//We we write the code through which we can fetch the api with help of axios.
import axios from 'axios'

const UNSPLASH_KEY=import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY=import.meta.env.VITE_PEXELS_KEY
//From App.jsx, we Pass cat and then in frtchPhotos fn we get it as query with no of pages and photos per pages.
export async function fetchPhotos(query,page=1,per_page=20) {
   const Res=  await  axios.get('https://api.unsplash.com/search/photos',

      //Here after fetching the data through axios, we pass two obj parameters in which we call the retrieved queries...
      //And In headers, we Pass Authorization as client id and API,s Id...
      {
         params:{query,page,per_page},
         headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
      }
   )
   return Res.data
}
//lets go for video fetching
export async function fetchVideo(query,page=1,per_page=10) {
   const Res=  await  axios.get('https://api.pexels.com/videos/search',
//Here we need to change search api for video
      //Here after fetching the data through axios, we pass two obj parameters in which we call the retrieved queries...
      //And In headers, we Pass Authorization as client id and API,s Id...
      {
         params:{query,page,per_page},
         headers:{Authorization:`Client-ID ${PEXELS_KEY}`}
      }
   )
   return Res.data
}