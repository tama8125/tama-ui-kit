import PropTypes from 'prop-types';

function Button({ children, ...props }) {
  return <button className="btn-primary">{children}</button>;
}

Button.propTypes = {
  children: PropTypes.node,
};

export default Button;