const Button = ({ children, className = "", type = "button", ...props }) => (
  <button
    type={type}
    className={`rounded bg-primary_500 px-8 py-2 text-gray_900 transition-colors hover:bg-primary_600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary_600 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
