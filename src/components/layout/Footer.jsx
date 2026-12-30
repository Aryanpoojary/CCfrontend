import { APP_NAME } from "../../utils/constants";

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 px-4 pb-6 pt-2 text-xs text-muted sm:flex-row md:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} {APP_NAME} · Smart Campus Maintenance</p>
      <p className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden /> All systems operational · v1.0
      </p>
    </footer>
  );
}

export default Footer;
