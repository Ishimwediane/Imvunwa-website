import ContactClient from "./ContactClient";
import { SITE_CONTENT_DEFAULT as content } from "../../backend/defaults";


export default function ContactPage() {
  const info = {
    phone: content.phone,
    email: content.email,
    address: content.address,
    hours: content.hours,
  };
  return <ContactClient info={info} />;
}
