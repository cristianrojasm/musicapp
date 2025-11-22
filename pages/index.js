import { useState, useEffect } from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import SongCard from '../components/SongCard';

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Cargar favoritos desde localStorage
  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(fav);
  }, []);

  const buscarCanciones = async (query) => {
    const API_KEY = process.env.NEXT_PUBLIC_LASTFM_API_KEY;
    const res = await fetch(`https://ws.audioscrobbler.com/2.0/?method=track.search&track=${query}&api_key=${API_KEY}&format=json`);
    const data = await res.json();
    setSongs(data.results.trackmatches.track);
  };

  const toggleFavorite = (song) => {
    let updated = [...favorites];
    const exists = favorites.find(f => f.name === song.name && f.artist === song.artist);
    if (exists) {
      updated = favorites.filter(f => !(f.name === song.name && f.artist === song.artist));
    } else {
      updated.push(song);
    }
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  return (
    <div className="music-container">
      <Header />
      <SearchBar onSearch={buscarCanciones} />
      <h2>Canciones</h2>
      <div className="songs-list">
        {songs.map((song, index) => (
          <SongCard key={index} song={song} toggleFavorite={toggleFavorite} favorites={favorites} />
        ))}
      </div>
      <h2>Favoritos</h2>
      <div className="songs-list">
        {favorites.map((song, index) => (
          <SongCard key={index} song={song} toggleFavorite={toggleFavorite} favorites={favorites} />
        ))}
      </div>
    </div>
  );
}
