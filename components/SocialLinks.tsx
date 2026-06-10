"use client";

import {
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
  GitHubIcon,
  MailIcon,
} from "@/components/icons/SocialIcons";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: LinkedInIcon,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: GitHubIcon,
  },
  {
    name: "Email",
    href: "mailto:rajesh@example.com",
    icon: MailIcon,
  },
];

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

export default function SocialLinks({
  className = "",
  iconSize = 22,
}: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="rounded-full p-2 text-secondary transition-colors hover:bg-accent/10 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <Icon size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}
