import {useId, type ReactNode, type InputHTMLAttributes} from "react";
import {ChoiceInput,Input,Select,Textarea} from "../atoms/FormControls";
import {Text} from "../atoms/Primitives";

type Feedback = {tone:"success"|"warning"|"error";message:string};
type FieldProps = {
  label:string; id?:string; name?:string; hint?:string; feedback?:Feedback|undefined;
  required?:boolean; disabled?:boolean; readOnly?:boolean; value?:string;
  defaultValue?:string; onChange?:(value:string)=>void; placeholder?:string;
} & ({kind?:"text";type?:"text"|"email"|"search"|"url"|"number"}|{kind:"textarea"}|{kind:"select";options:readonly {value:string;label:string}[]});
export function Field(props:FieldProps) {
  const autoId=useId();
  const id=props.id??autoId;
  const invalid=props.feedback?.tone==="error";
  const describedBy=[props.hint? id+"-hint":null, props.feedback?id+"-feedback":null].filter(Boolean).join(" ")||undefined;
  const common={id,name:props.name,required:props.required,disabled:props.disabled,value:props.value,defaultValue:props.defaultValue,"aria-invalid":invalid||undefined,"aria-describedby":describedBy,onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>props.onChange?.(event.target.value)};
  return <div className="ds-field" data-tone={props.feedback?.tone}>
    <label htmlFor={id} className="ds-field-label">{props.label}{props.required&&<span className="ds-field-qualifier"> (required)</span>}</label>
    {props.hint&&<Text id={id+"-hint"} variant="meta">{props.hint}</Text>}
    {props.kind==="select"?<Select {...common}>{props.options.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</Select>:props.kind==="textarea"?<Textarea {...common} readOnly={props.readOnly} placeholder={props.placeholder} rows={3}/>:<Input {...common} type={props.type??"text"} readOnly={props.readOnly} placeholder={props.placeholder}/>}
    {props.feedback&&<Text id={id+"-feedback"} variant="meta" className="ds-field-feedback"><strong>{props.feedback.tone==="error"?"Error":props.feedback.tone==="warning"?"Warning":"Success"}:</strong> {props.feedback.message}</Text>}
  </div>;
}
export function Choice({children,...props}:InputHTMLAttributes<HTMLInputElement>&{type:"checkbox"|"radio";children:ReactNode}) {
  return <label className="ds-choice"><ChoiceInput {...props}/><span>{children}</span></label>;
}
