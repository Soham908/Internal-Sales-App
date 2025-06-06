import { Button, Modal } from "@mantine/core";
import "./BrandShowcase.css";
import { Carousel } from "@mantine/carousel";
import { useEffect, useState } from "react";

interface Brand {
  name: string;
  description: string;
  logo: string;
}

const brands: Brand[] = new Array(5).fill({
  name: "Aditya Birla Capital",
  description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. of the printing and typesetting industry.",
  logo: "https://placehold.co/100",
});

export default function BrandShowcase() {
  return (
    <section className="brand-section" id="brands">
      <h2 className="brand-heading">Brands</h2>
      <div className="brand-container">
        <div className="brand-column left">
          {brands.slice(0, 2).map((brand, idx) => (
            <BrandCard key={idx} brand={brand} />
          ))}
        </div>
        <div className="brand-preview">
          <img className="brand-preview img-center" src="https://picsum.photos/800" alt="Preview" />
          {brands.slice(2, 3).map((brand, idx) => (
            <BrandCard key={idx} brand={brand} />
          ))}
        </div>
        <div className="brand-column right">
          {brands.slice(3).map((brand, idx) => (
            <BrandCard key={idx} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const [images, setImages] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

    const handleImageClick = () => {
    setIsModalOpen(true);
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };
  useEffect(() => {
    // Fetch 17 random images for the grid
    const fetchImages = async () => {
      const imageUrls = await Promise.all(
        new Array(5).fill(null).map(() =>
          fetch('https://picsum.photos/200')  // Get a random image of size 200x200
            .then((response) => response.url) // Get image URL from the response
        )
      );
      setImages(imageUrls);
    };

    fetchImages();
  }, []);

  return (
    <div className="brand-card">
      <div className="brand-info">
        <img src={"https://avatar.iran.liara.run/public/20"} alt={brand.name} className="brand-logo" />
        <div>
          <h4>{brand.name}</h4>
          <p>{brand.description}</p>
          <Button style={{ backgroundColor: '#c32f1f' }} onClick={handleImageClick}>Explore →</Button>
        </div>
      </div>

      <Modal
        opened={isModalOpen}
        onClose={closeModal}
        size="lg"
        centered
        withCloseButton
      >
        <Carousel
          withIndicators
          slideSize="100%"
          height={500}
          styles={{ control: { backgroundColor: '#fff' } }}
        >
          {images.map((img, idx) => (
            <Carousel.Slide key={idx}>
              <img
                src={img}
                alt={`Slide ${idx}`}
                style={{ width: '100%', borderRadius: '8px' }}
              />
            </Carousel.Slide>
          ))}
        </Carousel>
      </Modal>
    </div>
  );
}
