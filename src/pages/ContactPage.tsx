import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <div className="bg-ivory text-forest pt-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-8">
        <p className="font-sans text-[16px] uppercase tracking-[0.2em] text-olive-deep font-medium mb-3">
          Get In Touch
        </p>
        <h1 className="font-serif text-[48px] sm:text-[60px] lg:text-[68px] text-forest leading-[1.06]">
          Contact Malavi Group
        </h1>
        <p className="font-sans text-[19px] text-forest/85 mt-4 max-w-2xl leading-relaxed">
          Whether you are exploring a residential or commercial development, seeking a construction
          partner, or enquiring about hospitality stays, our team is ready to connect.
        </p>
      </div>

      <ContactSection />
    </div>
  );
}
