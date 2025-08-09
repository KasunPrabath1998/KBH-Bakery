// AboutUs Component

import aboutImage from '../../assets/about.jpeg';

export const AboutUs = () => {
  return (
    <section
      className="text-center py-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${aboutImage})` }}
    >
      <div className="py-8 px-6 max-w-lg mx-auto rounded-lg">
        <h1 className="text-3xl font-bold italic text-white p-0">About Us</h1>
        <br></br>
        <h2 className="text-1xl text-white p-0">We, KBH deliver the best food <br /> for you with care and <br /> ensuring the taste, leading <br /> the bakery market. <br /> We, KBH deliver the best food <br /> for you with care and <br /> ensuring the taste, leading <br /> the bakery market.</h2>

      </div>
    </section>
  );
};
