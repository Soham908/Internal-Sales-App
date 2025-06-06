// BrandsBox.tsx

import { useState } from 'react';
import { Modal, Container } from '@mantine/core';
import { Carousel } from '@mantine/carousel';

interface Brand {
  name: string;
  logo: string;
  images: string[];
}

const brands: Brand[] = [
  {
    name: 'Aditya Birla Capital',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-06.png',
    images: ['https://picsum.photos/200', 'https://picsum.photos/201', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'HDFC Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-03.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Kotak Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-01.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Central Bank of India',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-11.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'ICICI Bank',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-09.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Aditya Birla Capital',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/BSFI-Logos-07.png',
    images: ['https://picsum.photos/200', 'https://picsum.photos/201', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'HDFC Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-20Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Kotak Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-16Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Kangaroo Kids',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-15Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'ICICI Bank',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-14Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Aditya Birla Capital',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-12Hospitality_logos.png',
    images: ['https://picsum.photos/200', 'https://picsum.photos/201', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'HDFC Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-9Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Kotak Life',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-11Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'Kangaroo Kids',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-13Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  {
    name: 'ICICI Bank',
    logo: 'https://thezeist.com/wp-content/uploads/2024/03/Asset-10Hospitality_logos.png',
    images: ['https://picsum.photos/203', 'https://picsum.photos/204', 'https://picsum.photos/208', 'https://picsum.photos/205'],
  },
  // ... Add 13 more brands
];

const BrandsBox = () => {
  const [selectedBrandIndex, setSelectedBrandIndex] = useState<number | null>(null);

  const openBrandModal = (index: number) => {
    setSelectedBrandIndex(index);
  };

  const closeModal = () => {
    setSelectedBrandIndex(null);
  };

  const selectedBrand = selectedBrandIndex !== null ? brands[selectedBrandIndex] : null;

  return (
    <div style={{ paddingTop: '12vh' }}>
      <h2 className="brand-heading">Brands We Serve</h2>
      <Container
        fluid
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: '24px',
          paddingLeft: 0,
          paddingRight: 0,
          boxSizing: 'border-box',
        }}
      >
        {brands.map((brand, idx) => (
          <div
            key={idx}
            onClick={() => openBrandModal(idx)}
            style={{
              cursor: 'pointer',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <div
              style={{

                padding: '12px',
                borderRadius: '8px',
                backgroundColor: '#f9f9f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>
            {/* <Text size="md" mt="sm" fw='bold'>
              {brand.name}
            </Text> */}
          </div>
        ))}
      </Container>

      {/* Modal with Carousel */}
      <Modal
        opened={selectedBrandIndex !== null}
        onClose={closeModal}
        size="lg"
        centered
        withCloseButton
        title={selectedBrand?.name}
      >
        {selectedBrand && (
          <Carousel
            withIndicators
            slideSize="100%"
            height={500}
            styles={{ control: { backgroundColor: '#fff' } }}
            initialSlide={0}
          >
            {selectedBrand.images.map((img, idx) => (
              <Carousel.Slide key={idx}>
                <img
                  src={img}
                  alt={`Slide ${idx}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                />
              </Carousel.Slide>
            ))}
          </Carousel>
        )}
      </Modal>
    </div>
  );
};

export default BrandsBox;
