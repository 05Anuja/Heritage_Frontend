import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Flower2 } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect your newsletter subscription API here
    console.log("Newsletter Email:", email);

    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-[#FDF0DC] py-16 md:py-20 px-5 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Decorative Icon */}
        {/* <motion.div
          animate={{ rotate: [0, 12, -12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex justify-center mb-5"
        >
          <Flower2 size={32} className="text-[#B87918]" strokeWidth={1.3} />
        </motion.div> */}

        {/* Heading */}
        <span className="text-sm tracking-[0.3em] uppercase font-semibold text-[#B87918]">
          Stay Connected
        </span>

        <h2 className="font-serif text-3xl md:text-3xl font-bold text-[#54230E] mt-3">
          A Little Note of{" "}
          <span className="italic text-[#B87918]">Elegance</span>
        </h2>

        <p className="font-serif text-[#79513B] text-base md:text-lg mt-5 leading-relaxed">
          Be the first to discover our latest collections, new arrivals, and
          exclusive updates. Let a little tradition find its way to you.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-9 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <div className="flex items-center flex-1 gap-3 border border-[#C9A77D] bg-[#FFFAF3] rounded-xl px-4 py-3 focus-within:border-[#8B401D] transition-colors">
            <Mail size={19} className="text-[#B87918] shrink-0" />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full bg-transparent outline-none text-[#54230E] placeholder:text-[#A68A72] text-sm"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="flex items-center justify-center gap-3 px-7 py-3 rounded-xl bg-[#64260E] text-[#FFF8ED] font-serif font-semibold hover:bg-[#8B401D] transition-colors duration-300 shadow-md"
          >
            Subscribe
            <ArrowRight size={19} />
          </motion.button>
        </form>

        <p className="text-xs text-[#987454] mt-5 font-serif">
          Your inbox deserves a little elegance. We respect your privacy.
        </p>
      </motion.div>
    </section>
  );
};

export default Newsletter;
