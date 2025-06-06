// HeroSection.jsx or .tsx
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">Lorem Ipsum is simply</h1>
        <p className="hero-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer
        </p>
        <button className="hero-button">View Projects</button>
      </div>
      <div className="hero-right">
        <video
          className="hero-video"
          src={`${import.meta.env.BASE_URL}Showreel_BFSI_show_reel.mp4`}
          poster={`${import.meta.env.BASE_URL}thumbnail.png`}
          controls
        />
      </div>
    </section>
  );
}
