import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";

export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-secondary bg-primary md:hidden">
      <Button
        variant="ghost"
        href={business.phoneHref}
        className="w-full border-r border-secondary"
      >
        Call
      </Button>
      <Button variant="accent" href="/booking" className="w-full">
        Book
      </Button>
    </div>
  );
}
