import {
  Sparkles,
  Zap,
  Baby,
  Activity,
  Crown,
  ScanLine,
  CircleDot,
  SmilePlus,
  Gem,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  slug: string;
  title: string;
  description: string;
  detail: string;
}

export const services: Service[] = [
  {
    icon: Baby,
    slug: "childrens-dentistry-auburn",
    title: "Children's Dentistry",
    description:
      "Gentle, confidence-building care for children and families in Auburn.",
    detail:
      "A calmer experience for young patients, with preventive care, check-ups, and treatment planning designed to build healthy habits early.",
  },
  {
    icon: Activity,
    slug: "root-canal-auburn",
    title: "Root Canal",
    description:
      "Tooth-saving treatment for infected or painful teeth.",
    detail:
      "Root canal treatment helps relieve pain and preserve natural teeth with careful diagnosis, modern equipment, and a clear treatment plan.",
  },
  {
    icon: Zap,
    slug: "emergency-dentist-auburn",
    title: "Emergency Services",
    description:
      "Urgent support for toothaches, dental pain, and unexpected trauma.",
    detail:
      "For patients dealing with sudden dental pain, swelling, damaged teeth, or urgent concerns, Auburn Dental Care provides responsive emergency appointments.",
  },
  {
    icon: Crown,
    slug: "dental-crowns-auburn",
    title: "Crowns",
    description:
      "Durable restorations for damaged, weakened, or heavily restored teeth.",
    detail:
      "Dental crowns restore strength, function, and appearance for teeth that need more protection than a simple filling can provide.",
  },
  {
    icon: ScanLine,
    slug: "cone-beam-auburn",
    title: "Cone Beam Imaging",
    description:
      "Advanced 3D imaging for precise planning and diagnosis.",
    detail:
      "Cone beam imaging supports detailed assessment for complex treatment planning, implant dentistry, and accurate diagnosis.",
  },
  {
    icon: CircleDot,
    slug: "dental-implants-auburn",
    title: "Dental Implants",
    description:
      "Long-term tooth replacement options planned around your smile.",
    detail:
      "Dental implants can replace missing teeth with a stable, natural-feeling solution that supports function, confidence, and long-term oral health.",
  },
  {
    icon: Sparkles,
    slug: "cosmetic-dentistry-auburn",
    title: "Cosmetic Dentistry",
    description:
      "Smile-focused treatments for colour, shape, alignment, and confidence.",
    detail:
      "Cosmetic dentistry can improve the appearance of your teeth through tailored treatment options designed around your goals and oral health.",
  },
  {
    icon: Gem,
    slug: "dental-bridges-auburn",
    title: "Dental Bridges",
    description:
      "Replace missing teeth and restore bite comfort with custom bridges.",
    detail:
      "Dental bridges help restore the look and function of your smile by replacing missing teeth with a fixed restoration.",
  },
  {
    icon: SmilePlus,
    slug: "teeth-whitening-auburn",
    title: "Teeth Whitening",
    description:
      "Professional whitening options for a brighter, fresher smile.",
    detail:
      "Professional teeth whitening can help lift staining and brighten your smile with guidance from dental professionals.",
  },
];

export const featuredServices = services.slice(0, 6);
