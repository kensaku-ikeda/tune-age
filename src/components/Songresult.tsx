type track = {
  artistName: string;
  artworkUrl100: string;
  trackId: number;
};

type SongresultProps = {
  songArray: track[];
};

export default function Songresult({ songArray }: SongresultProps) {
  const artistNames = songArray.map((song) => {
    return (
      <div key={song.trackId}>
        <p>{song.artistName}</p>
        <img src={song.artworkUrl100} />
      </div>
    );
  });

  return (
    <>
      <p>{songArray.length}件</p>
      {artistNames}
    </>
  );
}
