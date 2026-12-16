import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";

function MainLayout({ children }) {
  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="min-h-[60vh]">{children}</main>

      <Footer />
    </>
  );
}

export default MainLayout;
