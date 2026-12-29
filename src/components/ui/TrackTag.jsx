import { tracks } from "../../data/tracks";

const TrackTag = ({ track }) => (
  <span className="track-tag" data-track={track}>{tracks[track]}</span>
);

export default TrackTag;
