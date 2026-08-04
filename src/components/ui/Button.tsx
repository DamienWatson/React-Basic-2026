import React, { ReactNode } from 'react';
import * as classes from './Button.module.scss';

type ButtonProps = {
  children: ReactNode,
  onClick?: () => void,
}

const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <button
      className={classes.button}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;