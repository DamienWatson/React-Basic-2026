import React, { ReactNode } from 'react';
import * as classes from './layout.module.scss';

type LayoutProps = {
  children: ReactNode,
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={classes.row}>
      { children }
    </div>
  );
};

export default Layout;
