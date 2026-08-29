// import { define_wc } from 'ziko/dom'
import r2wc from "@r2wc/react-to-web-component";

import  __BlurText__  from '../../react-bits/BlurText.jsx';


const BlurText = r2wc(__BlurText__, {
  props: {
    text: "string"
  }
});

customElements.define("blur-text", BlurText);