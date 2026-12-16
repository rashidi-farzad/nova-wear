import { Camera, Send, Phone, Mail } from "lucide-react";

import Container from "../ui/Container";

const footerLinks = [
  {
    title: "دسترسی سریع",
    links: [
      { title: "صفحه اصلی", href: "/" },
      { title: "محصولات زنانه", href: "/women" },
      { title: "محصولات مردانه", href: "/men" },
      { title: "جدیدترین محصولات", href: "/new-arrivals" },
    ],
  },
  {
    title: "راهنمای خرید",
    links: [
      { title: "نحوه ثبت سفارش", href: "/guide" },
      { title: "روش‌های ارسال", href: "/shipping" },
      { title: "شرایط بازگشت کالا", href: "/returns" },
      { title: "سوالات متداول", href: "/faq" },
    ],
  },
];

function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-white">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-black tracking-tight">
              NOVA<span className="font-light">WEAR</span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              انتخابی متفاوت برای استایل روزمره شما. تجربه خرید آسان و مطمئن
              پوشاک زنانه و مردانه.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="#instagram"
                aria-label="اینستاگرام"
                className="rounded-full bg-cream p-2.5 transition hover:bg-cream-dark"
              >
                <Camera size={18} />
              </a>

              <a
                href="#telegram"
                aria-label="تلگرام"
                className="rounded-full bg-cream p-2.5 transition hover:bg-cream-dark"
              >
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 font-bold">{group.title}</h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition hover:text-brand"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-bold">ارتباط با ما</h3>

            <div className="space-y-4 text-sm text-muted">
              <div className="flex items-center gap-3">
                <Phone size={17} />
                <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={17} />
                <span>info@novawear.ir</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border py-5 text-center text-xs text-muted">
          تمامی حقوق این وب‌سایت محفوظ است.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
