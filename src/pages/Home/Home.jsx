import HeroSection from '../../Components/HeroSection/HeroSection';
import AboutSection from '../../Components/Sections/About';
import ChambersInfo from '../../Components/Sections/ChambersInfo';
import GuidanceSection from '../../Components/Sections/Guidance';
import Newsletter from '../../Components/Sections/Newsletter';
import ServicesHighlights from '../../Components/Sections/ServicesHighlights';
import SuccessStories from '../../Components/Sections/SuccessStories';
import WhyChooseMe from '../../Components/Sections/WhyChooseMe';

const Home = () => {
  return (
    <div>
      <div className="">
        <HeroSection></HeroSection>
      </div>
      <AboutSection />
      <ServicesHighlights />
      <GuidanceSection></GuidanceSection>
      <WhyChooseMe />
      <SuccessStories />
      <ChambersInfo />
      <Newsletter />
    </div>
  );
};

export default Home;
