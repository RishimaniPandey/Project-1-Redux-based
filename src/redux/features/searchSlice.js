import {createSlice} from '@reduxjs/toolkit'

const searchslice=createSlice({
    name:"search",
    initialState:{
        query:'',    //user kya search krega wo yaha rhega
        activeTab:'photos',  //photo tab selected
        results:[],   //currently nothing inside array as result
        loading:false,   //No loading currently
        error:null    //No error

    },
//Now lets made the reducers to set actions...
    reducers:{
        setQuery(state, action ) {
            state.query= action.payload    //In this,when we call it by user typing then it will comes in action.payload
        },

        setActiveTab(state,action) {
             state.activeTab= action.payload 
        },
        
        setResults(state,action) {
            
             state.results= action.payload 
             state.loading=false
        },
        setLoading(state,action) {
             state.loading= true
             state.error=null
        },
        setError(state,action) {
             state.error= action.payload 
             state.loading=false
        },
        clearResults(state) {
            state.results=[]
        }

    }

})

//Now lets export all...
export const {setQuery,setActiveTab,setError,setLoading,setResults,clearResults}= searchslice.actions
export default searchslice.reducer
