import React, { ReactNode } from 'react';
import * as classes from './default-layout.module.scss';

type LayoutProps = {
  children: ReactNode,
};

const DefaultLayout = ({ children }: LayoutProps) => {
  return (
    <div className={classes.row}>
      <div className={classes.container}>
        { children }
      </div>
    </div>
  );
};

export default DefaultLayout;
