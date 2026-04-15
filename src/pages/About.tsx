const About = () => (
  <div className="min-h-screen bg-background py-16">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="font-serif text-4xl font-bold text-foreground text-center">About Season King Enterprise</h1>
      <div className="mt-10 space-y-6 text-muted-foreground leading-relaxed">
        <p>
          Founded in 2022, <strong className="text-foreground">Season King Enterprise</strong> is a Kolkata-based beverage company specializing in the export of premium Indian teas. As a proud "Day Starter Product" brand, we believe in the power of a perfect cup of tea to begin every day right.
        </p>
        <p>
          We source our teas directly from the finest estates across India — from the misty hills of Darjeeling and the lush valleys of Assam to the fragrant gardens of Kangra and the rolling Nilgiri Hills. Our rigorous quality control ensures every batch meets international export standards.
        </p>
        <h2 className="font-serif text-2xl font-bold text-foreground pt-4">Our Mission</h2>
        <p>
          To bring the authentic taste of Indian tea to every corner of the globe, while supporting sustainable farming practices and fair trade relationships with our partner estates.
        </p>
        <h2 className="font-serif text-2xl font-bold text-foreground pt-4">What We Offer</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Black Teas — Darjeeling FTGFOP, Assam CTC, Orthodox blends</li>
          <li>Green Teas — Himalayan, Kangra Valley, organic varieties</li>
          <li>Specialty Teas — White tea, Oolong, flavoured blends</li>
          <li>Masala Chai — Traditional spiced blends ready for brewing</li>
          <li>Custom Blending — Tailor-made blends for private labels</li>
        </ul>
        <h2 className="font-serif text-2xl font-bold text-foreground pt-4">Certifications</h2>
        <p>FSSAI certified · Export-ready packaging · ISO-compliant processing</p>
      </div>
    </div>
  </div>
);

export default About;
