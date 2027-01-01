import {Text} from "../atoms/Primitives";
import "./ProportionBars.css";

type Bar={label:string;value:number;unit:string};

/** A labelled, proportional diagram; the bars duplicate visible numeric text. */
export function ProportionBars({items,caption}:{items:readonly Bar[];caption:string}) {
  const max=Math.max(...items.map(item=>item.value));
  return <figure className="ds-proportion-bars">
    {items.map(item=><div className="ds-proportion-row" key={item.label}>
      <Text as="span" className="ds-proportion-label">{item.label}</Text>
      <Text as="span" variant="meta">{item.value}{item.unit}</Text>
      <span aria-hidden="true" className="ds-proportion-track"><span style={{width:`${item.value/max*100}%`}}/></span>
    </div>)}
    <figcaption><Text variant="meta">{caption}</Text></figcaption>
  </figure>;
}
