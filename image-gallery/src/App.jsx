import ImageGallery from "./components/ImageGallery";
import images from "./data/images";
import "./styles.css";

function App() {
  return (
    <main className="app">
      <ImageGallery images={images} heading="Photo Gallery" />
    </main>
  );
}

export default App;