type track = {
  artistName: string;
  artworkUrl100: string;
};

type SongresultProps = {
  songArray: track[];
};

export default function Songresult({ songArray }: SongresultProps) {
  return (
    <>
      <p>{songArray.length}件</p>
    </>
  );
}
