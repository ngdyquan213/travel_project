import { NavLink, Link, useLoaderData, useLocation, useNavigate, useParams } from "react-router-dom";
// import {logoutUser} from "~/appwrite/auth";
// import {cn} from "~/lib/utils";

const headerLinks = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/blog", label: "Blog" },
  {
    label: "Help",
    children: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
      { to: "/faq", label: "FAQ" },
    ],
  },
];


const RootNavbar = () => {
  const location = useLocation();
  const params = useParams();
  // const user = useLoaderData();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "navlink navlink--active" : "navlink";

  const isTravelDetail = location.pathname === `/travel/${params.tripId}`;
  // const isTravelPage = location.pathname.startsWith("/travel");

  return (
    <header className={`${isTravelDetail ? "bg-white" : "glassmorphism"} w-full fixed z-50`}>
      <div className="root-nav wrapper">
        <NavLink to="/" className="link-logo" aria-label="Go to homepage">
          <img src="/assets/icons/logo.svg" aria-hidden="true" alt="" className="size-[30px]" />
          <span className="font-semibold">Tourvisto</span>
        </NavLink>
        {/* <nav className="nav" aria-label="Primary">
          <ul className="flex gap-5">
            {headerLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={navLinkClass}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav> */}

        <nav className="nav" aria-label="Primary">
          <ul className="flex gap-5">
            {headerLinks.map((l) => (
              <li key={l.to ?? l.label} className={l.children ? "relative group" : ""}>
                <NavLink to={l.to ? l.to : ""} className={navLinkClass}>
                  {l.label}
                </NavLink>

                {l.children?.length ? (
                  <ul
                    className="
                      absolute left-0 top-full mt-0 hidden min-w-44
                      rounded-xl border bg-white shadow-md
                      group-hover:block
                    "
                    aria-label="Help submenu"
                  >
                    {l.children.map((c) => (
                      <li key={c.to}>
                        <NavLink
                          to={c.to}
                          className={({ isActive }) =>
                            [
                              "block px-4 py-2 whitespace-nowrap",
                              isActive ? "font-semibold" : "",
                            ].join(" ")
                          }
                        >
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-4">
          <Link to="/login" className="btn btn--ghost">Login</Link>
          <Link to="/register" className="btn">Sign up</Link>
        </div>
      </div>
    </header>
  );
};

export default RootNavbar;

