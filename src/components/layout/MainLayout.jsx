import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";

function MainLayout({ children }) {
  return (
    <>
      <AnnouncementBar />
      <Header />

      {children}

      <Footer />
    </>
  );
}

export default MainLayout;
