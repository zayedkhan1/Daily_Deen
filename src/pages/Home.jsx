
import DailyAyat from "../components/DailyAyat";
import Goals from "../components/Goals";
import Hadis from "../components/Hadis";
import Hero from "../components/Hero";
import JikirCounter from "../components/JikirCounter";
import PrayerTime from "../components/PrayerTime";
import QuickActions from "../components/QuickActions";

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <PrayerTime></PrayerTime>
            <DailyAyat></DailyAyat>
            <JikirCounter></JikirCounter>
            <Goals></Goals>
            <Hadis></Hadis>
            <QuickActions></QuickActions>
        </div>
    );
};

export default Home;