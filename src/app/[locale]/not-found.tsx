import Link from 'next/link';

export default function NotFound() {
  return <section className="container page-intro empty-state"><span className="eyebrow">404</span><h1>الصفحة غير موجودة<br />Page not found</h1><p>يمكنك الرجوع للرئيسية واستكشاف أعمال أركاز.</p><Link className="button" href="/ar">الرئيسية / Home</Link></section>;
}
