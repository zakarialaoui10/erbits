// import { zikofy } from 'zikofy/react'
import  __BlurText__  from '../../react-bits/BlurText.jsx';

import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom"
import { isValidElement, createElement } from "react";

export const domify = (Component, props = {}) => {
  const container = document.createElement("div");
  const root = createRoot(container);

  const isJsx = isValidElement(Component);

  flushSync(() => {
    root.render(
      isJsx ? Component : createElement(Component, props)
    );
  });
  

  const el = container.firstElementChild;
  root.unmount();
  return el
};

import { UIElement } from 'ziko/dom';

export function zikofy(Component, props) {
    const DOMIFIED = domify(Component, props)
    return Array.isArray(DOMIFIED) 
            ? DOMIFIED.map( el => new UIElement({ element : el }))
            : new UIElement({ element : DOMIFIED })
}




export const BlurText = (props) => zikofy(__BlurText__, props);
