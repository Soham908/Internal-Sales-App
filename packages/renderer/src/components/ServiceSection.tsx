import './ServiceSection.css';

const cards = [
  {
    number: "01",
    title: "Digital Marketing",
    link: "#digital-marketing",
    subtitle: "Introduction",
    image: "https://picsum.photos/200",
    date: "2017.09.28",
  },
  {
    number: "02",
    title: "Branding",
    link: "#branding",
    subtitle: "Digital Designer",
    image: "https://picsum.photos/201",
    date: "2016.11.07",
  },
  {
    number: "03",
    title: "UI/UX",
    link: "#ui-ux",
    subtitle: "Introduction",
    image: "https://picsum.photos/202",
    date: "2017.09.28",
  },
  {
    number: "04",
    title: "Website Design",
    link: "#website-design",
    subtitle: "Digital Designer",
    image: "https://picsum.photos/203",
    date: "2016.11.07",
  },
  {
    number: "05",
    title: "Experiential Marketing",
    link: "#experiential-marketing",
    subtitle: "Digital Designer",
    image: "https://picsum.photos/204",
    date: "2016.11.07",
  },
];

const ServiceSection = () => {
  const scrollToSection = (hash: string) => {
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className='brand-section' id='services'>
      <h2 className="brand-heading">Our Services</h2>
      <div className="horizontal-grid">
        {cards.map((card, index) => (
          <div key={index} className="card">
            <div className="card-number">{card.number}</div>
            <a
              href={card.link}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(card.link);
              }}
              className="card-title"
            >
              {card.title}
            </a>
            <div className="card-subtitle">{card.subtitle}</div>
            <a
              href={card.link}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(card.link);
              }}
            >
              <img src={card.image} alt={card.title} className="card-image" />
            </a>
            <div className="card-date">{card.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;
