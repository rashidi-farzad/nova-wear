import { Link } from "react-router";
import { SearchX } from "lucide-react";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

function NotFoundPage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <SearchX size={52} className="mb-5 text-muted" />

      <h1 className="text-7xl font-black text-brand">404</h1>

      <h2 className="mt-4 text-xl font-bold">صفحه موردنظر پیدا نشد!</h2>

      <p className="mt-3 text-sm leading-7 text-muted">
        ممکن است آدرس واردشده اشتباه باشد یا این صفحه حذف شده باشد.
      </p>

      <Link to="/" className="mt-7">
        <Button>بازگشت به صفحه اصلی</Button>
      </Link>
    </Container>
  );
}

export default NotFoundPage;
