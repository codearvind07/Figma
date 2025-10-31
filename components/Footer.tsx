import Image from "next/image";

export default function Footer() {
  return (
    <footer className="rounded-[60px] bg-gradient-to-b from-[#030303] via-[#070707] to-[#0A0A0A] p-10 md:p-16 text-white/80">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Image 
              src="/logo.png" 
              alt="Speciality Engineering India Inc. Logo" 
              width={180} 
              height={60} 
              className="object-contain"
              priority
            />
          </div>
          
          <div className="flex items-center gap-4 text-white">
            {[
              { icon: "/assets/icon-x.png", label: "X" },
              { icon: "/assets/icon-instagram.png", label: "Instagram" },
              { icon: "/assets/icon-youtube.png", label: "YouTube" },
              { icon: "/assets/icon-linkedin.png", label: "LinkedIn" },
            ].map((link, index) => (
              <a
                key={index}
                href="#"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
              >
                <Image src={link.icon} alt={link.label} width={20} height={20} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-white">Company</h4>
          <ul className="space-y-3 text-sm text-white/70">
            {["Home", "About Us", "Products", "Contact", "Blog"].map((item) => (
              <li key={item} className="hover:text-white cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-white">Our Products</h4>
          <ul className="space-y-3 text-sm text-white/70">
            {["Fire/Smoke Curtains", "Fire-Rated Doors", "Fire-Rated Glass", "LED Lightings"].map((item) => (
              <li key={item} className="hover:text-white">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="hover:text-white">+91-9319-744-714</li>
            <li className="hover:text-white">akhilesh@seii.co.in</li>
            <li className="hover:text-white">www.seii.co.in</li>
            <li className="hover:text-white">G&JU-72A, Pitampura,<br/>North West Delhi-110034</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 h-px w-full bg-white/10" />
      <div className="flex justify-between pt-6 text-xs uppercase tracking-[0.4em] text-white/40">
        <p>© 2025 Speciality Engineering India Inc. All rights reserved.</p>
        <p>
          Powered by{
            " "
          }
          <a href="https://dmiraki.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            D'miraki
          </a>
        </p>
      </div>
    </footer>
  );
}