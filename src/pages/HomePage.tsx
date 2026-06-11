import MainLayout from "../layouts/MainLayout";
import Header from "../components/common/Header";
import SearchBar from "../components/common/SearchBar";

export default function HomePage() {
  return (
    <MainLayout>
      <Header />
      <SearchBar />
      
    </MainLayout>
  );
}