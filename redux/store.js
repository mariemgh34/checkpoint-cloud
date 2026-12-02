import {configureStore} from '@reduxjs/toolkit'
import MovieSlice from './slices/movieSlice'
export default configureStore({reducer:{movies:MovieSlice}})