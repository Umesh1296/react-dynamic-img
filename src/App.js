import React from 'react';
import './App.css';

// Image data array
const imageData = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    title: 'Mountain Landscape',
    description: 'Breathtaking view of snow-capped mountain peaks at sunrise'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    title: 'Forest Path',
    description: 'Serene woodland trail surrounded by lush greenery'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    title: 'Sunset Over Water',
    description: 'Golden hour reflection on a tranquil lake surface'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    title: 'Desert Dunes',
    description: 'Vast expanse of rolling sand dunes under clear skies'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff',
    title: 'Coastal Cliffs',
    description: 'Dramatic rocky coastline meeting the azure ocean'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
    title: 'Autumn Valley',
    description: 'Fall foliage painting the landscape in warm colors'
  }
];

// Reusable Image Card Component
const ImageCard = ({ url, title, description }) => {
  return (
    <div className="image-card">
      <div className="image-container">
        <img src={url} alt={title} loading="lazy" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

// Main Gallery Component
const ImageGallery = () => {
  return (
    <>
      <header className="gallery-header">
        <h1>Dynamic Image Gallery</h1>
        <p>Explore our curated collection of stunning landscapes</p>
      </header>
      
      <main className="gallery-container">
        <div className="gallery-grid">
          {imageData.map((image) => (
            <ImageCard
              key={image.id}
              url={image.url}
              title={image.title}
              description={image.description}
            />
          ))}
        </div>
      </main>
    </>
  );
};

// Main App Component
function App() {
  return (
    <div className="app">
      <ImageGallery />
    </div>
  );
}

export default App;
