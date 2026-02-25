import { NavLink, Link, useLoaderData, useLocation, useNavigate, useParams } from "react-router-dom";
// import {logoutUser} from "~/appwrite/auth";
// import {cn} from "~/lib/utils";

const footerLinks = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/privacy", label: "Privacy Policy" }

];

const RootFooter = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "navlink navlink--active" : "navlink";

    return (
        <footer className="h-28 bg-white">
            <div className="wrapper footer-container">
                <a href="/">
                    <img
                        src="/assets/icons/logo.svg"
                        alt="logo"
                        className="size-7.5"
                    />
                    <h1>Tourvisto</h1>
                </a>

                <nav className="nav" aria-label="Primary">
                    <ul className="flex gap-5">
                        {footerLinks.map((l) => (
                        <li key={l.to}>
                            <NavLink to={l.to} className={navLinkClass}>{l.label}</NavLink>
                        </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
};



export default RootFooter;

