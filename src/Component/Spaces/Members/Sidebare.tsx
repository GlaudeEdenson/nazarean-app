"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import useGetCurrentUser from "@/src/hooks/useGetCurrentUser";
import Image from "next/image";
import logo from "@/src/assets/images/logo.png";
import { HomeIcon, SideBarControl, UserIcon } from "@/src/Lib/icons";
import Footer from "./Footer";
import LogoutBouton from "../../Button/LogoutBouton";
import image from "@/src/assets/images/homesBackground.webp";

export default function SideBare({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  const { currentUser } = useGetCurrentUser();

  const links = [
    {
      label: "Accueil",
      route: "/members",
      icon: <HomeIcon style="my-1.5 inline-block size-4.5!" />,
    },
  ];

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer-4"
        type="checkbox"
        className="drawer-toggle inline"
      />
      <div className="drawer-content">
        <nav className="navbar w-full bg-info-content/15 backdrop-blur-[15px] justify-between pr-20">
          <div className="flex gap-2">
            <label
              htmlFor="my-drawer-4"
              aria-label="close sidebar"
              className="btn btn-square btn-ghost drawer-button"
            >
              <SideBarControl style="-rotate-90 size-6!" />
            </label>
            <div className="px-4">
              <span className="p-2 bg-base-200 rounded-box whitespace-nowrap flex gap-1 items-center uppercase font-bold shadow">
                <UserIcon /> {currentUser?.firstname} {currentUser?.lastname}
              </span>
            </div>
          </div>
        </nav>
        <div
          className="md:p-10 p-4 min-h-screen bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url("${image.src}")` }}
        >
          {children}
        </div>
        <Footer />
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <div className="flex min-h-full flex-col items-start bg-base-200/20 backdrop-blur-[15px] is-drawer-close:w-15 is-drawer-open:w-45">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="btn btn-square btn-ghost drawer-button absolute -right-5 is-drawer-close:hidden z-999"
          >
            <SideBarControl style="-rotate-90 size-8!" />
          </label>
          <Image src={logo} alt="logo" width={200} />
          <ul className="menu w-full grow">
            {links.map((link, index) => (
              <li key={index} className="mb-1">
                <Link
                  href={link.route}
                  className={`is-drawer-close:tooltip is-drawer-close:tooltip-right ${isActive(link.route) ? "bg-primary text-white" : ""}`}
                  data-tip={link.label}
                >
                  {link.icon}
                  <span className="is-drawer-close:hidden">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="divider m-0"></div>
          <div className="flex flex-col gap-4 w-full p-2">
            <LogoutBouton />
          </div>
        </div>
      </div>
    </div>
  );
}
