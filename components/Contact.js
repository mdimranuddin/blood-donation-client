"use client";

import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 pb-20 scroll-mt-24">
      <div className="glass rounded-box p-6 md:p-10 grid gap-8 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-primary">us</span>
          </h2>
          <p className="mt-3 opacity-70">
            Questions, ideas, or want to work with us? Send a message and we will reply as soon as we can.
          </p>
          <div className="mt-6">
            <p className="text-sm opacity-60">Call us</p>
            <p className="text-xl font-semibold">+880 1700-000000</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {sent && (
            <div className="alert alert-success text-sm">Thank you! Your message has been sent.</div>
          )}
          <input name="name" type="text" placeholder="Your name" className="input input-bordered w-full" required />
          <input name="email" type="email" placeholder="Your email" className="input input-bordered w-full" required />
          <textarea name="message" rows={4} placeholder="Your message" className="textarea textarea-bordered w-full" required />
          <button type="submit" className="btn btn-primary">Send message</button>
        </form>
      </div>
    </section>
  );
}
