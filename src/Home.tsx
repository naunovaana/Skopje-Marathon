import Hero from "./components/Hero";
import Program from "./components/Program";
import Faq from "./components/Faq";

type Props = {};

const Home = (props: Props) => {
  return (
    <div>
      <Hero />
      <Program />
      <Faq />
    </div>
  );
};

export default Home;
