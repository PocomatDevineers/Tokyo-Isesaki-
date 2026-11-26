"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function LoginForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label>
        <span>Email address</span>
        <input type="email" placeholder="you@example.com" />
      </label>
      <label>
        <span>Password</span>
        <input type="password" placeholder="Enter your password" />
      </label>
      <div className="form-row">
        <label className="checkbox">
          <input type="checkbox" /> Remember me
        </label>
        <a href="#">Forgot password?</a>
      </div>
      <Link href="/portal" className="btn btn-primary full">
        Login <ArrowRight size={18} />
      </Link>
    </form>
  );
}
