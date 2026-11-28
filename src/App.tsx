import "./App.css";
import GitHubProfile from "./components/github-profile/GitHubProfile";
// Previous design, kept for easy switching:
// import SpotifyPortfolio from "./components/spotify-portfolio/SpotifyPortfolio";

function App() {
  return (
    <div className="App">
      <GitHubProfile />
    </div>
  );
}

export default App;
