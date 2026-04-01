function Footer() {
  return (
    <footer className="w-full bg-[#EFDAAD] text-[#191814] px-6 md:px-20 py-16">
      
      <div className="flex flex-col md:flex-row justify-between gap-10">
        
        {/* Left */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Social</h3>
          <ul className="space-y-2 text-sm">
            <li>LinkedIn</li>
            <li>Facebook</li>
            <li>YouTube</li>
            <li>Instagram</li>
          </ul>
        </div>

        {/* Middle Divider */}
        <div className="hidden md:block w-px bg-black/40" />

        {/* Right */}
        <div className="flex flex-col justify-between text-sm">
          <p>Privacy policy</p>
          <p className="mt-10 md:mt-20">
            Copyright © 2026 Pakhrin
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;