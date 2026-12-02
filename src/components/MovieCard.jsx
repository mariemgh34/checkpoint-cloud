import React from 'react'

export const MovieCard = ({movie}) => {
  return (
    <div>
        <h2>Title:{movie.title}</h2>
        <h2>Description:{movie.description}</h2>
    </div>
  )
}
