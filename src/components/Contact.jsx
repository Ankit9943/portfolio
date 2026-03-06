import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_naaxx3c",
        "template_jvp5wwj",
        formRef.current,
        "eDk0syCLsMTLV7ozS",
      );

      alert("Message sent successfully!");
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="text-neutral-900 dark:text-white">
      <h2 className="text-center text-4xl font-bold">Contact</h2>
      <p className="mt-2 text-center text-neutral-600 dark:text-white/60">
        Get in touch with me.
      </p>

      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="mx-auto mt-10 max-w-3xl space-y-6"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <input
            name="user_name"
            placeholder="Your full name"
            required
            className="rounded-lg border border-neutral-300 bg-white p-3 text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-neutral-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
          />
          <input
            name="user_phone"
            placeholder="+91 xxxxxxxxxx"
            required
            className="rounded-lg border border-neutral-300 bg-white p-3 text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-neutral-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
          />
        </div>

        <input
          name="user_email"
          type="email"
          placeholder="your.email@example.com"
          required
          className="w-full rounded-lg border border-neutral-300 bg-white p-3 text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-neutral-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
        />

        <textarea
          name="message"
          rows="5"
          placeholder="Tell me about your project or just say hi!"
          required
          className="w-full rounded-lg border border-neutral-300 bg-white p-3 text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-neutral-400 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-neutral-900 px-4 py-2 font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-black dark:hover:bg-white/90"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
};

export default Contact;
