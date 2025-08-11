import React, { useEffect, useState } from "react";
import Axios from "../../axios/axios";
import { imageUrl, baseUrl, API_KEY } from "../../constants/constants";
// import close from "./red-x.svg";
import "./RowPost.css";
import ShowTrailer from "../ShowTrailer/ShowTrailer";
function RowPost({ title, isSmall, api }) {
  const [movies, setMovies] = useState([]);
  const [videoKey, setVideoKey] = useState();
  useEffect(() => {
    Axios.get(api)
      .then((response) => {
        setMovies(response.data.results);
      })
      .catch((err) => {
        alert("Network Error");
      });
  }, [api]);
  const handleMovieClick = (item) => {
    Axios.get(`${baseUrl}/movie/${item.id}/videos?api_key=${API_KEY}`)
      .then((response) => {
        const videoData = response.data.results[0];
        if (videoData) {
          setVideoKey(videoData.key);
        } else {
          alert("Video not found. Please choose another movie.");
        }
      })
      .catch(() => {
        alert("Video not found. Please choose another movie.");
      });
  };
  const display = movies.map((item, index) => {
    return (
      <img
        key={index}
        onClick={() => handleMovieClick(item)}
        className={isSmall ? "small-poster" : "poster"}
        src={item.backdrop_path ? imageUrl + item.backdrop_path : "fallback-image.jpg"} 
        alt={item.title || "Movie Poster"}
      />
    );
  });
  const handleShow = (e) => {
    e.stopPropagation();
    setVideoKey(undefined);
  };
  return (
    <>
      <div className="row">
        <h2>{title}</h2>
        <div className="posters">
          {movies && display}
        </div>
        <div
          className={videoKey ? "close-icon" : "hide-icon"}
          onClick={handleShow} 
        >
          <img src="https://raw.githubusercontent.com/sijeeshmiziha/netflix/3e9ede263f9de5f347c0520b55ce6a55bcdcd60a/src/Components/RowPost/red-x.svg"  alt="close" />
        </div>
      </div>
      <div className="show-container">
        {videoKey && <ShowTrailer videoKey={videoKey} />}
      </div>
    </>
  );
}
export default RowPost;
