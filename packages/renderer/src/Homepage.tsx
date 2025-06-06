import BrandsBox from "./components/BrandsSection"
import HeroSection from "./components/HeroSection"
import DigitalGrid from "./components/ImageShowcaseGrid"
import FAQSection from "./components/FAQSection"
import ServiceSection from "./components/ServiceSection"

const Homepage = () => {

    const showServiceGrid = [
        { title: "Digital Marketing", sectionId: "digital-marketing", imageAlign: 'left' },
        { title: "Branding", sectionId: "branding", imageAlign: 'right' },
        { title: "UI/UX", sectionId: "ui-ux", imageAlign: 'left' },
        { title: "Website Design", sectionId: "website-design", imageAlign: 'right' },
        { title: "Experiential Marketing", sectionId: "experiential-marketing", imageAlign: 'left' },
    ]

    return (
        <section style={{ display: 'flex', flexDirection: 'column' }}>
            <HeroSection />
            <ServiceSection />
            <BrandsBox />
            {
                showServiceGrid.map((value, index) => (
                    <DigitalGrid key={index} title={value.title} sectionId={value.sectionId} imageAlign={value.imageAlign} />
                ))
            }

            <FAQSection />
            <div style={{ height: 200 }}>
                <p></p>
            </div>
        </section>
    )
}

export default Homepage