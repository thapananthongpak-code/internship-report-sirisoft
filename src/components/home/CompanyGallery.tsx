import { companyGallery } from "../../data/profile";
import Gallery from "../ui/Gallery";

export default function CompanyGallery() {
  return <Gallery images={companyGallery} eyebrow="บรรยากาศการทำงาน" title="แนะนำบริษัท" />;
}
