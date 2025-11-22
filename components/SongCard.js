export default function SongCard({ song, toggleFavorite, favorites }) {
  const isFav = favorites?.some(f => f.name === song.name && f.artist === song.artist);

  return (
    <div className={`song-card ${isFav ? 'fav' : ''}`} onClick={() => toggleFavorite && toggleFavorite(song)}>
      <h3>{song.name || song.title}</h3>
      <p>Artista: {song.artist}</p>
      <p>Álbum: {song.album || 'Desconocido'}</p>
      {toggleFavorite && <span>{isFav ? '★ Favorito' : '☆ Agregar a Favoritos'}</span>}
    </div>
  );
}
