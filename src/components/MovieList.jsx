import { useEffect } from "react"
import { getAllMovies } from "../../redux/slices/movieSlice"
import { useDispatch, useSelector } from "react-redux"
import { MovieCard } from "./MovieCard"

const MovieList = () => {
    const dispatch= useDispatch()
    const {movies,isLoading,error} =useSelector(state=>state.movies)
    useEffect(()=>{
        console.log("useEffect")
        dispatch(getAllMovies())
    },[])

    isLoading && <h1>Loading...</h1>
    error && <h1>Error:{error}</h1>
  return (
    <div>
      {movies?.map((movie,index)=><MovieCard key={index} movie={movie}/>)}
    </div>
  )
}
export default MovieList