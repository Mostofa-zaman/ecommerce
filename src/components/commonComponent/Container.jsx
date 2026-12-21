
import PropTypes from 'prop-types'; // ES6
const Container = ({children , className}) => {
  return (
    <div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 ${className || ""}`}>{children}</div>
  )
}
Container.propTypes = {
  children: PropTypes.node.isRequired, 
};
export default Container