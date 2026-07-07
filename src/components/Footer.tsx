const Footer = () => {
  return (
    <footer className="bg-[#111] border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-purple-400">NestMatch</h2>

            <p className="text-gray-400 mt-4">
              Find rooms and compatible roommates across India with ease.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Rooms</li>
              <li>Roommates</li>
              <li>Add Room</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>

            <ul className="space-y-2 text-gray-400">
              <li>Email: support@nestmatch.com</li>
              <li>GitHub Project</li>
              <li>India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 NestMatch. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
