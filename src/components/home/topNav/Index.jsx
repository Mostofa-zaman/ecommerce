import Container from "../../commonComponent/Container";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaRedditAlien,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const topNav = [
  { id: 1, icon: FaTwitter },
  { id: 2, icon: FaFacebookF },
  { id: 3, icon: FaPinterestP },
  { id: 4, icon: FaRedditAlien },
  { id: 5, icon: FaYoutube },
  { id: 6, icon: FaInstagram },
];

const TopNav = () => {
  return (
    <section className="bg-secondary_700">
      <Container>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-y-2 py-2">

          <h2 className="text-white text-xs sm:text-sm md:text-base text-center sm:text-left">
            Welcome to Clicon online eCommerce store.
          </h2>

          <div className="flex items-center gap-x-3 flex-wrap justify-center sm:justify-end">
            <h2 className="text-white text-xs sm:text-sm">
              Follow us:
            </h2>

            <div className="flex gap-x-2">
              {topNav.map((item) => {
                const Icon = item.icon;
                return (
                  <span key={item.id} aria-hidden="true">
                  <Icon size={16} color="#fff" />
                  </span>
                );
              })}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default TopNav;