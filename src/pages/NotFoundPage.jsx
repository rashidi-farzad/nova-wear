import { Link } from "react-router";
import Button from "../components/ui/Button";

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-7xl font-black">404</h1>

      <p className="mt-4 text-muted">صفحه موردنظر پیدا نشد.</p>

      <Link to="/" className="mt-6">
        <Button>بازگشت به صفحه اصلی</Button>
      </Link>
    </div>
  );
}

export default NotFoundPage;
