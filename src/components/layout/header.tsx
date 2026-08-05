import { Link } from '@tanstack/react-router';
import * as classes from './header.module.scss';

const Header = () => {
  return (
    <div className={classes.container}>
      <nav className={classes.nav}>
        <Link to="/" activeProps={{ style: { fontWeight: 'bold' } }}>Home</Link>
        <Link to="/about" activeProps={{ style: { fontWeight: 'bold' } }}>About</Link>
      </nav>
    </div>
  );
};

export default Header;
