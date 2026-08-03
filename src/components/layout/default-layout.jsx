import React from 'react';
import Button from '../ui/Button.jsx';
import {
  row,
  container
} from './default-layout.module.scss';

const DefaultLayout = ({ children }) => {
  return (
    <div className={row}>
      <div className={container}>
        { children }
      </div>
    </div>
  );
};

export default DefaultLayout;
