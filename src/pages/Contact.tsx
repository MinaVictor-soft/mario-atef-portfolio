import { site } from "../lib/data";
import { useDocumentTitle } from "../lib/router";
import { ContactSection } from "../components/sections";

export function Contact() {
  useDocumentTitle(`Contact — ${site.name}`);
  return <ContactSection page />;
}
