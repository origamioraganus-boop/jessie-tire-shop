export default function About() {
  return (
    <section id="about" className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">About Jessie's Tires</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-zinc-300 mb-4">
                Welcome to <strong>Jessie's Tires Sales</strong>! We're a family-owned tire shop 
                that's been serving our community for over a decade. What started as a small 
                neighborhood business has grown into a trusted name in tire sales and service.
              </p>
              <p className="text-lg text-zinc-300 mb-4">
                Here at Jessie's, we believe that quality tires shouldn't break the bank. 
                We work directly with manufacturers to bring you the best prices on top-tier 
                tires for every vehicle and every budget. Whether you drive a compact car, 
                a family SUV, or a heavy-duty truck, we've got you covered.
              </p>
              <p className="text-lg text-zinc-300">
                Our team is passionate about keeping you safe on the road. That's why we 
                only stock tires from trusted brands and stand behind every product we sell. 
                Stop by or book an appointment – we'd love to help you find the perfect tires 
                for your ride!
              </p>
            </div>
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">✓</span>
                  <span className="text-zinc-200">Family-owned and operated with over 10 years of experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">✓</span>
                  <span className="text-zinc-200">Competitive prices on quality tires</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">✓</span>
                  <span className="text-zinc-200">Expert advice from knowledgeable staff</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">✓</span>
                  <span className="text-zinc-200">Convenient appointment booking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">✓</span>
                  <span className="text-zinc-200">All major tire brands in stock</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

