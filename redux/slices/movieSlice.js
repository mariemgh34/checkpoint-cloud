import axios from 'axios'
import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"

export const getAllMovies = createAsyncThunk('/getMovies',async(_,{rejectWithValue})=>{
    try {
        const res= await axios.get("http://localhost:4000/api/v1/movies")
        return res.data.movies
    } catch (error) {
                console.log("helo2")
        rejectWithValue(error.response.data.msg)
    }
})

export const postMovie = createAsyncThunk('/postMovie',async(data,{rejectWithValue,dispatch})=>{
    try {
        const res= await axios.post("http://localhost:4000/api/v1/movies/newMovie",data)
        dispatch(getAllMovies())
        return null
    } catch (error) {
        console.log("helo2")
        rejectWithValue(error.response.data.msg)
    }
})

const MovieSlice =createSlice({
    name:"movies",
    initialState:{
        movies:[],
        isLoading:false,
        error:null
    },
    extraReducers:(builder)=>{
        builder.addCase(getAllMovies.pending,(state,action)=>{
            state.isLoading =true
            state.error =null
        }),
        builder.addCase(getAllMovies.rejected,(state,action)=>{
            state.isLoading =false
            state.error =action.payload
        }),
        builder.addCase(getAllMovies.fulfilled,(state,action)=>{
            state.isLoading =false
            state.error =null
            state.movies = action.payload
        }),
        builder.addCase(postMovie.pending,(state,action)=>{
            state.isLoading =true
            state.error =null
        }),
        builder.addCase(postMovie.rejected,(state,action)=>{
            state.isLoading =false
            state.error =action.payload
        }),
        builder.addCase(postMovie.fulfilled,(state,action)=>{
            state.isLoading =false
            state.error =null
        })

    }
})

export default MovieSlice.reducer