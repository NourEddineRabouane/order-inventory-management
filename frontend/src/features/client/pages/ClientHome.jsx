import useAuthUser from "../../auth/hooks/useAuthUser";
import CatalogueHero from "../components/catalogue/Cataloguehero";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

const ClientHome = () => {
  const { data: user } = useAuthUser();
  return (
    <div>
      <CatalogueHero />
      <ContactForm userEmail={user?.email} />
      <Footer />
    </div>
  );
};

export default ClientHome;
