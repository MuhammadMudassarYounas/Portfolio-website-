import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const icons = { linkedin: FaLinkedinIn, github: FaGithub, whatsapp: FaWhatsapp, email: FiMail };

const SocialIcon = ({ id }) => {
  const Icon = icons[id];
  return Icon ? <Icon aria-hidden="true" /> : null;
};

export default SocialIcon;
