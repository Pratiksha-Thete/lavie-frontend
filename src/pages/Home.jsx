
import HeroBanner from "../components/HeroBanner";
import ShopByCategory from "../components/ShopByCategory";
import BestSellers from "../components/BestSellers";
import VideoProducts from "../components/VideoProducts";
import PictureSwap from "../components/PictureSwap";
import Spotlight from "../components/Spotlight";
import FeaturedOn from "../components/FeaturedOn";
function Home() {
  return (
    <>
      <HeroBanner />
      <ShopByCategory />
      <BestSellers />
      <VideoProducts />
      <PictureSwap />
      <Spotlight />
      <FeaturedOn />
    </>
  );
}

export default Home;
