import { useState, useEffect } from "react";
import "./ImageShowcaseGrid.css";
import { Modal } from "@mantine/core";
import { Carousel } from "@mantine/carousel";

const ImageShowcaseGrid = ({ title, sectionId, imageAlign }: {title: string, sectionId: string, imageAlign: string}) => {
  const [images, setImages] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      const imageUrls = await Promise.all(
        new Array(17).fill(null).map(() =>
          fetch('https://picsum.photos/400')
            .then((response) => response.url)
        )
      );
      setImages(imageUrls);
    };

    fetchImages();
  }, []);

  const handleImageClick = (src: any) => {
    setModalImage(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage("");
  };

  return (
    <section className="digital-section" id={sectionId}>
      <h3>{title}</h3>
      <div className="digital-grid">
        <div className={"grid-item large " + imageAlign}>
          <img
            src="https://picsum.photos/800"
            alt="Featured"
            onClick={() => handleImageClick("https://picsum.photos/800")}
          />
        </div>
        {images.map((image, i) => (
          <div className="grid-item small" key={i}>
            <img
              src={image}
              alt={`Tile ${i + 1}`}
              onClick={() => handleImageClick(i)}
            />
          </div>
        ))}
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
          initialSlide={parseInt(modalImage)}
          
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

    </section>
  );
}

export default ImageShowcaseGrid