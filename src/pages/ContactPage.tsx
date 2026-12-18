import { useSearchParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

const VERTICAL_ENQUIRY_MAP: Record<string, { interest: string; message: string }> = {
  'builders-developers': {
    interest: 'Developers & Builders',
    message:
      'Hello Malvi Group team, I would like to enquire about your Developers & Builders projects (residential apartments, commercial spaces, villas, or plots).',
  },
  'construction-contracts': {
    interest: 'Contracting & Construction',
    message:
      'Hello Malvi Group team, I would like to enquire about your Contracting & Construction services (residential, commercial, industrial, or turnkey execution).',
  },
  'hospitality-stays': {
    interest: 'CASA NXT · Home Stay',
    message:
      'Hello Malvi Group team, I would like to enquire about CASA NXT · Home Stay (CASA 01 villa stay in Gangapur, Nashik).',
  },
};

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const verticalParam = searchParams.get('vertical') ?? '';
  const preset = VERTICAL_ENQUIRY_MAP[verticalParam];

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

      <ContactSection
        defaultInterest={preset?.interest}
        defaultMessage={preset?.message}
      />
    </div>
  );
}
