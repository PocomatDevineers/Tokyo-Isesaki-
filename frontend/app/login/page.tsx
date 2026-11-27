import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { IMAGES } from "@/components/site-data";
import logoMark from "@/public/logo-mark.png";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Portal Login",
  description:
    "Sign in to your Tokyo Isesaki student portal to track your Japan application progress and documents.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <section className="auth-section">
      <div className="auth-image">
        <Image
          src={IMAGES.tokyo}
          alt="Tokyo skyline"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 960px) 100vw, 55vw"
        />
        <div>
          <span className="eyebrow light-pill">Student Portal</span>
          <h1>Your journey, all in one place.</h1>
          <p>
            Track progress, manage documents and stay connected with your
            counsellor.
          </p>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-box">
          <Link href="/" className="back-link">
            ← Back to website
          </Link>
          <div className="auth-logo">
            <Image
              src={logoMark}
              alt="Tokyo Isesaki International Education Foundation"
              width={68}
              height={68}
              loading="eager"
              sizes="68px"
            />
          </div>
          <h2>Welcome back</h2>
          <p>Sign in to access your student portal.</p>
          <LoginForm />
          <p className="create-account">
            New to Tokyo Isesaki? <a href="#">Create account</a>
          </p>
        </div>
      </div>
    </section>
  );
}
