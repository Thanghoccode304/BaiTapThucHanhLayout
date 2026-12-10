import "./App.css";
import Header from "./components/Header";
import Banner from "./components/Banner";
import ItemList from "./components/ItemList";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <Banner />
        <ItemList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
