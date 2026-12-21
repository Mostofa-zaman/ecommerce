import { Link, useLocation } from "react-router";
import Container from "./Container";

const BreadCrumb = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter((path) => path);

  return (
    <div className="bg-gray_50 py-6">
      <Container>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm">
          <Link
            to="/"
            className="text-gray_600 transition-colors hover:text-primary_600"
          >
            Home
          </Link>
          {paths.map((name, index) => {
            const route = "/" + paths.slice(0, index + 1).join("/");
            const islast = index === paths.length - 1;
            const label = paths[index - 1] === "product"
              ? `Product ${name}`
              : decodeURIComponent(name).replaceAll("-", " ");

            return (
              <div key={route} className="flex items-center gap-x-2">
                <span aria-hidden="true" className="text-gray_400">/</span>
                {islast ? (
                  <span aria-current="page" className="capitalize text-gray_900">
                    {label}
                  </span>
                ) : (
                  <Link
                    to={route}
                    className="capitalize text-gray_600 hover:text-primary_600"
                  >
                    {label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>
      </Container>
    </div>
  );
};

export default BreadCrumb;
