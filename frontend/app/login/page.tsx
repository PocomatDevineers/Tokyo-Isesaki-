import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { IMAGES } from "@/components/site-data";

export const metadata: Metadata = {
  title: "Student Portal Login",
};

export default function LoginPage() {
  return (
    <section className="auth-section">
      <div className="auth-image">
        <img src={IMAGES.tokyo} alt="Tokyo skyline" />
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
          <div className="auth-logo">日</div>
          <h2>Welcome back</h2>
          <p>Sign in to access your student portal.</p>
          <LoginForm />
          <p className="create-account">
            New to Tokyo Ishashaki? <a href="#">Create account</a>
          </p>
        </div>
      </div>
    </section>
  );
}
